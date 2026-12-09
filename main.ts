// Fourth pass in the submit session — the feline verdict, filed fresh for the record.
// Third pass in the submit session — the gate still runs before any write, and the cat still judges.
import * as fs from "node:fs";

const head = "Two stars: the human leaves for ten hours, ";
const middle = "comes home smelling of other cats, ";
const tail = "and still expects me to pretend the empty bowl is a lifestyle choice.";
const verdict = head + middle + tail;

const size = [...verdict].length;
if (size < 1 || size > 199) {
  throw new Error("verdict length must be 1-199 characters, got " + size);
}
if (verdict.includes("\n")) {
  throw new Error("verdict must be a single line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
const target = dir + "/entry.txt";
fs.writeFileSync(target, verdict, "utf8");
fs.chmodSync(target, 0o644);
console.log("verdict filed: " + size + " characters -> " + target);
