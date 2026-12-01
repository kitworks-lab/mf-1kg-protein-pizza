import { INGREDIENTS, SLICES, proteinPerSlice, totalGrams, totalProtein } from "./macros.ts";

export const MAX_CHARS = 600;

export const BANNED_PHRASES = [
  "guilt-free",
  "zero compromise",
  "game-changer",
  "macros unlocked",
  "cheat meal",
  "protein powder",
  "vital wheat gluten",
] as const;

export function validatePitch(text: string): string[] {
  const errors: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) errors.push(`length ${chars} outside 1..${MAX_CHARS}`);
  if (text.trim().length === 0) errors.push("pitch is only whitespace");
  if (!/^[\x20-\x7e]*$/.test(text)) errors.push("pitch must be printable ASCII on one line");
  if (/\s{2,}|^\s|\s$/.test(text)) errors.push("pitch must be single-spaced and trimmed");
  if (Buffer.byteLength(text, "utf8") !== chars) errors.push("byte length differs from char length");
  const lower = text.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (lower.includes(phrase)) errors.push(`cliche or specialty ingredient: "${phrase}"`);
  }
  if (!/1 kg high-protein pizza/.test(text)) errors.push('pitch must name the "1 kg high-protein pizza"');

  if (totalGrams() !== 1000) errors.push(`ingredients sum to ${totalGrams()} g, not 1000 g`);
  if (!text.includes("1 kg")) errors.push("pitch must name the 1 kg total");
  for (const item of INGREDIENTS) {
    if (!text.includes(`${item.grams} g ${item.label}`)) errors.push(`missing "${item.grams} g ${item.label}"`);
  }

  const protein = Math.round(totalProtein());
  if (!text.includes(`${protein} g of protein`)) errors.push(`pitch must state "${protein} g of protein"`);
  const perSlice = Math.round(proteinPerSlice());
  const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  const sliceWord = words[SLICES] ?? String(SLICES);
  if (!new RegExp(`${sliceWord} slices, ${perSlice} g`, "i").test(text)) {
    errors.push(`pitch must state "${sliceWord} slices, ${perSlice} g" per slice`);
  }
  return errors;
}

export function assertValid(text: string): string {
  const errors = validatePitch(text);
  if (errors.length > 0) throw new Error(`Invalid pitch:\n- ${errors.join("\n- ")}`);
  return text;
}
