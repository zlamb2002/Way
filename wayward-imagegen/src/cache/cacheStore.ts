/**
 * The persistent image cache.
 *
 * One JSON index (`<imagesDir>/.image-cache.json`) mapping a cache key to the
 * file that satisfies it. This is the memory that makes a render happen once:
 * without it, replaying the same game state would re-run the sampler every
 * time.
 *
 * Instance-scoped rather than module-global so tests can spin one up against a
 * temp directory, and so a future second library needs no new code.
 */

import * as fs from 'node:fs'
import * as path from 'node:path'
import type { WorkflowType } from '../config.ts'
import { getCacheKey, isUserCreatedVariant } from '../naming.ts'
import { safeJoin, toPosix } from './paths.ts'

export interface CacheEntry {
  promptHash: string
  /** Path relative to the images root, forward-slashed. */
  imagePath: string
  talentName: string
  imageType: string
  createdAt: number
  /** Kept for debugging and for re-deriving a render. */
  prompt: string
  /**
   * The negative prompt, when known.
   *
   * Optional because the historical index does not have it — entries written
   * before this field existed carry only the positive prompt. It matters for
   * contribution bundles: `promptHash` covers BOTH prompts, so without this the
   * receiving end cannot recompute the hash and has nothing to check the image
   * against.
   */
  negativePrompt?: string
  /**
   * The generation settings this render used.
   *
   * Recorded because `promptHash` FOLDS THEM IN when they are present: two
   * requests with the same text but different steps produce different pictures
   * and must not share a cache cell. Without them stored, the hash cannot be
   * recomputed from the entry, so nothing downstream can check that an entry
   * describes what it claims — which is exactly what a contribution bundle
   * needs to prove.
   */
  genParams?: { steps?: number; cfg?: number; loraStrength?: number; checkpoint?: string }
  /** Listed again from its file name after the index was lost
   *  (`findUnlisted`): its `wear-` field lost its dots, which the game puts back. */
  found?: true
  /** The wife's look fingerprint at render time (`lookFingerprint`). Absent on
   *  renders made before it was recorded, and for art that is not a wife's. */
  look?: string
  /** The game's mod filters it was drawn under (`modTagOf`): a take with
   *  another is not current for the game while it can draw, though it still
   *  stands in. Absent when no filter gave a version. */
  modTag?: string
  /** Optional caller-supplied state snapshot; shape is deliberately open. */
  debug?: Record<string, unknown>
  /** The pool line the game drew this take from; a pool edit re-draws only
   *  the keys whose line changed (`hasTake`). */
  line?: string
  /** The image-key vocabulary the game wrote `talentName` in. Absent means 1. */
  keyVersion?: number
  /** What the game says is drawn (docs/image-system-redesign.md §4). */
  facts?: Record<string, unknown>
  /** How this take was made. Absent on takes from before it was recorded. */
  recipe?: TakeRecipe
  /**
   * Created by an explicit user action rather than by autopilot. Such entries
   * sit at variant indices normal play never reaches, so without this flag a
   * cull would read them as dead weight and delete work someone asked for.
   */
  userCreated?: boolean
}

/** docs/image-system-redesign.md §4, "The recipe of a take". */
export interface TakeRecipe {
  checkpoint: string
  /** Absent on a backfilled take: nothing recorded them. */
  loras?: string[]
  /** Inferred after the fact (`gin images backfill-recipe`), not recorded. */
  backfilled?: true
  seed?: number
  sampler?: string
  scheduler?: string
  steps?: number
  cfg?: number
  size?: [number, number]
  /** The game's `PROMPT_BUILDER_VERSION` when it sent one. */
  builder?: number
}

export interface ImageCacheFile {
  version: 1
  entries: Record<string, CacheEntry>
}

export interface CacheStoreOptions {
  imagesDir: string
  /** The game's `MAX_CACHED_VARIANTS`; indices at or above it are user-created. */
  userVariantThreshold?: number
  /** Injected for tests. */
  now?: () => number
}

function readIndex(file: string): ImageCacheFile | 'missing' | 'unreadable' {
  if (!fs.existsSync(file)) return 'missing'
  try {
    const data = JSON.parse(fs.readFileSync(file, 'utf-8')) as ImageCacheFile
    return data && typeof data.entries === 'object' && data.entries ? data : 'unreadable'
  } catch {
    return 'unreadable'
  }
}

export class CacheStore {
  readonly imagesDir: string
  readonly indexPath: string
  private readonly userVariantThreshold: number | undefined
  private readonly now: () => number
  private cache: ImageCacheFile = { version: 1, entries: {} }
  private existingCache: { builtAt: number; set: Set<string> } | null = null
  private takeIndex: Map<string, string[]> | null = null

  constructor(opts: CacheStoreOptions) {
    this.imagesDir = path.resolve(opts.imagesDir)
    this.indexPath = path.join(this.imagesDir, '.image-cache.json')
    this.userVariantThreshold = opts.userVariantThreshold
    this.now = opts.now ?? Date.now
  }

  /** The index before the last save, read when the index itself is not. */
  get backupPath(): string {
    return this.indexPath + '.bak'
  }

  /**
   * Read the index from disk. An unreadable index is set aside (never written
   * over) and the backup read instead; with neither, it starts empty rather
   * than throwing, and `lost` says so, so the caller can find the pictures in
   * the folder again (`findUnlisted`).
   */
  load(): this {
    this.lost = false
    this.readTheIndex = false
    const main = readIndex(this.indexPath)
    if (main === 'unreadable') {
      const aside = `${this.indexPath}.unreadable-${this.now()}`
      try { fs.renameSync(this.indexPath, aside) } catch { /* the read below still decides */ }
      console.error(`[cache] unreadable index, set aside as ${path.basename(aside)}`)
    }
    const data = main !== 'unreadable' && main !== 'missing' ? main : readIndex(this.backupPath)
    if (data !== 'unreadable' && data !== 'missing') {
      this.cache = data
      this.takeIndex = null
      this.readTheIndex = data === main
      const from = data === main ? '' : ' from the backup'
      console.log(`[cache] loaded ${Object.keys(data.entries).length} entries${from}`)
    } else {
      this.cache = { version: 1, entries: {} }
      this.lost = main === 'unreadable'
      console.log(this.lost ? '[cache] no readable index or backup, starting fresh' : '[cache] no index yet, starting fresh')
    }
    return this
  }

  /** The index was there and could not be read, and no backup could either. */
  lost = false

  private readTheIndex = false

  /** Not read from the index itself (lost, missing, or the backup), so the
   *  folder may hold pictures the list does not: the start looks for them
   *  (`findUnlisted`) without being asked (Saylas, Discord 12-16). */
  get behindTheFolder(): boolean {
    return !this.readTheIndex
  }

  /**
   * Written beside the index and swapped in, so a crash or a power cut in the
   * middle of a save leaves the old index whole. The one it replaces is kept
   * as the backup. Where Windows refuses the swap (another program has the
   * index open), the index is written in place as before.
   */
  save(): void {
    const text = JSON.stringify(this.cache, null, 2)
    try {
      fs.mkdirSync(this.imagesDir, { recursive: true })
      const next = this.indexPath + '.next'
      const fd = fs.openSync(next, 'w')
      try {
        fs.writeSync(fd, text)
        fs.fsyncSync(fd)
      } finally {
        fs.closeSync(fd)
      }
      try {
        if (fs.existsSync(this.indexPath)) fs.renameSync(this.indexPath, this.backupPath)
        fs.renameSync(next, this.indexPath)
        return
      } catch { /* written in place below */ }
      fs.writeFileSync(this.indexPath, text)
    } catch (err) {
      console.error('[cache] could not save index:', (err as Error).message)
    }
  }

  get entries(): Readonly<Record<string, CacheEntry>> {
    return this.cache.entries
  }

  get size(): number {
    return Object.keys(this.cache.entries).length
  }

  /** Absolute path of an entry's file, or null if the entry's path is unsafe. */
  absolutePathOf(entry: CacheEntry): string | null {
    try {
      return safeJoin(this.imagesDir, entry.imagePath)
    } catch {
      return null
    }
  }

  /**
   * Look up a render, verifying the file is still there.
   *
   * The existence check is not paranoia: players move and prune art folders,
   * and an index pointing at a deleted file produces a broken image with no
   * error anywhere. A miss self-heals by dropping the stale entry.
   */
  get(
    talentName: string,
    imageType: string,
    promptHash: string,
    workflow: WorkflowType,
  ): CacheEntry | null {
    const key = getCacheKey(talentName, imageType, promptHash, workflow)
    const entry = this.cache.entries[key]
    if (!entry) return null

    const full = this.absolutePathOf(entry)
    if (!full || !fs.existsSync(full)) {
      console.log(`[cache] file gone, dropping entry: ${key}`)
      delete this.cache.entries[key]
      this.save()
      return null
    }
    return entry
  }

  add(args: {
    talentName: string
    imageType: string
    promptHash: string
    /** Relative to the images root. Stored forward-slashed. */
    imagePath: string
    prompt: string
    negativePrompt?: string
    genParams?: { steps?: number; cfg?: number; loraStrength?: number; checkpoint?: string }
    workflow: WorkflowType
    look?: string
    modTag?: string
    debug?: Record<string, unknown>
    userCreated?: boolean
    line?: string
    keyVersion?: number
    facts?: Record<string, unknown>
    recipe?: TakeRecipe
  }): CacheEntry {
    const key = getCacheKey(args.talentName, args.imageType, args.promptHash, args.workflow)
    const entry: CacheEntry = {
      promptHash: args.promptHash,
      imagePath: toPosix(args.imagePath),
      talentName: args.talentName,
      imageType: args.imageType,
      createdAt: this.now(),
      prompt: args.prompt,
      ...(args.negativePrompt ? { negativePrompt: args.negativePrompt } : {}),
      ...(args.genParams && Object.values(args.genParams).some(v => v !== undefined)
        ? { genParams: args.genParams } : {}),
      ...(args.look ? { look: args.look } : {}),
      ...(args.modTag ? { modTag: args.modTag } : {}),
      ...(args.debug ? { debug: args.debug } : {}),
      ...(args.line ? { line: args.line } : {}),
      ...(args.keyVersion ? { keyVersion: args.keyVersion } : {}),
      ...(args.facts ? { facts: args.facts } : {}),
      ...(args.recipe ? { recipe: args.recipe } : {}),
      ...(args.userCreated || isUserCreatedVariant(args.talentName, this.userVariantThreshold)
        ? { userCreated: true }
        : {}),
    }
    this.cache.entries[key] = entry
    this.existingCache = null
    this.takeIndex = null
    this.save()
    return entry
  }

  /** List pictures found in the folder (`findUnlisted`): no prompt, their own
   *  dates, one save. */
  addFound(found: readonly { talentName: string; imageType: string; imagePath: string; createdAt: number; promptHash: string; workflow: WorkflowType }[]): void {
    for (const f of found) {
      this.cache.entries[getCacheKey(f.talentName, f.imageType, f.promptHash, f.workflow)] = {
        promptHash: f.promptHash,
        imagePath: toPosix(f.imagePath),
        talentName: f.talentName,
        imageType: f.imageType,
        createdAt: f.createdAt,
        prompt: '',
        found: true,
      }
    }
    this.existingCache = null
    this.takeIndex = null
    this.save()
  }

  /**
   * Is this key already drawn? A take exists for it, whatever its prompt: a
   * prompt edit re-draws nothing (docs/image-system-redesign.md §5). Given the
   * pool line the game draws from, a take of another line does not count; an
   * old take that records no line does.
   */
  hasTake(talentName: string, imageType: string, workflow: WorkflowType, line?: string): boolean {
    const keys = this.takeKeysOf(talentName, imageType, workflow)
    return keys.some(key => {
      const entry = this.cache.entries[key]
      if (!entry) return false
      if (line !== undefined && entry.line !== undefined && entry.line !== line) return false
      const full = this.absolutePathOf(entry)
      return !!full && fs.existsSync(full)
    })
  }

  private takeKeysOf(talentName: string, imageType: string, workflow: WorkflowType): string[] {
    if (!this.takeIndex) {
      this.takeIndex = new Map()
      for (const key of Object.keys(this.cache.entries)) {
        const take = key.slice(0, key.lastIndexOf('_'))
        const list = this.takeIndex.get(take)
        if (list) list.push(key)
        else this.takeIndex.set(take, [key])
      }
    }
    return this.takeIndex.get(getCacheKey(talentName, imageType, '', workflow).slice(0, -1)) ?? []
  }

  /** Remove one entry by key. Returns whether it was there. */
  remove(key: string): boolean {
    if (!(key in this.cache.entries)) return false
    delete this.cache.entries[key]
    this.existingCache = null
    this.takeIndex = null
    this.save()
    return true
  }

  /** Point an entry at its file's new place. The caller moves the file and saves. */
  repoint(key: string, imagePath: string): void {
    const entry = this.cache.entries[key]
    if (!entry) return
    entry.imagePath = toPosix(imagePath)
    this.existingCache = null
  }

  /** Every entry for a talentName, newest first. */
  variantsOf(talentName: string): CacheEntry[] {
    return Object.values(this.cache.entries)
      .filter(e => e.talentName === talentName)
      .sort((a, b) => b.createdAt - a.createdAt)
  }

  /**
   * The set of art files actually present, forward-slashed.
   *
   * The index and the folder drift apart in normal use: players prune art,
   * move folders, or restore an old library. An entry pointing at a file that
   * is gone renders as a broken image, so anything that reports what a player
   * can SEE — the catalogue, the per-character counts — filters through this.
   *
   * Built from a handful of directory listings rather than one `existsSync`
   * per entry, and cached briefly, because there are tens of thousands of them.
   */
  existingImagePaths(maxAgeMs = 30_000): Set<string> {
    const now = this.now()
    if (this.existingCache && now - this.existingCache.builtAt < maxAgeMs) {
      return this.existingCache.set
    }

    const set = new Set<string>()
    const workflowsDir = this.imagesDir
    let workflows: string[]
    try {
      workflows = fs.readdirSync(workflowsDir, { withFileTypes: true })
        .filter(d => d.isDirectory())
        .map(d => d.name)
    } catch {
      workflows = []
    }

    for (const wf of workflows) {
      const charsDir = path.join(workflowsDir, wf, 'characters')
      let chars: string[]
      try {
        chars = fs.readdirSync(charsDir)
      } catch {
        continue
      }
      for (const ch of chars) {
        let files: string[]
        try {
          files = fs.readdirSync(path.join(charsDir, ch))
        } catch {
          continue
        }
        for (const f of files) set.add(`${wf}/characters/${ch}/${f}`)
      }
    }

    this.existingCache = { builtAt: now, set }
    return set
  }

  /** Total bytes of the art library, for the disk ceiling. Walks lazily. */
  diskUsageBytes(): number {
    let total = 0
    const walk = (dir: string): void => {
      let items: fs.Dirent[]
      try {
        items = fs.readdirSync(dir, { withFileTypes: true })
      } catch {
        return
      }
      for (const item of items) {
        const full = path.join(dir, item.name)
        if (item.isDirectory()) walk(full)
        else {
          try { total += fs.statSync(full).size } catch { /* vanished mid-walk */ }
        }
      }
    }
    walk(this.imagesDir)
    return total
  }
}
