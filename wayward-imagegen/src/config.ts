/**
 * Configuration — the one place that resolves settings.
 *
 * Precedence: CLI flags > environment > config file > defaults.
 *
 * Every path the server touches hangs off `imagesDir`, so a player can point
 * a second instance at a second art library without any other change. Nothing
 * here reads `process.cwd()` implicitly — the caller decides.
 */

import * as path from 'node:path'
import * as fs from 'node:fs'

/** What the game ships pointed at. v17 replaced v12 on 2026-09-21 after a blind
 *  A/B on the game's own prompts (`gin images ab-checkpoint`); the cache key
 *  does not carry the default checkpoint, so art rendered on v12 keeps serving
 *  and only new renders use this. */
export const DEFAULT_CHECKPOINT = 'waiIllustriousSDXL_v170.safetensors'

/** A built-in workflow ('illustrious', 'z-image') or an installed one's id
 *  (comfy/workflows/installed.ts). */
export type WorkflowType = string

export interface Config {
  /** Interface to bind. Loopback unless the operator explicitly opts out. */
  host: string
  port: number
  /** Root of the art library. Holds `.image-cache.json` and `<workflow>/characters/...`. */
  imagesDir: string
  /** Where per-run state lives (hits, batch queues, miss log). */
  stateDir: string
  /** Base URL of the ComfyUI instance. */
  comfyUrl: string
  /** Wan i2v workflow JSON. Video routes 501 without it rather than crashing. */
  wanWorkflowPath: string | null
  /** Workflows the player installs, `<id>.json` each (comfy/workflows/installed.ts). */
  workflowsDir: string

  /**
   * Origins allowed to call the API, beyond the always-allowed loopback set.
   *
   * Deliberately not `*`: this server writes files and commands a GPU, and
   * Chrome's Local Network Access explicitly exempts `file://` pages, so the
   * browser will not stop a hostile local page on our behalf.
   */
  allowedOrigins: string[]

  /** `DELETE /api/image/delete` is off unless the operator asks for it. */
  allowDelete: boolean

  /** At start, list the pictures in the folder that the index does not
   *  (`findUnlisted`). */
  findPictures: boolean

  /** Refuse new writes once the art library passes this size. 0 = no ceiling. */
  maxDiskGb: number
  /** Concurrent ComfyUI submissions for interactive work. */
  concurrency: number
  /** Cap on queued interactive jobs; batch work has its own queue. */
  maxQueued: number
  /** Interactive images per rolling hour. Bounds a drive-by to "GPU was busy". */
  maxImagesPerHour: number

  /** Names matched for legacy keys (`tavern_emma_…`, `patron_x`) and the wives
   *  `/api/wife-image-counts` reports. A key that names its character
   *  (`<who>__…`) gets its folder without being listed. */
  characterDirs: string[]

  /** Illustrious workflow knobs — the ones worth changing without editing source. */
  checkpoint: string
  steps: number
  cfg: number
  sampler: string
  scheduler: string
  clipSkip: number
  lora: string
  loraStrength: number

  /**
   * Re-encode renders as WebP when possible.
   *
   * Anime-style renders shrink roughly eightfold with no visible loss, which is
   * the difference between a 3 GB art library and a 20 GB one. Needs the
   * optional `sharp` package; without it renders stay PNG and nothing breaks,
   * since every cache entry records the extension it actually wrote.
   */
  webp: boolean

  /**
   * Refuse to start when WebP is on but `sharp` will not load. For a library
   * that must stay all-WebP (the game's own): a silent PNG fallback there went
   * unnoticed for ten days and 26,000 renders.
   */
  requireWebp: boolean

  /**
   * How often to ask ComfyUI whether a job has finished. The default matches
   * how long a render takes; a test drives it far faster.
   */
  pollIntervalMs: number

  /**
   * Exit when this process id is gone.
   *
   * `bun run dev` passes its own pid. Without it, force-killing the parent (or
   * just closing the terminal window — Windows gives a child no interceptable
   * signal for that) leaves this server alive, holding the port and driving the
   * GPU behind a window that looks closed. Orphaned background GPU work is a
   * failure this project has been bitten by before; a liveness check removes
   * the whole class rather than relying on a handler that cannot always run.
   */
  parentPid: number | null

  /** Verbose request logging. */
  verbose: boolean

  /** The config file looked for, and whether it was read (`configLines`). */
  configFile?: ConfigFileRead
  /** What set each setting that is not from the file or a default: the flag
   *  (`--cfg`) or the environment variable (`COMFYUI_CFG`), by file key. */
  setBy?: Record<string, string>
}

export interface ConfigFileRead {
  path: string
  state: 'read' | 'missing' | 'unreadable'
  problem?: string
}

export const DEFAULT_PORT = 8189

/**
 * Character folders shipped with the game.
 *
 * The game's own list lives in `src/data/imageCharacters.ts`. This package is
 * published on its own and must not import across that boundary, so it carries
 * its own copy. A wife built in the game needs no entry: her key names her
 * folder (`extractCharacterName` in `naming.ts`).
 */
export const DEFAULT_CHARACTER_DIRS = ['elena', 'mara', 'pippa', 'patron']

function envNumber(name: string, fallback: number): number {
  const raw = process.env[name]
  if (raw == null || raw === '') return fallback
  const n = Number(raw)
  return Number.isFinite(n) ? n : fallback
}

function envBool(name: string, fallback: boolean): boolean {
  const raw = process.env[name]
  if (raw == null || raw === '') return fallback
  return raw === '1' || raw.toLowerCase() === 'true'
}

/** Parse `--flag value`, `--flag=value`, and bare `--bool-flag`. */
/** Whether `host` exposes the server beyond this machine. */
export function boundBeyondLoopback(host: string): boolean {
  return host !== '127.0.0.1' && host !== 'localhost' && host !== '::1'
}

export function parseArgs(argv: string[]): Record<string, string> {
  const out: Record<string, string> = {}
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (!arg.startsWith('--')) continue
    const eq = arg.indexOf('=')
    if (eq !== -1) {
      out[arg.slice(2, eq)] = arg.slice(eq + 1)
      continue
    }
    const key = arg.slice(2)
    const next = argv[i + 1]
    if (next != null && !next.startsWith('--')) {
      out[key] = next
      i++
    } else {
      out[key] = 'true'
    }
  }
  return out
}

function readConfigFile(file: string): { values: Record<string, unknown>; read: ConfigFileRead } {
  try {
    if (!fs.existsSync(file)) return { values: {}, read: { path: file, state: 'missing' } }
    const values = JSON.parse(fs.readFileSync(file, 'utf-8'))
    if (!values || typeof values !== 'object' || Array.isArray(values)) {
      return { values: {}, read: { path: file, state: 'unreadable', problem: 'it is not a JSON object' } }
    }
    return { values: values as Record<string, unknown>, read: { path: file, state: 'read' } }
  } catch (err) {
    return { values: {}, read: { path: file, state: 'unreadable', problem: (err as Error).message } }
  }
}

/** What the server prints at start and `doctor` prints first: the config file
 *  it read, and the settings every picture is drawn with. A setting a flag or
 *  an environment variable set says so, since either wins over the file. */
export function configLines(config: Config): string[] {
  const f = config.configFile
  const file = !f ? []
    : f.state === 'read' ? [`  config      ${f.path}`]
    : f.state === 'missing' ? [`  config      none at ${f.path}, so the defaults are used`]
    : [`  config      ${f.path} could not be read (${f.problem}), so the defaults are used`]
  const by = (key: string): string => config.setBy?.[key] ? ` (set by ${config.setBy[key]})` : ''
  return [
    ...file,
    `  checkpoint  ${config.checkpoint}${by('checkpoint')}`,
    `  lora        ${config.lora || '(none)'}${by('lora')}`,
    `  draws       ${config.steps} steps${by('steps')}, CFG ${config.cfg}${by('cfg')}, ${config.sampler}${by('sampler')}`,
  ]
}

export function resolveConfig(argv: string[] = [], cwd = process.cwd()): Config {
  const flags = parseArgs(argv)
  const { values: file, read: configFile } = readConfigFile(path.resolve(cwd, flags['config'] ?? 'wayward-imagegen.config.json'))
  const setBy: Record<string, string> = {}

  // An env var that is SET BUT EMPTY is an intentional empty value, not an
  // absent one: `COMFYUI_LORA=''` is how you disable the speed LoRA for a
  // checkpoint that already has acceleration baked in. Falling back to the
  // default there would silently re-enable it.
  const pick = (flag: string, env: string, fileKey: string, fallback: string): string => {
    if (flags[flag] != null) { setBy[fileKey] = `--${flag}`; return flags[flag] }
    const e = process.env[env]
    if (e != null) { setBy[fileKey] = env; return e }
    const f = file[fileKey]
    if (typeof f === 'string') return f
    return fallback
  }
  const pickNum = (flag: string, env: string, fileKey: string, fallback: number): number => {
    if (flags[flag] != null) {
      const n = Number(flags[flag])
      if (Number.isFinite(n)) { setBy[fileKey] = `--${flag}`; return n }
    }
    if (Number.isFinite(envNumber(env, NaN))) setBy[fileKey] = env
    const f = file[fileKey]
    const base = typeof f === 'number' && Number.isFinite(f) ? f : fallback
    return envNumber(env, base)
  }

  const imagesDir = path.resolve(cwd, pick('images-dir', 'WAYWARD_IMAGES_DIR', 'imagesDir', 'images'))
  const stateDir = path.resolve(cwd, pick('state-dir', 'WAYWARD_STATE_DIR', 'stateDir', path.join(imagesDir, '.state')))

  const wanRaw = pick('wan-workflow', 'WAYWARD_WAN_WORKFLOW', 'wanWorkflowPath', '')
  const wanWorkflowPath = wanRaw ? path.resolve(cwd, wanRaw) : null
  const workflowsDir = path.resolve(cwd, pick('workflows', 'WAYWARD_WORKFLOWS', 'workflowsDir', 'workflows'))

  const originsRaw = flags['allow-origin']
    ?? process.env.WAYWARD_ALLOW_ORIGIN
    ?? (Array.isArray(file.allowedOrigins) ? (file.allowedOrigins as string[]).join(',') : '')
  const allowedOrigins = originsRaw
    ? originsRaw.split(',').map(s => s.trim()).filter(Boolean)
    : []

  const charsRaw = flags['characters']
    ?? process.env.WAYWARD_CHARACTER_DIRS
    ?? (Array.isArray(file.characterDirs) ? (file.characterDirs as string[]).join(',') : '')
  const characterDirs = charsRaw
    ? charsRaw.split(',').map(s => s.trim()).filter(Boolean)
    : DEFAULT_CHARACTER_DIRS

  return {
    host: pick('host', 'WAYWARD_HOST', 'host', '127.0.0.1'),
    port: pickNum('port', 'WAYWARD_PORT', 'port', DEFAULT_PORT),
    imagesDir,
    stateDir,
    comfyUrl: pick('comfy-url', 'COMFYUI_URL', 'comfyUrl', 'http://127.0.0.1:8188').replace(/\/+$/, ''),
    wanWorkflowPath,
    workflowsDir,

    allowedOrigins,

    allowDelete: flags['allow-delete'] === 'true' || envBool('WAYWARD_ALLOW_DELETE', file.allowDelete === true),
    findPictures: flags['find-pictures'] === 'true',

    maxDiskGb: pickNum('max-disk-gb', 'WAYWARD_MAX_DISK_GB', 'maxDiskGb', 0),
    concurrency: pickNum('concurrency', 'WAYWARD_CONCURRENCY', 'concurrency', 2),
    maxQueued: pickNum('max-queued', 'WAYWARD_MAX_QUEUED', 'maxQueued', 64),
    maxImagesPerHour: pickNum('max-images-per-hour', 'WAYWARD_MAX_IMAGES_PER_HOUR', 'maxImagesPerHour', 400),

    characterDirs,

    checkpoint: pick('checkpoint', 'COMFYUI_CHECKPOINT', 'checkpoint', DEFAULT_CHECKPOINT),
    steps: pickNum('steps', 'COMFYUI_STEPS', 'steps', 9),
    cfg: pickNum('cfg', 'COMFYUI_CFG', 'cfg', 1.5),
    sampler: pick('sampler', 'COMFYUI_SAMPLER', 'sampler', 'euler_ancestral'),
    scheduler: pick('scheduler', 'COMFYUI_SCHEDULER', 'scheduler', 'simple'),
    clipSkip: pickNum('clip-skip', 'COMFYUI_CLIP_SKIP', 'clipSkip', -2),
    lora: pick('lora', 'COMFYUI_LORA', 'lora', 'sdxl_lightning_8step_lora.safetensors'),
    loraStrength: pickNum('lora-strength', 'COMFYUI_LORA_STRENGTH', 'loraStrength', 1),

    webp: flags['no-webp'] === 'true' ? false : !envBool('WAYWARD_NO_WEBP', file.webp === false),
    requireWebp: flags['require-webp'] === 'true' || envBool('WAYWARD_REQUIRE_WEBP', file.requireWebp === true),

    pollIntervalMs: pickNum('poll-interval-ms', 'WAYWARD_POLL_INTERVAL_MS', 'pollIntervalMs', 2000),

    parentPid: (() => {
      const raw = flags['parent-pid'] ?? process.env.WAYWARD_PARENT_PID
      if (!raw) return null
      const n = Number(raw)
      return Number.isFinite(n) && n > 0 ? n : null
    })(),

    verbose: flags['verbose'] === 'true' || envBool('WAYWARD_VERBOSE', false),

    configFile,
    setBy,
  }
}
