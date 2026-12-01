import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

export const DEFAULT_OUT = "/output/entry.txt";

export function resolveOut(argv: readonly string[]): string {
  const index = argv.indexOf("--out");
  if (index === -1) return DEFAULT_OUT;
  const value = argv[index + 1];
  if (!value) throw new Error("--out requires a path");
  return value;
}

export function emit(outPath: string, text: string): void {
  mkdirSync(path.dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, { encoding: "utf8", mode: 0o644 });
  chmodSync(outPath, 0o644);
}
