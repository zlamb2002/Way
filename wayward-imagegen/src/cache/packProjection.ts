/**
 * Projecting the local cache into the shipped pack format.
 *
 * The game already knows how to merge image packs — that is how the downloaded
 * art library is loaded. Serving the local cache in the SAME shape means a
 * freshly generated image becomes a first-class catalogue entry: addressable by
 * URL, eligible for the closest-match fallback, and still there after a reload,
 * with no new client-side format.
 *
 * `priority` is the one field the shipped format does not have. Packs otherwise
 * resolve collisions by `generatedAt`, and a locally rendered image must always
 * beat a shipped one — but faking a far-future date to force that would corrupt
 * the "your art is older than your build" notice. An explicit priority says the
 * intent instead of encoding it in a lie about the date.
 */

import type { CacheStore, CacheEntry } from './cacheStore.ts'
import type { Verdict } from '../routes/review.ts'
import { toPosix } from './paths.ts'

/** The catalogue's shape, the game's `PACK_FORMAT` in src/services/imagePack.ts
 *  (a test holds them equal). New fields stay optional rather than raising it:
 *  every shipped game drops a catalogue of another format. */
export const PACK_FORMAT = 1

/** One take. A key with several takes has several entries, best first. */
export interface PackEntry {
  imagePath: string
  talentName: string
  imageType?: string
  createdAt?: number
  /** The designer's verdict, when one stands on this take. */
  verdict?: Verdict
  look?: string
  /** The game's mod filters it was drawn under. */
  modTag?: string
  /** Drawn on another checkpoint than the one this server draws on now. */
  staleCheckpoint?: true
  /** Present when not 1. */
  keyVersion?: number
  /** Listed again from its file name after the index was lost
   *  (`findUnlisted`): its `wear-` field lost its dots, which the game puts back. */
  found?: true
}

export interface ImagePack {
  packFormat: number
  packId: string
  generatedAt: string
  characters: string[]
  entryCount: number
  entries: Record<string, PackEntry>
  /** Higher wins a key collision. Shipped packs are absent/0; this is 1. */
  priority?: number
  /**
   * Where these files are served from. The game resolves shipped entries
   * relative to the HTML file and these against the server, so it must be able
   * to tell them apart after merging.
   */
  baseUrl?: string
}

function characterOf(imagePath: string): string | null {
  const m = /characters\/([^/]+)\//.exec(toPosix(imagePath))
  return m ? m[1] : null
}

export interface ProjectOptions {
  packId?: string
  baseUrl?: string
  /** Only entries created at or after this epoch ms. */
  since?: number
  /** Restrict to these character folders. */
  characters?: readonly string[]
  /**
   * Drop entries whose file is missing. On by default: a catalogue entry
   * pointing at a deleted file renders as a broken image, and the index drifts
   * from the folder in normal use (players prune art, restore old libraries).
   */
  requireOnDisk?: boolean
  /** The designer's verdict on a take, by cache key. */
  verdictOf?: (cacheKey: string, entry: CacheEntry) => Verdict | undefined
  /** The checkpoint new takes are drawn on; a take drawn on another ranks below. */
  checkpoint?: string
  /** The newest key vocabulary the reader can read. Default 1: a game that
   *  does not ask is an old one, and gets only takes it can read. */
  keyVersion?: number
}

const VERDICT_RANK: Record<Verdict | 'none', number> = { good: 0, none: 1, regen: 2 }

/** Take order within a key (docs/image-system-redesign.md §5): the
 *  designer's verdict, the current checkpoint, then newest. The game adds the
 *  current look, which only it knows (`takeOrder` in src/services/imageCache.ts). */
export function takeRank(a: PackEntry, b: PackEntry): number {
  return VERDICT_RANK[a.verdict ?? 'none'] - VERDICT_RANK[b.verdict ?? 'none']
    || Number(!!a.staleCheckpoint) - Number(!!b.staleCheckpoint)
    || (b.createdAt ?? 0) - (a.createdAt ?? 0)
}

function checkpointOf(entry: CacheEntry): string | undefined {
  return entry.recipe?.checkpoint ?? entry.genParams?.checkpoint
}

/**
 * Build a pack from the current cache contents.
 *
 * Every take is served, keyed by its cache key (as shipped packs key theirs);
 * the game looks them up by `talentName`, the image key. Takes of one key come
 * in `takeRank` order, so a newer draw never hides a better one.
 */
export function projectPack(cache: CacheStore, opts: ProjectOptions = {}): ImagePack {
  const byKey = new Map<string, [string, PackEntry][]>()
  const characters = new Set<string>()
  let newestOverall = 0

  const wanted = opts.characters ? new Set(opts.characters) : null
  const onDisk = opts.requireOnDisk === false ? null : cache.existingImagePaths()
  const readable = opts.keyVersion ?? 1

  for (const [cacheKey, entry] of Object.entries(cache.entries)) {
    if (opts.since !== undefined && entry.createdAt < opts.since) continue
    if ((entry.keyVersion ?? 1) > readable) continue

    const imagePath = toPosix(entry.imagePath)
    if (onDisk && !onDisk.has(imagePath)) continue

    const character = characterOf(imagePath)
    if (wanted && (character === null || !wanted.has(character))) continue

    const verdict = opts.verdictOf?.(cacheKey, entry)
    const checkpoint = checkpointOf(entry)
    const take: PackEntry = {
      imagePath,
      talentName: entry.talentName,
      ...(entry.imageType ? { imageType: entry.imageType } : {}),
      createdAt: entry.createdAt,
      ...(verdict ? { verdict } : {}),
      ...(entry.look ? { look: entry.look } : {}),
      ...(entry.modTag ? { modTag: entry.modTag } : {}),
      ...(opts.checkpoint && checkpoint && checkpoint !== opts.checkpoint ? { staleCheckpoint: true as const } : {}),
      ...(entry.keyVersion && entry.keyVersion !== 1 ? { keyVersion: entry.keyVersion } : {}),
      ...(entry.found ? { found: true as const } : {}),
    }
    const takes = byKey.get(entry.talentName)
    if (takes) takes.push([cacheKey, take])
    else byKey.set(entry.talentName, [[cacheKey, take]])
    if (character) characters.add(character)
    if (entry.createdAt > newestOverall) newestOverall = entry.createdAt
  }

  const entries: Record<string, PackEntry> = {}
  for (const takes of byKey.values()) {
    takes.sort(([, a], [, b]) => takeRank(a, b))
    for (const [cacheKey, take] of takes) entries[cacheKey] = take
  }

  return {
    packFormat: PACK_FORMAT,
    packId: opts.packId ?? 'local-server',
    // The newest render's date, not "now": this is when the art was made, which
    // is what the staleness notice is actually asking about.
    generatedAt: new Date(newestOverall || Date.now()).toISOString().slice(0, 10),
    characters: [...characters].sort(),
    entryCount: Object.keys(entries).length,
    entries,
    priority: 1,
    ...(opts.baseUrl ? { baseUrl: opts.baseUrl } : {}),
  }
}

/**
 * Per-character counts for the new-game picker badges.
 *
 * Counts only art that is actually on disk — the badge answers "how much will
 * I see", and an index entry for a deleted file would inflate it. The character
 * comes from the image KEY rather than the folder, because the key is what the
 * game asked for; a legacy entry filed in the wrong folder still belongs to the
 * wife it depicts.
 */
export function characterCounts(
  cache: CacheStore,
  characters: readonly string[],
): Record<string, number> {
  const wanted = new Set(characters)
  const onDisk = cache.existingImagePaths()
  const counts: Record<string, number> = {}
  for (const c of wanted) counts[c] = 0

  for (const entry of Object.values(cache.entries)) {
    const character = entry.talentName.toLowerCase().split('__')[0]
    if (!wanted.has(character)) continue
    if (!onDisk.has(toPosix(entry.imagePath))) continue
    counts[character]++
  }
  return counts
}
