/**
 * What the game sends to be recorded with a take, beside the prompt: the pool
 * line, the key version, the prompt builder's version and the facts of the
 * picture (docs/image-system-redesign.md §4). Client-supplied, so anything of
 * the wrong shape is dropped rather than stored.
 */

export interface TakeRecord {
  line?: string
  keyVersion?: number
  builder?: number
  facts?: Record<string, unknown>
  debug?: Record<string, unknown>
}

const MAX_LINE = 2000

const positiveInt = (v: unknown): number | undefined =>
  typeof v === 'number' && Number.isInteger(v) && v > 0 ? v : undefined

const plainObject = (v: unknown): Record<string, unknown> | undefined =>
  v !== null && typeof v === 'object' && !Array.isArray(v) ? v as Record<string, unknown> : undefined

export function takeRecord(asked: Partial<Record<keyof TakeRecord, unknown>>): TakeRecord {
  const line = typeof asked.line === 'string' && asked.line.length <= MAX_LINE ? asked.line : undefined
  const out: TakeRecord = {
    line,
    keyVersion: positiveInt(asked.keyVersion),
    builder: positiveInt(asked.builder),
    facts: plainObject(asked.facts),
    debug: plainObject(asked.debug),
  }
  for (const k of Object.keys(out) as (keyof TakeRecord)[]) if (out[k] === undefined) delete out[k]
  return out
}
