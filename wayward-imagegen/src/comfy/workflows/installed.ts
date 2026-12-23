/**
 * Workflows the player installs: a ComfyUI graph in API format, saved as
 * `<id>.json` in the workflows folder (`--workflows`, `WAYWARD_WORKFLOWS`,
 * `workflowsDir`; default `./workflows`). A request names one by id, and its
 * placeholders are filled from the request.
 *
 * A graph is never taken from a request: the API is reachable from any
 * `file://` page (http/cors.ts), and a graph can run any node the player's
 * ComfyUI has installed. Putting the file in the folder is the player's say.
 *
 * Placeholders are strings in a node's inputs. One that is the whole value is
 * replaced by the value itself (a number stays a number); one inside a longer
 * string is replaced as text.
 */

import * as fs from 'node:fs'
import * as path from 'node:path'
import { createHash } from 'node:crypto'
import type { Config } from '../../config.ts'
import { hashPrompt } from '../../naming.ts'
import type { ComfyGraph } from './index.ts'

/** The game's own workflows, built in code (index.ts). */
export const BUILT_IN_WORKFLOWS = ['illustrious', 'z-image'] as const
export type BuiltInWorkflow = typeof BUILT_IN_WORKFLOWS[number]

export function isBuiltInWorkflow(id: string): id is BuiltInWorkflow {
  return (BUILT_IN_WORKFLOWS as readonly string[]).includes(id)
}

/** An installed workflow's id: its file name without `.json`. No `_` or `|`:
 *  the id leads the cache key and the job key, split on those. */
export const WORKFLOW_ID = /^[a-z0-9][a-z0-9.-]{0,63}$/

/** What a request fills in. */
export const PLACEHOLDERS = ['positive', 'negative', 'seed', 'width', 'height', 'steps', 'cfg', 'checkpoint', 'filename_prefix'] as const
export type Placeholder = typeof PLACEHOLDERS[number]
export type PlaceholderValues = Record<Placeholder, string | number>

const TOKEN = /\{\{([a-z_]+)\}\}/g

export interface InstalledWorkflow {
  id: string
  /** The file's text, read when asked for, so an edit takes effect without a restart. */
  text: string
  /** A short hash of the file: an edited workflow draws into a new cell. */
  hash: string
}

function fileOf(config: Pick<Config, 'workflowsDir'>, id: string): string | undefined {
  if (!WORKFLOW_ID.test(id)) return undefined
  return path.join(config.workflowsDir, `${id}.json`)
}

/** The installed workflow with this id, or undefined (not installed, or not a valid id). */
export function installedWorkflow(config: Pick<Config, 'workflowsDir'>, id: string): InstalledWorkflow | undefined {
  if (isBuiltInWorkflow(id)) return undefined
  const file = fileOf(config, id)
  if (!file) return undefined
  let text: string
  try { text = fs.readFileSync(file, 'utf-8') } catch { return undefined }
  return { id, text, hash: createHash('sha256').update(text).digest('hex').slice(0, 12) }
}

/** Every installed workflow: its id, the placeholders it uses, and why it cannot be used if it cannot. */
export function listInstalledWorkflows(config: Pick<Config, 'workflowsDir'>): Array<{ id: string; placeholders: string[]; problem?: string }> {
  let names: string[]
  try { names = fs.readdirSync(config.workflowsDir) } catch { return [] }
  const out: Array<{ id: string; placeholders: string[]; problem?: string }> = []
  for (const name of names.sort()) {
    if (!name.endsWith('.json')) continue
    const id = name.slice(0, -'.json'.length)
    if (!WORKFLOW_ID.test(id) || isBuiltInWorkflow(id)) {
      out.push({ id, placeholders: [], problem: isBuiltInWorkflow(id) ? 'the name of a built-in workflow' : 'a name of lowercase letters, digits, dots and dashes is needed' })
      continue
    }
    const w = installedWorkflow(config, id)
    if (!w) continue
    const problem = workflowProblem(w.text)
    out.push({ id, placeholders: placeholdersIn(w.text), ...(problem ? { problem } : {}) })
  }
  return out
}

/** The placeholders a workflow's text uses, known or not. */
export function placeholdersIn(text: string): string[] {
  return [...new Set([...text.matchAll(TOKEN)].map(m => m[1]))].sort()
}

/** Why this text cannot be drawn with, or undefined. */
export function workflowProblem(text: string): string | undefined {
  let graph: unknown
  try { graph = JSON.parse(text) } catch (e) { return `not JSON: ${e instanceof Error ? e.message : String(e)}` }
  if (!graph || typeof graph !== 'object' || Array.isArray(graph)) return 'not a ComfyUI graph in API format (export it with "Save (API Format)")'
  const unknown = placeholdersIn(text).filter(p => !(PLACEHOLDERS as readonly string[]).includes(p))
  if (unknown.length) return `unknown placeholder ${unknown.map(p => `{{${p}}}`).join(', ')}; known: ${PLACEHOLDERS.map(p => `{{${p}}}`).join(', ')}`
  if (!placeholdersIn(text).includes('positive')) return 'no {{positive}}: the picture would not follow the game'
  return undefined
}

function fill(value: unknown, values: PlaceholderValues): unknown {
  if (typeof value === 'string') {
    const whole = /^\{\{([a-z_]+)\}\}$/.exec(value)
    if (whole && whole[1] in values) return values[whole[1] as Placeholder]
    return value.replace(TOKEN, (m, name: string) => (name in values ? String(values[name as Placeholder]) : m))
  }
  if (Array.isArray(value)) return value.map(v => fill(v, values))
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, values)]))
  }
  return value
}

/** The graph ComfyUI is sent: the workflow with its placeholders filled. Throws on a workflow that cannot be used. */
export function fillWorkflow(w: InstalledWorkflow, values: PlaceholderValues): ComfyGraph {
  const problem = workflowProblem(w.text)
  if (problem) throw new Error(`workflow "${w.id}": ${problem}`)
  return fill(JSON.parse(w.text), values) as ComfyGraph
}

/** A render's cell under an installed workflow: the file's hash folds in, so
 *  an edited workflow draws anew rather than reusing what the old one made.
 *  A built-in workflow's cell is unchanged. */
export function withWorkflowFile(config: Pick<Config, 'workflowsDir'>, workflow: string, promptHash: string): string {
  const w = installedWorkflow(config, workflow)
  return w ? hashPrompt(`${promptHash}|workflow:${w.hash}`) : promptHash
}
