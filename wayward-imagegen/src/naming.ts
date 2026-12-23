/**
 * Naming, hashing, and key derivation.
 *
 * These decide where a render lands on disk and which cache cell it occupies.
 * They are pure and do no I/O. The game's dev-tools plugin reaches them through
 * `CacheStore` rather than keeping a second copy: there must be exactly one
 * definition of a cache key in the world.
 *
 * Every function here is behaviour-frozen: an existing art library was keyed
 * with them, so a "cleanup" that changes one character of output silently
 * orphans thousands of images. Change them only with a migration.
 */

import type { WorkflowType } from './config.ts'

/**
 * FNV-1a over the prompt pair, 8 hex chars. This is the identity of a render:
 * same prompt text, same cell.
 */
export function hashPrompt(prompt: string, negativePrompt?: string): string {
  const input = JSON.stringify({ prompt, negativePrompt })
  let hash = 2166136261
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}

export interface GenParamsForHash {
  steps?: number
  cfg?: number
  loraStrength?: number
  checkpoint?: string
}

/**
 * The identity of a render, from its prompts and settings.
 *
 * Generation settings are folded in WHEN PRESENT: the same text at nine steps
 * and at fourteen produces different pictures, and they must not share a cache
 * cell. When none are set the plain two-argument hash is used, which is what
 * keeps the historical index valid.
 *
 * This is a contract between whoever writes a cache entry and anything that
 * later verifies one — a contribution bundle cannot be checked if the two sides
 * derive the hash differently. One definition, here.
 */
export function derivePromptHash(
  prompt: string,
  negativePrompt: string,
  params?: GenParamsForHash,
): string {
  const { steps, cfg, loraStrength, checkpoint } = params ?? {}
  if (steps || cfg || loraStrength || checkpoint) {
    return hashPrompt(
      `${prompt}|${negativePrompt}|s${steps ?? ''}c${cfg ?? ''}l${loraStrength ?? ''}|ckpt:${checkpoint ?? ''}`,
    )
  }
  return hashPrompt(prompt, negativePrompt)
}

/**
 * Sanitize a name for the filesystem — matches the client-side sanitization.
 *
 * Permits dashes and preserves DOUBLED underscores so the structured image-key
 * format (`elena__scene-groped_ass__outfit-lingerie__...`) survives intact: the
 * game's cache fallback parses talentName by splitting on `__` and `-`, so
 * collapsing them here would break matching.
 *
 * It is also the first line of path defence — the output alphabet is
 * `[a-z0-9_-]`, so nothing derived from it can escape a directory.
 */
export function sanitizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '_')
    .replace(/_{3,}/g, '__')         // collapse 3+ underscores down to 2
    .replace(/^[_-]+|[_-]+$/g, '')   // trim leading/trailing separators
}

/** The persistent cache key. Includes the workflow so backends stay separate. */
export function getCacheKey(
  talentName: string,
  imageType: string,
  promptHash: string,
  workflow: WorkflowType = 'z-image',
): string {
  return `${workflow}_${sanitizeName(talentName)}_${imageType}_${promptHash}`
}

/** The in-flight dedup key — same identity, different separator. */
export function jobKey(
  talentName: string,
  imageType: string,
  promptHash: string,
  workflow: WorkflowType,
): string {
  return `${workflow}|${sanitizeName(talentName)}|${imageType}|${promptHash}`
}

/**
 * Variant indices at or above the game's cached ceiling are unreachable through
 * normal play (the runtime modulos into 0..ceiling-1). The "+ another variant"
 * button hands them out deliberately, so entries at those indices are flagged
 * `userCreated` and survive a cull.
 *
 * The ceiling belongs to the game (`MAX_CACHED_VARIANTS` in
 * `src/engine/imagePrompts.ts`); it is passed in rather than assumed so the two
 * cannot drift silently.
 */
export const DEFAULT_USER_VARIANT_THRESHOLD = 4

export function isUserCreatedVariant(
  talentName: string,
  threshold = DEFAULT_USER_VARIANT_THRESHOLD,
): boolean {
  const m = talentName.match(/__v-(\d+)/)
  return m ? Number(m[1]) >= threshold : false
}

/**
 * A wife's look fingerprint as the game sends it: a short hash of what her
 * pictures are drawn from (appearance tags, checkpoint). Recorded per render so
 * a picture from before her look changed can be told apart. Anything else is
 * dropped rather than stored.
 */
export function lookFingerprint(value: unknown): string | undefined {
  return typeof value === 'string' && /^[a-z0-9]{1,24}$/.test(value) ? value : undefined
}

/** The game's mods' picture filters a take is drawn under, as the game names
 *  them (`modImageTag`): the same form as a look fingerprint. */
export function modTagOf(value: unknown): string | undefined {
  return lookFingerprint(value)
}

/** A render's identity under mod filters: the prompt hash covers the prompt
 *  and some settings, not size or seed, so a filter that changes only those
 *  would otherwise share the unfiltered picture's cell. */
export function withModTag(promptHash: string, modTag: string | undefined): string {
  return modTag ? hashPrompt(`${promptHash}|mod:${modTag}`) : promptHash
}

/** A folder name we will create from a client-supplied key: no dots, no slashes. */
const FOLDER_NAME = /^[a-z0-9_]{1,64}$/

/**
 * The character a game image key names on its own, with no list to match:
 *   "custom_k3x9__task-idle__outfit-modest__room-taproom__v-0" -> "custom_k3x9"
 *   "custom_k3x9__task-idle__wear-apron.plain_dress__room-taproom__v-0" -> "custom_k3x9"
 *   "wife_preview_custom_k3x9_2"                                -> "custom_k3x9"
 * A key's first `__` field is always its character, so a wife built in the
 * game gets her own folder without anyone adding her to a list. A builder
 * preview carries a counter after the id (`_2`); the game's ids never end in
 * `_<digits>`, so the counter is dropped.
 */
function characterNamedByKey(lower: string): string | null {
  const sep = lower.indexOf('__')
  // `outfit-` before key vocabulary 3, `wear-` (the garments drawn) after.
  const who = sep > 0 && (lower.includes('__outfit-') || lower.includes('__wear-')) ? lower.slice(0, sep)
    : lower.startsWith('wife_preview_') ? lower.slice('wife_preview_'.length).replace(/_\d+$/, '')
    : null
  return who && FOLDER_NAME.test(who) ? who : null
}

/**
 * Extract the character folder from a talentName.
 *   "elena__scene-…__outfit-…__room-…__v-0" -> "elena"
 *   "tavern_emma_break_kitchen_..."         -> "emma"
 *   "emma_serving_abc123"                   -> "emma"
 * Returns null when neither the key nor a known character names one; callers
 * file those under `unknown` rather than guessing, because a wrong folder is a
 * wrong image later.
 */
export function extractCharacterName(
  talentName: string,
  characters: readonly string[],
): string | null {
  const lower = talentName.toLowerCase()

  const keyed = characterNamedByKey(lower)
  if (keyed) return keyed

  if (lower.startsWith('tavern_')) {
    const afterTavern = lower.slice(7)
    for (const char of characters) {
      if (afterTavern.startsWith(char + '_') || afterTavern === char) return char
    }
  }

  for (const char of characters) {
    if (lower.startsWith(char + '_') || lower === char) return char
  }

  return null
}

/**
 * Build a descriptive filename body from a talentName, dropping the character
 * and `tavern_` prefixes:
 *   "pippa__task-idle__outfit-modest__room-taproom__v-13"
 *     -> "task-idle_outfit-modest_room-taproom_v-13"
 *
 * The cache KEY keeps `__` as a field separator; the on-disk FILENAME does not
 * need it, so this collapses to single underscores for readability. Lookups use
 * `talentName` from the cache JSON, never the filename, so the collapse is
 * cosmetic only.
 */
export function buildActivityDescriptor(
  talentName: string,
  characters: readonly string[],
): string {
  const sanitized = sanitizeName(talentName)
  let result = sanitized

  if (result.startsWith('tavern_')) {
    result = result.slice(7)
  }

  const who = extractCharacterName(talentName, characters)
  if (who && result.startsWith(who + '_')) result = result.slice(who.length + 1)

  // Trim leftover separators: sanitizeName lets `__` through as a field
  // separator, so stripping `pippa_` from `pippa__task-...` leaves a leading `_`.
  result = result.replace(/^[_-]+/, '')

  // Filename-only collapse. The cache key still uses `__`.
  result = result.replace(/__+/g, '_')

  if (result.length > 100) {
    result = result.slice(0, 100)
  }

  return result || 'unknown'
}
