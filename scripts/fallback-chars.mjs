// Lists the Han characters the poster fallback font has to carry: every one used in
// quiz files or screen copy, plus the ones the current subset already has.
// Feed the output to pyftsubset (see scripts/fonts/FALLBACK.txt).
import { readFileSync, readdirSync, statSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const han = /[㐀-䶿一-鿿豈-﫿　-〿＀-￯]/u

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
}

const sources = [...walk(join(root, "src/quizzes")).filter((p) => p.endsWith(".json")), join(root, "src/i18n.js")]
const wanted = new Set()
for (const file of sources) {
  for (const ch of readFileSync(file, "utf8")) if (han.test(ch)) wanted.add(ch.codePointAt(0))
}
console.log([...wanted].sort((a, b) => a - b).map((c) => `U+${c.toString(16).toUpperCase().padStart(4, "0")}`).join(","))
