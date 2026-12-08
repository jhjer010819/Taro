import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import {
  assertContent,
  assertQuiz,
  compareGallery,
  findQuiz,
  homeHref,
  loadQuizDirectory,
  loadQuizFile,
  locales,
  quizHref,
  quizSource,
  quizzes,
  quizzesByLocale,
  relatedQuizzes,
  resultForScore,
  resultHref,
  resultsOf,
  site,
  tagLabel,
  tags,
  xDefaultLocale,
  xDefaultPath,
} from "../src/content.js"
import { copyFor } from "../src/i18n.js"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
assertContent()

function read(path) {
  return readFileSync(join(root, path), "utf8")
}

function pngSize(path) {
  const buf = readFileSync(join(root, path))
  if (buf.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
    throw new Error(`${path} is not a png`)
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), bytes: buf.length }
}

// A KAKAO_JS_KEY build adds data-kakao-key to <html>, so allow attributes after lang.
function hasLang(html, locale) {
  return new RegExp(`<html lang="${locale.htmlLang}"[ >]`).test(html)
}

function homePath(locale) {
  return `${locale.prefix.replace(/^\//, "")}/index.html`
}

function assertRedirect(html, file, target) {
  if (!html.includes(`http-equiv="refresh" content="0; url=${target}"`)) {
    throw new Error(`${file} missing refresh to ${target}`)
  }
  if (!html.includes(`location.replace(${JSON.stringify(target)})`)) {
    throw new Error(`${file} missing location.replace ${target}`)
  }
  if (!html.includes(`rel="canonical" href="${site.url}${target}"`)) {
    throw new Error(`${file} missing canonical ${target}`)
  }
  if (!html.includes('name="robots" content="noindex"')) throw new Error(`${file} redirect should be noindex`)
}

function assertSwitch(html, file, locale, page) {
  if (!html.includes("🌐")) throw new Error(`${file} missing language menu`)
  if (html.includes('class="lang-switch"')) throw new Error(`${file} still has the old language toggle`)
  for (const other of locales) {
    const href = pageHref(other.id, page) ?? homeHref(other.id)
    if (!html.includes(`href="${href}"`)) throw new Error(`${file} missing switch ${other.id} -> ${href}`)
    const alternate = `rel="alternate" hreflang="${other.htmlLang}"`
    const hasPage = Boolean(pageHref(other.id, page)) && (page.type !== "home" || quizzesByLocale[other.id].length > 0)
    if (page.type === "home" && quizzesByLocale[locale.id].length === 0) {
      if (html.includes(alternate)) throw new Error(`${file} empty home should not hreflang ${other.id}`)
      continue
    }
    if (hasPage && other.id !== locale.id) {
      const absolute = `${site.url}${href}`
      if (!html.includes(`hreflang="${other.htmlLang}" href="${absolute}"`)) {
        throw new Error(`${file} missing hreflang ${other.id}`)
      }
    } else if (other.id !== locale.id && page.type !== "info" && html.includes(alternate)) {
      throw new Error(`${file} unexpected hreflang ${other.id}`)
    }
  }
  const xHref = page.type === "home" && quizzesByLocale[locale.id].length === 0
    ? `${site.url}${homeHref(xDefaultLocale)}`
    : `${site.url}${xDefaultPath(page)}`
  if (!html.includes(`hreflang="x-default" href="${xHref}"`)) {
    throw new Error(`${file} x-default should be ${xHref}`)
  }
}

function pageHref(localeId, page) {
  if (page.type === "home") return quizzesByLocale[localeId].length > 0 ? homeHref(localeId) : null
  if (page.type === "info") return `${locales.find((item) => item.id === localeId).prefix}/${page.slug}.html`
  const quiz = findQuiz(localeId, page.id)
  if (!quiz) return null
  if (page.type === "quiz") return quizHref(quiz, localeId)
  const result = resultsOf(quiz).find((item) => item.id === page.resultId)
  return result ? resultHref(quiz, result, localeId) : null
}

function assertNoPlayCount(html, file) {
  if (/\d+(?:\.\d+)?\s*만\s*참여/.test(html) || /\d+(?:\.\d+)?\s*万\s*回/.test(html) || /\d+(?:\.\d+)?k\s+(?:plays|jugadas|main)\b/.test(html)) {
    throw new Error(`${file} shows an invented play count`)
  }
}

function assertOg(html, file) {
  const image = html.match(/property="og:image" content="([^"]+)"/)?.[1]
  if (!image?.startsWith(`${site.url}/og/`)) throw new Error(`${file} og image`)
  const local = image.replace(site.url, "public")
  const size = pngSize(local)
  if (size.width !== 1200 || size.height !== 630) throw new Error(`${local} ${size.width}x${size.height}`)
}

const picker = read("index.html")
if (!picker.includes("data-picker")) throw new Error("root should be the language picker")
if (picker.includes('http-equiv="refresh"')) throw new Error("root must not auto-redirect")
if (!picker.includes('data-suggest')) throw new Error("root missing suggestion bar")
if (!picker.includes(`hreflang="x-default" href="${site.url}${homeHref(xDefaultLocale)}"`)) {
  throw new Error("root x-default should be English")
}
for (const locale of locales) {
  if (!picker.includes(`data-locale="${locale.id}"`)) throw new Error(`picker missing ${locale.id}`)
  if (!picker.includes(`href="${homeHref(locale.id)}"`)) throw new Error(`picker missing link ${locale.id}`)
}
const notFound = read("404.html")
if (notFound.includes('http-equiv="refresh"')) throw new Error("root 404 must not redirect")
if (!notFound.includes('name="robots" content="noindex"')) throw new Error("root 404 noindex")

for (const locale of locales) {
  const strings = copyFor(locale.id)
  const list = quizzesByLocale[locale.id]
  const homeFile = homePath(locale)
  const home = read(homeFile)
  if (!hasLang(home, locale)) throw new Error(`${locale.id} home lang`)
  if (!home.includes(`property="og:locale" content="${locale.ogLocale}"`)) throw new Error(`${locale.id} home og locale`)
  if (!home.includes(strings.client.toastLinkOk)) throw new Error(`${locale.id} home missing share copy`)
  if (!strings.homeIntro || !home.includes(strings.homeIntro)) throw new Error(`${locale.id} home missing intro`)
  assertNoPlayCount(home, homeFile)
  if (strings.unverified && list.length > 0 && !home.includes(strings.unverified)) {
    throw new Error(`${locale.id} home missing unverified line`)
  }
  assertSwitch(home, homeFile, locale, { type: "home" })
  assertOg(home, homeFile)
  const used = new Set(list.flatMap((quiz) => quiz.tags))
  if (list.length === 0) {
    if (!home.includes(strings.comingTitle)) throw new Error(`${locale.id} home missing coming soon`)
    if (home.includes("data-tag=")) throw new Error(`${locale.id} empty home shows tag filters`)
  } else {
    for (const tag of tags) {
      const marker = `data-tag="${tag.id}"`
      if (used.has(tag.id) && !home.includes(marker)) throw new Error(`${locale.id} home missing tag ${tag.id}`)
      if (!used.has(tag.id) && home.includes(marker)) throw new Error(`${locale.id} home shows empty tag ${tag.id}`)
      if (used.has(tag.id) && !home.includes(`#${tagLabel(tag.id, locale.id)}`)) {
        throw new Error(`${locale.id} home missing label ${tag.id}`)
      }
    }
  }

  const picks = relatedQuizzes(list)
  const shown = new Map(list.map((quiz) => [quiz.id, 0]))
  for (const quiz of list) {
    if (!home.includes(quiz.title)) throw new Error(`${locale.id} home missing ${quiz.title}`)
    if (!home.includes(quizHref(quiz, locale.id))) throw new Error(`${locale.id} home missing link ${quiz.id}`)
    const playFile = quizHref(quiz, locale.id).slice(1)
    const play = read(playFile)
    if (!hasLang(play, locale)) throw new Error(`${playFile} lang`)
    if (!play.includes(strings.browse)) throw new Error(`${playFile} missing browse`)
    if (!play.includes("🏠")) throw new Error(`${playFile} missing home`)
    if (strings.unverified && !play.includes(strings.unverified)) throw new Error(`${playFile} missing unverified line`)
    const culture = typeof quiz.culture === "string" ? quiz.culture.trim() : ""
    if (culture) {
      if (!play.includes(culture) || !play.includes('class="culture"')) throw new Error(`${playFile} missing culture`)
    } else if (play.includes('class="culture"')) {
      throw new Error(`${playFile} culture block without text`)
    }
    assertNoPlayCount(play, playFile)
    assertOg(play, playFile)
    assertSwitch(play, playFile, locale, { type: "quiz", id: quiz.id })
    if (quiz.kind === "quiz") {
      if (!play.includes("quiz-data")) throw new Error(`${playFile} missing data`)
      if (!play.includes("quiz_start") && !play.includes("/src/quiz.js")) throw new Error(`${playFile} missing quiz script`)
      for (const question of quiz.questions) {
        if (!play.includes(question.q)) throw new Error(`${playFile} missing question`)
      }
      const payload = JSON.parse(play.match(/id="quiz-data">([\s\S]*?)<\/script>/)[1])
      if (payload.prefix !== locale.prefix) throw new Error(`${playFile} prefix`)
      for (let score = 0; score <= quiz.questions.length; score += 1) {
        const fromContent = resultForScore(quiz, score)
        const fromPage = payload.results.find((item) => score >= item.min && score <= item.max)
        if (!fromContent || fromPage?.id !== fromContent.id) throw new Error(`${quiz.id} ${locale.id} score ${score} mismatch`)
      }
    } else if (!play.includes("cup-data") || !play.includes(quiz.fighters[0].name)) {
      throw new Error(`${playFile} missing bracket`)
    }
    const related = picks.get(quiz.id) ?? []
    for (const result of resultsOf(quiz)) {
      const file = resultHref(quiz, result, locale.id).slice(1)
      const html = read(file)
      const needles = [
        result.title,
        result.summary,
        result.comment,
        strings.shareNative,
        strings.shareImage,
        strings.saveImage,
        strings.retry,
        strings.takeTest,
        strings.friendStamp,
        strings.nextTests,
      ]
      for (const needle of needles) {
        if (!html.includes(needle)) throw new Error(`${file} missing ${needle}`)
      }
      if (!hasLang(html, locale)) throw new Error(`${file} lang`)
      if (!html.includes(`property="og:locale" content="${locale.ogLocale}"`)) throw new Error(`${file} og locale`)
      if (!html.includes('name="robots" content="noindex, follow"')) throw new Error(`${file} missing noindex`)
      if (!html.includes('property="og:image"')) throw new Error(`${file} missing og image`)
      if (!html.includes('data-mode="friend"')) throw new Error(`${file} missing friend mode`)
      assertNoPlayCount(html, file)
      if (!html.includes("data-own-actions")) throw new Error(`${file} missing own actions`)
      if (strings.unverified && !html.includes(strings.unverified)) throw new Error(`${file} missing unverified line`)
      const hasKakaoKey = html.includes("data-kakao-key=")
      if (html.includes('data-share="kakao"') && (!hasKakaoKey || locale.id !== "ko")) {
        throw new Error(`${file} shows a Kakao button without a Korean key`)
      }
      const own = html.slice(html.indexOf("data-own-actions"), html.indexOf("data-next-tests"))
      const saveAt = own.indexOf("data-story-save")
      const linkAt = own.indexOf('data-share="native"')
      const retryAt = own.indexOf(strings.retry)
      if (own.includes('data-share="link"')) throw new Error(`${file} copy link button is back`)
      const imageAt = own.indexOf("data-story-share")
      if (!(imageAt > saveAt && imageAt < linkAt)) throw new Error(`${file} share image order`)
      if (!(saveAt >= 0 && linkAt > saveAt && retryAt > linkAt)) throw new Error(`${file} action order`)
      if (own.includes('data-share="kakao"') && own.indexOf('data-share="kakao"') < linkAt) {
        throw new Error(`${file} Kakao is ahead of share`)
      }
      const story = html.match(/data-story-save href="([^"]+)"/)?.[1]
      if (!story?.startsWith("/story/")) throw new Error(`${file} missing story image`)
      if (!html.includes(`download="${quiz.id}-${result.id}.png"`)) throw new Error(`${file} missing download`)
      const storySize = pngSize(`public${story}`)
      if (storySize.width !== 1080 || storySize.height !== 1920) {
        throw new Error(`${story} ${storySize.width}x${storySize.height}`)
      }
      if (related.length === 0) {
        if (!html.includes(strings.nextEmpty)) throw new Error(`${file} missing empty next tests`)
      } else {
        for (const item of related) {
          if (!html.includes(item.title) || !html.includes(`data-related="${item.id}"`)) {
            throw new Error(`${file} missing related ${item.id}`)
          }
        }
      }
      assertOg(html, file)
      assertSwitch(html, file, locale, { type: "result", id: quiz.id, resultId: result.id })
    }
    for (const item of related) shown.set(item.id, (shown.get(item.id) ?? 0) + 1)
  }
  if (list.length > 1) {
    for (const [id, count] of shown) {
      if (count < 1) throw new Error(`${locale.id} ${id} is never recommended`)
    }
    const max = Math.max(...shown.values())
    if (max > 6) throw new Error(`${locale.id} related slots skew to ${max}`)
  }
}

for (const quiz of quizzesByLocale.ko) {
  const quizFile = `quiz/quiz-${quiz.id}.html`
  assertRedirect(read(quizFile), quizFile, quizHref(quiz, "ko"))
  for (const result of resultsOf(quiz)) {
    const file = `result/result-${quiz.id}-${result.id}.html`
    assertRedirect(read(file), file, resultHref(quiz, result, "ko"))
  }
}
for (const slug of ["about", "privacy", "terms"]) {
  assertRedirect(read(`${slug}.html`), `${slug}.html`, `/ko/${slug}.html`)
  const moved = read(`ko/${slug}.html`)
  if (moved.includes('http-equiv="refresh"')) throw new Error(`ko/${slug}.html should be the real page`)
}

const sitemap = read("public/sitemap.xml")
if (!sitemap.includes(`<loc>${site.url}/</loc>`)) throw new Error("sitemap missing picker")
if (sitemap.includes("/result/")) throw new Error("sitemap includes a result url")
for (const locale of locales) {
  const paths = [homeHref(locale.id)]
  for (const quiz of quizzesByLocale[locale.id]) paths.push(quizHref(quiz, locale.id))
  for (const info of copyFor(locale.id).infoPages) paths.push(`${locale.prefix}/${info.slug}.html`)
  for (const path of paths) {
    const loc = `${site.url}${path}`
    if (!sitemap.includes(`<loc>${loc}</loc>`)) throw new Error(`sitemap missing ${loc}`)
  }
}
for (const quiz of quizzesByLocale.ko) {
  const oldQuiz = `<loc>${site.url}/quiz/quiz-${quiz.id}.html</loc>`
  if (sitemap.includes(oldQuiz)) throw new Error(`sitemap still lists ${oldQuiz}`)
}

const ogCount = readdirSync(join(root, "public/og")).filter((name) => name.endsWith(".png")).length
if (ogCount < 40) throw new Error(`expected posters, got ${ogCount}`)
if (!statSync(join(root, "public/fonts/GmarketSansBold.woff")).size) throw new Error("font missing")

// Same rule as the site: compareGallery keeps the original tilt slots, then
// orders every other file by published date and id. A new JSON file is enough.
function assertQuizFolder(dir, label, loaded) {
  const quizNames = readdirSync(dir).filter((name) => name.endsWith(".json")).sort()
  const fromFiles = quizNames.map((name) => {
    const where = `${label}/${name}`
    const quiz = loadQuizFile(join(dir, name), where)
    const id = name.slice(0, -".json".length)
    if (quiz.id !== id) throw new Error(`${where} id must match the filename`)
    return quiz
  })
  const expected = [...fromFiles].sort(compareGallery).map((quiz) => quiz.id)
  const actual = loaded.map((quiz) => quiz.id)
  if (expected.join() !== actual.join()) {
    throw new Error(`${label} quiz order changed: ${actual.join(",")}`)
  }
  const appearances = new Map()
  for (const id of actual) appearances.set(id, (appearances.get(id) ?? 0) + 1)
  for (const name of quizNames) {
    const id = name.slice(0, -".json".length)
    if (appearances.get(id) !== 1) throw new Error(`${label}/${name} must appear exactly once`)
  }
}

assertQuizFolder(join(root, "src/quizzes"), "src/quizzes", quizzes)
for (const locale of locales) {
  if (!locale.dir) continue
  const dir = join(root, "src/quizzes", locale.dir)
  if (!existsSync(dir)) {
    if (quizzesByLocale[locale.id].length) throw new Error(`${locale.id} quiz folder missing`)
    continue
  }
  assertQuizFolder(dir, `src/quizzes/${locale.dir}`, quizzesByLocale[locale.id])
}

const sampleWhere = "scripts/fixtures/five-question.json"
const sample = loadQuizFile(join(root, sampleWhere), sampleWhere)
assertQuiz(sample, sampleWhere)
if (sample.questions.length !== 5) throw new Error(`${sampleWhere} should have 5 questions`)
if (sample.results.length < 3 || sample.results.length > 6) throw new Error(`${sampleWhere} result count`)
if (quizzes.some((quiz) => quiz.id === sample.id)) throw new Error(`${sampleWhere} must not be published`)
const sampleScores = ["low", "low", "mid", "high", "high", "top"]
for (let score = 0; score <= 5; score += 1) {
  const result = resultForScore(sample, score)
  if (result?.id !== sampleScores[score]) throw new Error(`${sampleWhere} score ${score} -> ${result?.id}`)
}

const six = structuredClone(sample)
six.results = [0, 1, 2, 3, 4, 5].map((score) => ({
  id: `bucket${score}`,
  score,
  title: `결과 ${score}`,
  meter: String(score),
  summary: "점수마다 하나",
  comment: "여섯 결과",
}))
assertQuiz(six, "scripts/fixtures/six-results.json")

const three = structuredClone(sample)
three.questions = sample.questions.slice(0, 3)
three.results = [
  { id: "none", score: 0, title: "영", meter: "0", summary: "없음", comment: "영점" },
  { id: "some", min: 1, max: 2, title: "중간", meter: "1-2", summary: "사이", comment: "범위" },
  { id: "all", score: 3, title: "셋", meter: "3", summary: "전부", comment: "끝" },
]
assertQuiz(three, "scripts/fixtures/three-results.json")

const seven = structuredClone(sample)
seven.id = "seven-question"
seven.questions = [
  ...sample.questions,
  { q: "여섯째 질문.", a: "천천히 간다.", b: "바로 간다." },
  { q: "일곱째 질문.", a: "천천히 간다.", b: "바로 간다." },
]
seven.results = [
  { id: "low", min: 0, max: 2, title: "아래", meter: "아래", summary: "낮은 쪽", comment: "아래" },
  { id: "mid", min: 3, max: 4, title: "중간", meter: "중간", summary: "가운데", comment: "중간" },
  { id: "high", min: 5, max: 6, title: "위", meter: "위", summary: "높은 쪽", comment: "위" },
  { id: "top", score: 7, title: "끝", meter: "끝", summary: "전부", comment: "끝" },
]
assertQuiz(seven, "scripts/fixtures/seven-questions.json")

function expectThrow(run, needle) {
  try {
    run()
  } catch (error) {
    if (!String(error.message).includes(needle)) {
      throw new Error(`expected "${needle}" in: ${error.message}`)
    }
    return
  }
  throw new Error(`expected an error naming ${needle}`)
}

const scratch = mkdtempSync(join(tmpdir(), "taro-quiz-"))
try {
  writeFileSync(join(scratch, "broken.json"), "{")
  expectThrow(() => loadQuizDirectory(scratch, "src/quizzes"), "src/quizzes/broken.json")
  rmSync(join(scratch, "broken.json"))

  writeFileSync(join(scratch, "mismatch.json"), JSON.stringify({ ...sample, id: "other-id" }))
  expectThrow(() => loadQuizDirectory(scratch, "src/quizzes"), "src/quizzes/mismatch.json")
  rmSync(join(scratch, "mismatch.json"))

  writeFileSync(join(scratch, "oops.js"), "export default {}\n")
  expectThrow(() => loadQuizDirectory(scratch, "src/quizzes"), "src/quizzes/oops.js")
  rmSync(join(scratch, "oops.js"))

  const gap = structuredClone(sample)
  gap.id = "gap"
  gap.results = sample.results.filter((result) => result.id !== "top")
  writeFileSync(join(scratch, "gap.json"), JSON.stringify(gap))
  const [loaded] = loadQuizDirectory(scratch, "src/quizzes")
  expectThrow(() => assertQuiz(loaded, quizSource(loaded)), "src/quizzes/gap.json")

  const eight = structuredClone(seven)
  eight.questions = [...seven.questions, { q: "여덟째 질문.", a: "천천히 간다.", b: "바로 간다." }]
  expectThrow(() => assertQuiz(eight, "scripts/fixtures/eight-questions.json"), "3 to 7")
} finally {
  rmSync(scratch, { recursive: true, force: true })
}

const banned = "\uB1CC\uC808"
function scanTree(dir) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".git") continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) {
      scanTree(full)
      continue
    }
    const ext = name.includes(".") ? name.slice(name.lastIndexOf(".")) : ""
    if (![".html", ".css", ".js", ".mjs", ".json", ".md", ".svg", ".xml", ".txt", ".webmanifest", ".yml"].includes(ext)) {
      continue
    }
    if (readFileSync(full, "utf8").includes(banned)) throw new Error(`${full.slice(root.length + 1)} contains ${banned}`)
  }
}
scanTree(root)

const readme = read("README.md")
const examples = [...readme.matchAll(/```json\n([\s\S]*?)```/g)].map((match) => JSON.parse(match[1]))
if (examples.length !== 2) throw new Error(`README examples: ${examples.length}`)
for (const example of examples) {
  assertQuiz(example, `README.md (${example.id ?? "?"})`)
  if (quizzes.some((quiz) => quiz.id === example.id)) throw new Error(`README example ${example.id} must not be published`)
}
const readmeQuiz = examples.find((example) => example.kind === "quiz")
const readmeCup = examples.find((example) => example.kind === "worldcup")
if (readmeQuiz?.questions.length !== 5) throw new Error("README quiz example should have 5 questions")
if (readmeCup?.fighters.length !== 8) throw new Error("README worldcup example should have 8 fighters")

const counts = locales.map((locale) => `${locale.id} ${quizzesByLocale[locale.id].length}`).join(", ")
console.log(`ok ${counts}, ${ogCount} posters, sample ${sample.questions.length} questions`)
