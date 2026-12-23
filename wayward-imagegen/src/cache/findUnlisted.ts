/**
 * Pictures in the folder that the index does not list, and listing them again.
 *
 * The index is the only record of which file is which key, so a lost index
 * leaves every picture on disk unreachable. A file's name carries its key
 * (`saveImage`): the character folder, then the key with `__` collapsed to
 * `_`, then the image type and a timestamp. The `__` before each key field is
 * put back where a field name follows (`task-`, `wear-`, `room-` ...). A name
 * cut at the 100-character limit has lost the end of its key and is left out:
 * a wrong key is a wrong picture. A name from an older key vocabulary comes
 * back as that older key, which the game carries forward (`KEY_MIGRATIONS`).
 *
 * Found pictures have no prompt; their prompt hash is their timestamp, so each
 * is its own take and never replaces one the index has.
 */
import type { CacheStore } from './cacheStore.ts'
import type { WorkflowType } from '../config.ts'
import { toPosix } from './paths.ts'

/** The key fields an image key can carry after the character. */
const KEY_FIELDS = ['abed', 'aft', 'cast', 'cid', 'drunk', 'exp', 'face', 'fin', 'grp', 'gslot', 'kv', 'look', 'mood', 'mp', 'ms', 'outfit', 'reaction', 'room', 'scene', 'task', 'v', 'wear']
const FIELD_START = new RegExp(`_(?=(?:${KEY_FIELDS.join('|')})-)`, 'g')
/** `buildActivityDescriptor` cuts the name here. */
const NAME_LIMIT = 100
const FILE = /^(.+)_([a-z]+)_(\d{10,})\.(?:webp|png)$/

export interface FoundPicture {
  imagePath: string
  talentName: string
  imageType: string
  createdAt: number
}

/** The key a picture's file name was saved under, or null when it cannot be
 *  read back whole. */
export function keyFromFileName(character: string, fileName: string): Omit<FoundPicture, 'imagePath'> | null {
  const m = FILE.exec(fileName)
  if (!m) return null
  const [, descriptor, imageType, stamp] = m
  if (descriptor.length >= NAME_LIMIT || !descriptor.includes('-')) return null
  const body = descriptor.replace(FIELD_START, '__')
  if (!body.includes('__')) return null
  const talentName = body.startsWith(character + '__') ? body : `${character}__${body}`
  return { talentName, imageType, createdAt: Number(stamp) }
}

export interface Unlisted {
  found: FoundPicture[]
  /** Unlisted pictures whose name does not give back a whole key. */
  skipped: number
}

/** Pictures under `<workflow>/characters/<who>/` that no index entry points at. */
export function findUnlisted(cache: CacheStore): Unlisted {
  const listed = new Set(Object.values(cache.entries).map(e => toPosix(e.imagePath)))
  const found: FoundPicture[] = []
  let skipped = 0
  for (const imagePath of cache.existingImagePaths(0)) {
    if (listed.has(imagePath) || !/\.(?:webp|png)$/.test(imagePath)) continue
    const [, , character, fileName] = imagePath.split('/')
    const key = fileName && character !== 'unknown' ? keyFromFileName(character, fileName) : null
    if (key) found.push({ imagePath, ...key })
    else skipped++
  }
  return { found, skipped }
}

/** List the found pictures in the index, in one save. */
export function listFound(cache: CacheStore, found: readonly FoundPicture[]): void {
  cache.addFound(found.map(f => ({
    ...f,
    workflow: f.imagePath.split('/')[0] as WorkflowType,
    promptHash: f.createdAt.toString(16).padStart(12, '0'),
  })))
}
