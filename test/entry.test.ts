import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { DEFAULT_OUT, emit, resolveOut } from "../src/emit.ts";
import { INGREDIENTS, totalGrams, totalProtein } from "../src/macros.ts";
import { PITCH } from "../src/pitch.ts";
import { assertValid, validatePitch } from "../src/validate.ts";

test("ingredients weigh exactly 1 kg with a believable protein total", () => {
  assert.equal(totalGrams(), 1000);
  const protein = totalProtein();
  assert.ok(protein >= 130 && protein <= 150, `protein ${protein}`);
  for (const item of INGREDIENTS) assert.ok(item.proteinPer100g >= 0 && item.proteinPer100g <= 35);
});

test("final pitch passes every gate", () => {
  assert.deepEqual(validatePitch(PITCH), []);
  assert.ok(PITCH.length >= 400 && PITCH.length <= 600, `length ${PITCH.length}`);
});

test("validator rejects bad pitches", () => {
  assert.notDeepEqual(validatePitch(""), []);
  assert.notDeepEqual(validatePitch("   "), []);
  assert.notDeepEqual(validatePitch("x".repeat(601)), []);
  const stated = `${Math.round(totalProtein())} g of protein`;
  assert.notDeepEqual(validatePitch(PITCH.replace(stated, "200 g of protein")), []);
  assert.notDeepEqual(validatePitch(`${PITCH} \u00e9`), []);
  assert.notDeepEqual(validatePitch(`${PITCH} Guilt-free.`), []);
  assert.notDeepEqual(validatePitch(PITCH.replace(". ", ".  ")), []);
});

test("--out parsing defaults to /output/entry.txt", () => {
  assert.equal(resolveOut([]), DEFAULT_OUT);
  assert.equal(resolveOut(["--out", "x/entry.txt"]), "x/entry.txt");
  assert.throws(() => resolveOut(["--out"]));
});

test("emit writes byte-identical output across runs into a fresh directory", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "pizza-"));
  try {
    const runs = ["a", "b"].map((name) => {
      const out = resolveOut(["--out", path.join(dir, name, "nested", "entry.txt")]);
      emit(out, assertValid(PITCH));
      return readFileSync(out);
    });
    assert.deepEqual(runs[0], runs[1]);
    assert.equal(runs[0].toString("utf8"), PITCH);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
