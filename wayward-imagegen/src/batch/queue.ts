/**
 * Overnight pre-generation.
 *
 * The point of this server is that a player can fill in the pictures their own
 * playthrough will ask for, which takes hours. So the queue lives HERE, not in
 * the browser: they submit a list, close the game, and come back to it done.
 *
 * State is a pair of files per job — the work and the results — so a crash, a
 * reboot, or a closed laptop resumes instead of starting over. That shape is
 * borrowed from the CLI runner that already proved it over multi-day runs.
 */

import * as fs from 'node:fs'
import * as path from 'node:path'
import type { Config, WorkflowType } from '../config.ts'
import type { CacheStore } from '../cache/cacheStore.ts'
import type { JobRunner } from '../comfy/jobRunner.ts'
import { derivePromptHash, lookFingerprint, modTagOf, withModTag } from '../naming.ts'
import { renderOverrides } from '../comfy/pictureSize.ts'
import { takeRecord } from '../cache/takeRecord.ts'
import { installedWorkflow, isBuiltInWorkflow, withWorkflowFile } from '../comfy/workflows/installed.ts'

export interface BatchItem {
  talentId: string
  prompt: string
  negativePrompt?: string
  workflow?: WorkflowType
  imageType?: string
  steps?: number
  cfg?: number
  loraStrength?: number
  checkpoint?: string
  /** The wife's look fingerprint; see `lookFingerprint`. */
  look?: string
  /** The game's mod filters it is drawn under; see `modTagOf`. */
  modTag?: string
  width?: number
  height?: number
  /** How often play is expected to want this. Higher goes first. */
  weight?: number
  /** Draw it even though a take exists: a re-draw by evidence (a verdict, a
   *  stale look), never by a prompt edit. */
  redraw?: true
  /** The pool line the game draws this key from (`CacheStore.hasTake`). */
  line?: string
  /** The rest of what the game records with a take; see `CacheEntry`. */
  keyVersion?: number
  builder?: number
  facts?: Record<string, unknown>
  debug?: Record<string, unknown>
}

export type ItemOutcome = 'completed' | 'cached' | 'error'

interface ResultLine {
  talentId: string
  outcome: ItemOutcome
  at: number
  error?: string
}

export interface BatchStatus {
  jobId: string | null
  running: boolean
  paused: boolean
  total: number
  done: number
  completed: number
  cached: number
  errored: number
  currentKey: string | null
  startedAt: number | null
  /** Seconds remaining, from the observed rate. Null until enough has finished. */
  etaSeconds: number | null
  lastError: string | null
}

/**
 * Consecutive failures that mean something is broken rather than one bad item —
 * ComfyUI gone, out of disk, a wrong checkpoint name. Stopping beats burning
 * hours failing thousands of times.
 */
const CIRCUIT_BREAK_AFTER = 10

/**
 * The most pictures one job holds. The game's largest honest list is about
 * 8,500 a wife (a built wife matching the others), so a caller asking past
 * this is a runaway loop, not a plan.
 */
export const MAX_QUEUED_PICTURES = 100_000

/** A list that would take the queue past MAX_QUEUED_PICTURES; nothing of it is queued. */
export class QueueTooLongError extends Error {
  constructor(public readonly wouldHold: number) {
    super(`the queue would hold ${wouldHold.toLocaleString('en-US')} pictures; it holds at most ${MAX_QUEUED_PICTURES.toLocaleString('en-US')}. Nothing of this list was queued. Clear the queue or send fewer.`)
    this.name = 'QueueTooLongError'
  }
}

/** One line of a job file; null for a blank line or one a power cut left half written. */
function readLine<T>(line: string): T | null {
  if (!line.trim()) return null
  try { return JSON.parse(line) as T } catch { return null }
}

export class BatchQueue {
  private readonly dir: string
  private readonly workflowsDir: string
  private items: BatchItem[] = []
  private results = new Map<string, ResultLine>()
  private jobId: string | null = null
  private running = false
  private paused = false
  private currentKey: string | null = null
  private startedAt: number | null = null
  private lastError: string | null = null
  private consecutiveFailures = 0
  private stopRequested = false

  constructor(
    config: Config,
    private readonly cache: CacheStore,
    private readonly jobs: JobRunner,
    private readonly now: () => number = Date.now,
  ) {
    this.dir = path.join(path.resolve(config.stateDir), 'batch')
    this.workflowsDir = config.workflowsDir
  }

  /** A workflow this server can draw with: built in, or installed (comfy/workflows/installed.ts). */
  canDraw(workflow: string): boolean {
    return isBuiltInWorkflow(workflow) || !!installedWorkflow({ workflowsDir: this.workflowsDir }, workflow)
  }

  private workFile(id: string): string { return path.join(this.dir, `${id}.jsonl`) }
  private resultFile(id: string): string { return path.join(this.dir, `${id}.results.jsonl`) }

  /** Pick up an unfinished job left by a previous run. */
  resume(): this {
    let names: string[]
    try {
      names = fs.readdirSync(this.dir)
    } catch {
      return this
    }
    const jobs = names.filter(n => n.endsWith('.jsonl') && !n.endsWith('.results.jsonl'))
      .map(n => n.replace(/\.jsonl$/, ''))
      .sort()
    const latest = jobs[jobs.length - 1]
    if (!latest) return this

    try {
      this.items = fs.readFileSync(this.workFile(latest), 'utf-8')
        .split('\n').map(l => readLine<BatchItem>(l)).filter(i => i !== null)
      this.jobId = latest
      this.loadResults(latest)
      const left = this.items.length - this.results.size
      if (left > 0) {
        console.log(`[batch] resuming ${latest}: ${left} of ${this.items.length} left`)
        // Paused on resume: an overnight run that restarts on its own after a
        // crash is a surprise. The operator restarts it.
        this.paused = true
      }
    } catch (err) {
      console.warn('[batch] could not resume:', (err as Error).message)
    }
    return this
  }

  private loadResults(id: string): void {
    this.results.clear()
    try {
      const text = fs.readFileSync(this.resultFile(id), 'utf-8')
      for (const line of text.split('\n')) {
        const parsed = readLine<ResultLine>(line)
        if (parsed) this.results.set(parsed.talentId, parsed)
      }
      // A line cut short by a power cut is closed, so the next result starts a line of its own.
      if (text && !text.endsWith('\n')) fs.appendFileSync(this.resultFile(id), '\n')
    } catch { /* no results yet */ }
  }

  private recordResult(line: ResultLine): void {
    this.results.set(line.talentId, line)
    if (!this.jobId) return
    try {
      fs.mkdirSync(this.dir, { recursive: true })
      fs.appendFileSync(this.resultFile(this.jobId), JSON.stringify(line) + '\n')
    } catch (err) {
      console.error('[batch] could not record result:', (err as Error).message)
    }
  }

  /**
   * Accept a list of work.
   *
   * Anything already rendered is dropped here rather than queued and skipped
   * later, so the reported total is the work that will actually happen — an
   * honest number to show a progress bar against.
   *
   * A list bigger than one request arrives in chunks under one job id: a chunk
   * naming the job already held is ADDED to it. Replacing instead kept only the
   * last chunk, so a 5000-picture run stopped after its final 1000.
   */
  enqueue(items: BatchItem[], jobId?: string): { accepted: number; alreadyCached: number; jobId: string } {
    const appending = jobId !== undefined && jobId === this.jobId
    const queued = new Set(appending ? this.items.map(i => i.talentId) : [])
    const fresh: BatchItem[] = []
    let alreadyCached = 0

    for (const item of items) {
      if (queued.has(item.talentId)) continue
      queued.add(item.talentId)
      if (this.alreadyDrawn(item)) {
        alreadyCached++
        continue
      }
      fresh.push(item)
    }

    const id = jobId ?? new Date(this.now()).toISOString().replace(/[:.]/g, '-')
    // Highest demand first: an overnight run rarely finishes the whole space,
    // so what it does get through should be what play actually asks for.
    const work = appending ? [...this.items, ...fresh] : fresh
    if (work.length > MAX_QUEUED_PICTURES) {
      const refused = new QueueTooLongError(work.length)
      console.warn(`[batch] refused ${items.length} pictures: ${refused.message}`)
      throw refused
    }
    work.sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0))

    this.jobId = id
    this.items = work
    if (!appending) {
      this.results.clear()
      this.stopRequested = false
      this.consecutiveFailures = 0
      this.lastError = null
    }

    try {
      fs.mkdirSync(this.dir, { recursive: true })
      const next = this.workFile(id) + '.next'
      fs.writeFileSync(next, work.map(i => JSON.stringify(i)).join('\n') + '\n')
      fs.renameSync(next, this.workFile(id))
      // A stale results file from a reused id would make everything look done.
      if (!appending) fs.rmSync(this.resultFile(id), { force: true })
    } catch (err) {
      console.error('[batch] could not persist the queue:', (err as Error).message)
    }

    return { accepted: fresh.length, alreadyCached, jobId: id }
  }

  start(): void {
    this.paused = false
    this.stopRequested = false
    if (this.running) return
    void this.run()
  }

  pause(): void { this.paused = true }

  clear(): void {
    this.stopRequested = true
    this.paused = true
    this.items = []
    this.results.clear()
    this.currentKey = null
    if (this.jobId) {
      try {
        fs.rmSync(this.workFile(this.jobId), { force: true })
        fs.rmSync(this.resultFile(this.jobId), { force: true })
      } catch { /* best effort */ }
    }
    this.jobId = null
  }

  status(): BatchStatus {
    const outcomes = [...this.results.values()]
    const completed = outcomes.filter(r => r.outcome === 'completed').length
    const cached = outcomes.filter(r => r.outcome === 'cached').length
    const errored = outcomes.filter(r => r.outcome === 'error').length
    const done = outcomes.length

    let etaSeconds: number | null = null
    // Needs a few finished items before the rate means anything.
    if (this.running && this.startedAt !== null && done >= 3 && done < this.items.length) {
      const elapsed = (this.now() - this.startedAt) / 1000
      etaSeconds = Math.round((elapsed / done) * (this.items.length - done))
    }

    return {
      jobId: this.jobId,
      running: this.running,
      paused: this.paused,
      total: this.items.length,
      done,
      completed,
      cached,
      errored,
      currentKey: this.currentKey,
      startedAt: this.startedAt,
      etaSeconds,
      lastError: this.lastError,
    }
  }

  private async run(): Promise<void> {
    this.running = true
    this.startedAt = this.now()
    try {
      while (!this.stopRequested && !this.paused) {
        // The list as it is NOW: a chunk added or a new job posted mid-run is
        // picked up here, most-wanted first, instead of finishing a stale array.
        const item = this.items.find(i => !this.results.has(i.talentId))
        if (!item) break

        this.currentKey = item.talentId
        try {
          const outcome = await this.renderOne(item)
          this.recordResult({ talentId: item.talentId, outcome, at: this.now() })
          this.consecutiveFailures = 0
        } catch (err) {
          const message = (err as Error).message
          this.lastError = message
          this.recordResult({ talentId: item.talentId, outcome: 'error', at: this.now(), error: message })
          this.consecutiveFailures++
          if (this.consecutiveFailures >= CIRCUIT_BREAK_AFTER) {
            // Something is broken, not just this item. Stopping beats spending
            // the night failing thousands of times.
            this.paused = true
            this.lastError = `stopped after ${CIRCUIT_BREAK_AFTER} failures in a row: ${message}`
            console.error(`[batch] ${this.lastError}`)
            break
          }
        }
      }
    } finally {
      this.running = false
      this.currentKey = null
    }
  }

  /** docs/image-system-redesign.md §5: a take exists for the key. */
  private alreadyDrawn(item: BatchItem): boolean {
    return !item.redraw
      && this.cache.hasTake(item.talentId, item.imageType ?? 'portrait', item.workflow ?? 'illustrious', item.line)
  }

  private async renderOne(item: BatchItem): Promise<ItemOutcome> {
    const workflow = item.workflow ?? 'illustrious'
    const imageType = item.imageType ?? 'portrait'
    const promptHash = withWorkflowFile({ workflowsDir: this.workflowsDir }, workflow, withModTag(derivePromptHash(item.prompt, item.negativePrompt ?? '', item), modTagOf(item.modTag)))

    if (this.alreadyDrawn(item)) return 'cached'

    const job = await this.jobs.submit({
      talentId: item.talentId,
      talentName: item.talentId,
      imageType,
      prompt: item.prompt,
      negativePrompt: item.negativePrompt ?? '',
      workflow,
      promptHash,
      overrides: renderOverrides(item),
      // Always bulk: this must not cancel — or be cancelled by — whatever the
      // player is looking at, and it must not trip the interactive rate caps.
      bulk: true,
      look: lookFingerprint(item.look),
      modTag: modTagOf(item.modTag),
      ...takeRecord(item),
    })

    // Wait for the poller to finish it. A render takes tens of seconds, so this
    // is deliberately unhurried.
    const deadline = this.now() + 15 * 60_000
    while (this.now() < deadline) {
      if (this.stopRequested) throw new Error('cancelled')
      const current = this.jobs.get(job.promptId)
      if (!current) break  // reaped after completing
      if (current.status === 'completed') return 'completed'
      if (current.status === 'error') throw new Error(current.error ?? 'render failed')
      await new Promise(r => setTimeout(r, 500))
    }

    // The job may have completed and been reaped while we waited.
    if (this.cache.get(item.talentId, imageType, promptHash, workflow)) return 'completed'
    throw new Error('timed out waiting for the render')
  }
}
