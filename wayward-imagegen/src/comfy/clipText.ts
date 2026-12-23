/**
 * A prompt as the text encoder is given it. The game and mods write booru tags
 * in their canonical underscored form (`hand_under_clothes`, `bar_(place)`);
 * the checkpoints read tags as words, so each underscore becomes a space and a
 * tag's own brackets are escaped, or ComfyUI reads `(place)` as a weight.
 *
 * Left as written: weights like `(tag:1.2)`, short emoticon tags (`^_^`,
 * `o_o`), and anything naming a file (`embedding:...`, `<lora:...>`).
 */

const KEEP = /embedding:|<|^\s*\S{1,3}\s*$/

function tagAsWords(tag: string): string {
  if (KEEP.test(tag)) return tag
  return tag
    .replace(/_\(([^()]*)\)/g, (_m, qualifier: string) => ` \\(${qualifier}\\)`)
    .replace(/(?<=[\p{L}\p{N}'.)])_+(?=[\p{L}\p{N}(\\])/gu, ' ')
}

export function clipText(prompt: string): string {
  return prompt.replace(/[^,]+/g, tagAsWords)
}
