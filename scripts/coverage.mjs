// Prints which tests exist in which locale, so the next translation batch is easy to pick.
// Usage: npm run coverage            (table)
//        npm run coverage -- --todo  (only tests missing somewhere, with their question count)
import { quizzesByLocale, locales } from "../src/content.js"

const todo = process.argv.includes("--todo")
const ids = new Map()
for (const locale of locales) {
  for (const quiz of quizzesByLocale[locale.id]) {
    if (!ids.has(quiz.id)) ids.set(quiz.id, { quiz, in: new Set() })
    ids.get(quiz.id).in.add(locale.id)
  }
}

const cols = locales.map((l) => l.id)
const size = (quiz) => (quiz.kind === "worldcup" ? "cup" : `${quiz.questions.length}q`)
const rows = [...ids.values()]
  .filter((row) => !todo || row.in.size < cols.length)
  .sort((a, b) => b.in.size - a.in.size || a.quiz.id.localeCompare(b.quiz.id))

const width = Math.max(...rows.map((row) => row.quiz.id.length), 4)
console.log(`${"id".padEnd(width)}  size  ${cols.map((c) => c.padEnd(3)).join("")}`)
for (const row of rows) {
  const marks = cols.map((c) => (row.in.has(c) ? "●  " : "·  ")).join("")
  console.log(`${row.quiz.id.padEnd(width)}  ${size(row.quiz).padEnd(4)}  ${marks}`)
}
console.log(`\n${cols.map((c) => `${c} ${quizzesByLocale[c].length}`).join(", ")}`)
