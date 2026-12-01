import { emit, resolveOut } from "./src/emit.ts";
import { PITCH } from "./src/pitch.ts";
import { assertValid } from "./src/validate.ts";

emit(resolveOut(process.argv.slice(2)), assertValid(PITCH));
