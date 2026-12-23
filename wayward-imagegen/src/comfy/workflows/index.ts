/**
 * ComfyUI graph builders.
 *
 * A "workflow" here is a recipe for turning a prompt pair into the node graph
 * ComfyUI's `/prompt` endpoint accepts. The game never sees these — it sends
 * prompt text and the server decides how to render it — which is exactly why
 * a player can point this at a different checkpoint or sampler without the
 * game knowing or caring.
 *
 * These graphs are behaviour-frozen against `test/fixtures/*.json`. A field
 * that changes renders a different picture into a cache cell the game treats
 * as authoritative, so the fixtures are byte-compared rather than eyeballed.
 */

import type { Config, WorkflowType } from '../../config.ts'
import type { TakeRecipe } from '../../cache/cacheStore.ts'
import { fillWorkflow, installedWorkflow, isBuiltInWorkflow } from './installed.ts'

export interface GenOverrides {
  steps?: number
  cfg?: number
  loraStrength?: number
  checkpoint?: string
  dimensions?: string
}

/** Node-graph shape as ComfyUI's API expects it. */
export type ComfyGraph = Record<string, object>

/**
 * z-image is fully pinned rather than configurable: it is a second backend
 * kept around for comparison, and nothing in the shipped game selects it.
 * Promote fields to `Config` if that changes.
 */
const Z_IMAGE = {
  unet: 'zit\\moodyPornMix_zitV6.safetensors',
  clip: 'qwen_3_4b.safetensors',
  clipType: 'lumina2',
  vae: 'ae.safetensors',
  steps: 9,
  cfg: 1,
  sampler: 'dpmpp_2m_sde',
  scheduler: 'beta',
  defaultDimensions: '1024 x 1024 (1:1)',
} as const

/** The steps the shipped config draws at: a game's ask for steps is read
 *  against it, so a config set to more steps draws every tier at more. */
const SHIPPED_STEPS = 9

/** The game asks for steps by how busy the picture is (8, 12, 18 for the
 *  shipped Lightning setup); the operator's `steps` scales them, so the
 *  setting is never overridden. With the shipped 9 they are as asked. */
export function stepsFor(config: Pick<Config, 'steps'>, asked?: number): number {
  if (!asked) return config.steps
  return Math.max(1, Math.round(asked * config.steps / SHIPPED_STEPS))
}

/** IP-Adapter FaceID settings. Dormant unless a reference image is supplied. */
const FACE_ID = {
  preset: 'FACEID',
  loraStrength: 0.4,
  weight: 2,
  weightV2: 2,
} as const

const DEFAULT_DIMENSIONS = '1024 x 1024 (1:1)'

export function randomSeed(): number {
  return Math.floor(Math.random() * 1000000000000000)
}

/** An installed workflow's {{width}} and {{height}}: the size the game asked
 *  for, upright as the built-in workflow draws it, else the default square. */
function installedSize(overrides?: GenOverrides): [number, number] {
  return drawnSize(overrides?.dimensions ?? DEFAULT_DIMENSIONS, !!overrides?.dimensions) ?? [1024, 1024]
}

/** "1216 x 832 (1.46:1)" as drawn: `invert` turns the preset upright. */
function drawnSize(dimensions: string, invert: boolean): [number, number] | undefined {
  const m = /^(\d+) x (\d+)/.exec(dimensions)
  if (!m) return undefined
  const [w, h] = [Number(m[1]), Number(m[2])]
  return invert ? [h, w] : [w, h]
}

/** How `buildComfyPrompt` draws with these arguments, as the take records it
 *  (`CacheEntry.recipe`). Reads the same defaults the builders do. */
export function recipeOf(
  config: Config,
  workflowType: WorkflowType,
  seed: number,
  overrides?: GenOverrides,
): TakeRecipe {
  if (installedWorkflow(config, workflowType)) {
    const [width, height] = installedSize(overrides)
    return {
      checkpoint: overrides?.checkpoint?.trim() || config.checkpoint,
      seed,
      steps: stepsFor(config, overrides?.steps),
      cfg: overrides?.cfg ?? config.cfg,
      size: [width, height],
    }
  }
  if (workflowType === 'illustrious') {
    return {
      checkpoint: overrides?.checkpoint?.trim() || config.checkpoint,
      loras: config.lora ? [config.lora] : [],
      seed,
      sampler: config.sampler,
      scheduler: config.scheduler,
      steps: stepsFor(config, overrides?.steps),
      cfg: overrides?.cfg ?? config.cfg,
      size: drawnSize(overrides?.dimensions ?? DEFAULT_DIMENSIONS, !!overrides?.dimensions),
    }
  }
  return {
    checkpoint: Z_IMAGE.unet,
    loras: [],
    seed,
    sampler: Z_IMAGE.sampler,
    scheduler: Z_IMAGE.scheduler,
    steps: overrides?.steps ?? Z_IMAGE.steps,
    cfg: overrides?.cfg ?? Z_IMAGE.cfg,
    size: drawnSize(Z_IMAGE.defaultDimensions, false),
  }
}

/** Dispatch to the workflow-specific builder. */
export function buildComfyPrompt(
  cfg: Config,
  textPrompt: string,
  negativePrompt: string,
  filenamePrefix: string,
  workflowType: WorkflowType = 'z-image',
  seed?: number,
  overrides?: GenOverrides,
  referenceImagePath?: string,
): ComfyGraph {
  const installed = installedWorkflow(cfg, workflowType)
  if (installed) {
    const [width, height] = installedSize(overrides)
    return fillWorkflow(installed, {
      positive: textPrompt,
      negative: negativePrompt,
      seed: seed ?? randomSeed(),
      width,
      height,
      steps: stepsFor(cfg, overrides?.steps),
      cfg: overrides?.cfg ?? cfg.cfg,
      checkpoint: overrides?.checkpoint?.trim() || cfg.checkpoint,
      filename_prefix: filenamePrefix,
    })
  }
  if (!isBuiltInWorkflow(workflowType)) throw new Error(`no workflow "${workflowType}" is installed in ${cfg.workflowsDir}`)
  if (workflowType === 'illustrious') {
    return buildIllustriousPrompt(cfg, textPrompt, negativePrompt, filenamePrefix, seed, overrides, referenceImagePath)
  }
  return buildZImagePrompt(textPrompt, filenamePrefix, seed, overrides)
}

/**
 * z-image workflow. Note the negative prompt is deliberately unused — this
 * workflow zeroes the negative conditioning (node 42) instead of encoding it.
 */
export function buildZImagePrompt(
  textPrompt: string,
  filenamePrefix: string,
  seed?: number,
  overrides?: Pick<GenOverrides, 'steps' | 'cfg'>,
): ComfyGraph {
  const actualSeed = seed ?? randomSeed()
  const steps = overrides?.steps ?? Z_IMAGE.steps
  const cfg = overrides?.cfg ?? Z_IMAGE.cfg
  const [zWidth, zHeight] = drawnSize(Z_IMAGE.defaultDimensions, false) ?? [1024, 1024]

  return {
    '39': {
      inputs: { clip_name: Z_IMAGE.clip, type: Z_IMAGE.clipType },
      class_type: 'CLIPLoader',
      _meta: { title: 'Load CLIP' },
    },
    '40': {
      inputs: { vae_name: Z_IMAGE.vae },
      class_type: 'VAELoader',
      _meta: { title: 'Load VAE' },
    },
    '45': {
      inputs: { text: textPrompt, clip: ['39', 0] },
      class_type: 'CLIPTextEncode',
      _meta: { title: 'CLIP Text Encode (Prompt)' },
    },
    '61': {
      inputs: { width: zWidth, height: zHeight, batch_size: 1 },
      class_type: 'EmptyLatentImage',
      _meta: { title: 'Empty Latent Image' },
    },
    '43': {
      inputs: { samples: ['44', 0], vae: ['40', 0] },
      class_type: 'VAEDecode',
      _meta: { title: 'VAE Decode' },
    },
    '9': {
      inputs: { filename_prefix: filenamePrefix, images: ['43', 0] },
      class_type: 'SaveImage',
      _meta: { title: 'Save Image' },
    },
    '62': {
      inputs: { unet_name: Z_IMAGE.unet, weight_dtype: 'default' },
      class_type: 'UNETLoader',
      _meta: { title: 'Load Diffusion Model' },
    },
    '47': {
      inputs: { shift: 1, model: ['62', 0] },
      class_type: 'ModelSamplingAuraFlow',
      _meta: { title: 'ModelSamplingAuraFlow' },
    },
    '42': {
      inputs: { conditioning: ['45', 0] },
      class_type: 'ConditioningZeroOut',
      _meta: { title: 'Conditioning Zero Out' },
    },
    '44': {
      inputs: {
        seed: actualSeed,
        steps,
        cfg,
        sampler_name: Z_IMAGE.sampler,
        scheduler: Z_IMAGE.scheduler,
        denoise: 1,
        model: ['47', 0],
        positive: ['45', 0],
        negative: ['42', 0],
        latent_image: ['61', 0],
      },
      class_type: 'KSampler',
      _meta: { title: 'KSampler' },
    },
  }
}

/**
 * Illustrious XL — the workflow the game actually ships against.
 *
 * The model chain is assembled by rebinding `modelOutput` as optional stages
 * are added (FaceID, then the speed LoRA), so the graph stays valid whether
 * either is present.
 */
export function buildIllustriousPrompt(
  config: Config,
  textPrompt: string,
  negativePrompt: string,
  filenamePrefix: string,
  seed?: number,
  overrides?: GenOverrides,
  referenceImagePath?: string,
): ComfyGraph {
  const actualSeed = seed ?? randomSeed()

  const steps = stepsFor(config, overrides?.steps)
  const cfg = overrides?.cfg ?? config.cfg
  const loraStrength = overrides?.loraStrength ?? config.loraStrength ?? 1
  const checkpoint = overrides?.checkpoint?.trim() || config.checkpoint
  const [width, height] = installedSize(overrides)

  const nodes: ComfyGraph = {
    '1407': {
      inputs: { ckpt_name: checkpoint },
      class_type: 'CheckpointLoaderSimple',
      _meta: { title: 'Load Checkpoint' },
    },
    '15': {
      inputs: { stop_at_clip_layer: config.clipSkip ?? -2, clip: ['1407', 1] },
      class_type: 'CLIPSetLastLayer',
      _meta: { title: 'Clip Skip' },
    },
    '522': {
      inputs: { text: textPrompt, clip: ['15', 0] },
      class_type: 'CLIPTextEncode',
      _meta: { title: 'Style' },
    },
    '1440': {
      inputs: { text: negativePrompt, clip: ['15', 0] },
      class_type: 'CLIPTextEncode',
      _meta: { title: 'Negative' },
    },
    '1457': {
      inputs: { width, height, batch_size: 1 },
      class_type: 'EmptyLatentImage',
      _meta: { title: 'Empty Latent Image' },
    },
    '1291': {
      inputs: { samples: ['1536', 0], vae: ['1407', 2] },
      class_type: 'VAEDecode',
      _meta: { title: 'VAE Decode' },
    },
    '1441': {
      inputs: { filename_prefix: filenamePrefix, images: ['1291', 0] },
      class_type: 'SaveImage',
      _meta: { title: 'Save Image' },
    },
  }

  let modelOutput: [string, number] = ['1407', 0]

  if (referenceImagePath) {
    nodes['1541'] = {
      inputs: { image: referenceImagePath, upload: 'image' },
      class_type: 'LoadImage',
      _meta: { title: 'Load Image' },
    }
    nodes['1539'] = {
      inputs: {
        preset: FACE_ID.preset,
        lora_strength: FACE_ID.loraStrength,
        provider: 'CPU',
        model: ['1407', 0],
      },
      class_type: 'IPAdapterUnifiedLoaderFaceID',
      _meta: { title: 'IPAdapterUnifiedLoaderFaceID' },
    }
    nodes['1540'] = {
      inputs: {
        weight: FACE_ID.weight,
        weight_faceidv2: FACE_ID.weightV2,
        weight_type: 'ease in',
        combine_embeds: 'concat',
        start_at: 0,
        end_at: 1,
        embeds_scaling: 'V only',
        model: ['1539', 0],
        ipadapter: ['1539', 1],
        image: ['1541', 0],
      },
      class_type: 'IPAdapterFaceID',
      _meta: { title: 'IPAdapterFaceID' },
    }
    modelOutput = ['1540', 0]
  }

  // Speed LoRA. An empty `lora` disables it — the right setting for a
  // checkpoint that already has acceleration baked in.
  if (config.lora) {
    nodes['1538'] = {
      inputs: {
        lora_name: config.lora,
        strength_model: loraStrength,
        model: modelOutput,
      },
      class_type: 'LoraLoaderModelOnly',
      _meta: { title: 'LoraLoaderModelOnly' },
    }
    modelOutput = ['1538', 0]
  }

  nodes['1536'] = {
    inputs: {
      seed: actualSeed,
      steps,
      cfg,
      sampler_name: config.sampler,
      scheduler: config.scheduler,
      denoise: 1,
      model: modelOutput,
      positive: ['522', 0],
      negative: ['1440', 0],
      latent_image: ['1457', 0],
    },
    class_type: 'KSampler',
    _meta: { title: 'KSampler' },
  }

  return nodes
}

/**
 * Wan i2v video. Unlike the image workflows this patches a user-supplied
 * workflow JSON rather than building a graph from scratch, because the node
 * ids are whatever the player's exported workflow used. We only rewrite the
 * inputs we own; everything else is left exactly as they saved it.
 */
export function buildWanVideoPrompt(
  workflowJson: string,
  textPrompt: string,
  negativePrompt: string,
  sourceImagePath: string,
  filenamePrefix: string,
  seed?: number,
): ComfyGraph {
  const actualSeed = seed ?? randomSeed()
  const workflow = JSON.parse(workflowJson) as Record<string, { inputs?: Record<string, unknown> }>

  const patch = (id: string, inputs: Record<string, unknown>): void => {
    const node = workflow[id]
    if (!node) {
      throw new Error(
        `Wan video workflow is missing node "${id}". The bundled workflow expects `
        + `the node ids from ComfyUI_00033_.json; a differently-exported workflow `
        + `needs its ids remapped.`,
      )
    }
    node.inputs = { ...node.inputs, ...inputs }
  }

  patch('241', { image: sourceImagePath })
  patch('207:93', { text: textPrompt })
  patch('207:89', { text: negativePrompt })
  patch('216', { value: actualSeed, mode: true, action: 'fixed', last_seed: actualSeed })
  patch('207:86', { noise_seed: actualSeed, motion_amplitude: 1 })
  patch('207:178', { noise_seed: actualSeed })
  patch('221', { filename_prefix: filenamePrefix })

  return workflow as ComfyGraph
}
