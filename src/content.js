import { readdirSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { copyFor } from "./i18n.js"

export const site = {
  name: "타로",
  domain: "taro.mymallow.cloud",
  url: "https://taro.mymallow.cloud",
  tagline: "심심하면 뇌 끄는 테스트장",
}

// Korean quiz JSON stays in src/quizzes/*.json (dir: null). Other languages are
// src/quizzes/<dir>/*.json. Every locale has a URL prefix. Korean used to live
// at the root; those paths are static redirects to /ko/. x-default is English.
export const locales = [
  {
    id: "ko",
    htmlLang: "ko",
    ogLocale: "ko_KR",
    prefix: "/ko",
    label: "한국어",
    dir: null,
  },
  {
    id: "en",
    htmlLang: "en",
    ogLocale: "en_US",
    prefix: "/en",
    label: "English",
    dir: "en",
  },
  {
    id: "es",
    htmlLang: "es",
    ogLocale: "es_ES",
    prefix: "/es",
    label: "Español",
    dir: "es",
  },
  {
    id: "id",
    htmlLang: "id",
    ogLocale: "id_ID",
    prefix: "/id",
    label: "Bahasa Indonesia",
    dir: "id",
  },
  {
    id: "ja",
    htmlLang: "ja",
    ogLocale: "ja_JP",
    prefix: "/ja",
    label: "日本語",
    dir: "ja",
  },
]

// Content source of truth (kind, result ids, score ranges). Not the public x-default.
export const defaultLocale = "ko"
export const xDefaultLocale = "en"

export function localeById(id) {
  return locales.find((locale) => locale.id === id) ?? locales[0]
}

export const tags = [
  { id: "power", label: "병맛전투력" },
  { id: "trend", label: "트렌드" },
  { id: "bored", label: "심심풀이" },
  { id: "people", label: "인간관계" },
  { id: "food", label: "음식" },
  { id: "work", label: "직장" },
]

const quizDir = join(dirname(fileURLToPath(import.meta.url)), "quizzes")
const sources = new WeakMap()

// Original gallery order. New files sort after these so card tilt stays put.
const galleryOrder = ["power", "reply", "lunch", "quit", "group", "weekend", "trend", "snack-cup"]

const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

function fail(where, message) {
  throw new Error(`${where}: ${message}`)
}

export function compareGallery(a, b) {
  const rank = (quiz) => {
    const index = galleryOrder.indexOf(quiz.id)
    return index === -1 ? galleryOrder.length : index
  }
  const byRank = rank(a) - rank(b)
  if (byRank !== 0) return byRank
  return String(a.published ?? "").localeCompare(String(b.published ?? "")) || String(a.id ?? "").localeCompare(String(b.id ?? ""))
}

export function quizSource(quiz) {
  return sources.get(quiz) ?? quiz.id
}

export function loadQuizFile(file, where = file) {
  let raw
  try {
    raw = readFileSync(file, "utf8")
  } catch (error) {
    fail(where, error.message)
  }
  let data
  try {
    data = JSON.parse(raw)
  } catch (error) {
    fail(where, error.message)
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) fail(where, "expected a JSON object")
  sources.set(data, where)
  return data
}

export function loadQuizDirectory(dir, label) {
  let names
  try {
    names = readdirSync(dir)
  } catch (error) {
    fail(label, error.message)
  }
  const jsonNames = []
  for (const name of names) {
    if (name.endsWith(".json")) {
      jsonNames.push(name)
      continue
    }
    if (/\.(js|mjs|cjs|jsonc)$/i.test(name)) {
      fail(`${label}/${name}`, "quiz files must be .json so the build can load them")
    }
  }
  const loaded = jsonNames.sort().map((name) => {
    const where = `${label}/${name}`
    const quiz = loadQuizFile(join(dir, name), where)
    const stem = name.slice(0, -".json".length)
    if (quiz.id !== stem) fail(where, `id "${quiz.id ?? ""}" must match the filename`)
    return quiz
  })
  loaded.sort(compareGallery)
  return loaded
}

function loadLocaleQuizzes(locale) {
  const dir = locale.dir ? join(quizDir, locale.dir) : quizDir
  const label = locale.dir ? `src/quizzes/${locale.dir}` : "src/quizzes"
  if (locale.dir) {
    try {
      readdirSync(dir)
    } catch (error) {
      if (error?.code === "ENOENT") return []
      fail(label, error.message)
    }
  }
  const loaded = loadQuizDirectory(dir, label)
  for (const quiz of loaded) quiz.locale = locale.id
  return loaded
}

export const quizzesByLocale = Object.fromEntries(locales.map((locale) => [locale.id, loadLocaleQuizzes(locale)]))

export const quizzes = quizzesByLocale[defaultLocale]

export function findQuiz(localeId, id) {
  return quizzesByLocale[localeId]?.find((quiz) => quiz.id === id) ?? null
}

export function resultsOf(quiz) {
  return quiz.kind === "worldcup" ? quiz.fighters : quiz.results
}

export function homeHref(localeId = defaultLocale) {
  const prefix = localeById(localeId).prefix
  return prefix ? `${prefix}/` : "/"
}

export function quizHref(quiz, localeId = quiz?.locale || defaultLocale) {
  return `${localeById(localeId).prefix}/quiz/quiz-${quiz.id}.html`
}

export function resultHref(quiz, result, localeId = quiz?.locale || defaultLocale) {
  return `${localeById(localeId).prefix}/result/result-${quiz.id}-${result.id}.html`
}

export function pageHref(localeId, page) {
  if (!page) return null
  if (page.type === "home" || page.type === "miss") return homeHref(localeId)
  if (page.type === "info") return `${localeById(localeId).prefix}/${page.slug}.html`
  const quiz = findQuiz(localeId, page.id)
  if (!quiz) return null
  if (page.type === "quiz") return quizHref(quiz, localeId)
  const result = resultsOf(quiz).find((item) => item.id === page.resultId)
  if (!result) return null
  return resultHref(quiz, result, localeId)
}

export function xDefaultPath(page) {
  return pageHref(xDefaultLocale, page) ?? homeHref(xDefaultLocale)
}

export function kindLabel(quiz, localeId = quiz?.locale || defaultLocale) {
  const strings = copyFor(localeId)
  if (quiz.kind === "worldcup") return strings.kindCup
  return strings.kindQuiz(quiz.questions.length)
}

export function tagLabel(id, localeId = defaultLocale) {
  return copyFor(localeId).tags?.[id] ?? tags.find((tag) => tag.id === id)?.label ?? id
}

export function formatHot(n, localeId = defaultLocale) {
  if (localeId === "ko") {
    if (n >= 10000) {
      const man = Math.round((n / 10000) * 10) / 10
      return `${man.toFixed(1).replace(/\.0$/, "")}만`
    }
    return new Intl.NumberFormat("ko-KR").format(n)
  }
  if (localeId === "ja") {
    if (n >= 10000) {
      const man = Math.round((n / 10000) * 10) / 10
      return `${man.toFixed(1).replace(/\.0$/, "")}万`
    }
    return new Intl.NumberFormat("ja-JP").format(n)
  }
  if (n >= 1000) {
    const thousands = Math.round((n / 1000) * 10) / 10
    return `${thousands.toFixed(1).replace(/\.0$/, "")}k`
  }
  const locale = localeById(localeId)
  return new Intl.NumberFormat(locale.htmlLang).format(n)
}

function sharesGroup(a, b) {
  if (a.series && b.series && a.series === b.series) return true
  return a.tags.some((tag) => b.tags.includes(tag))
}

// Same tag (or the same `series` string, when a quiz has one) comes first.
// Within that tier, the least-shown quizzes rotate in so one hot cluster
// cannot take every slot. A quiz that falls two appearances behind is pulled
// in even across tags, then a repair pass covers anything still at zero.
export function relatedQuizzes(list, count = 3) {
  const picks = new Map()
  const shown = new Map(list.map((quiz) => [quiz.id, 0]))
  const indexOf = new Map(list.map((quiz, index) => [quiz.id, index]))

  list.forEach((host, hostIndex) => {
    const ranked = list
      .filter((other) => other.id !== host.id)
      .sort((a, b) => {
        const gap = shown.get(a.id) - shown.get(b.id)
        if (gap <= -2) return -1
        if (gap >= 2) return 1
        const aSame = sharesGroup(host, a) ? 0 : 1
        const bSame = sharesGroup(host, b) ? 0 : 1
        if (aSame !== bSame) return aSame - bSame
        if (gap !== 0) return gap
        const span = list.length
        const aTurn = (indexOf.get(a.id) - hostIndex + span) % span
        const bTurn = (indexOf.get(b.id) - hostIndex + span) % span
        return aTurn - bTurn
      })
    const chosen = ranked.slice(0, Math.min(count, ranked.length))
    picks.set(host.id, chosen)
    for (const item of chosen) shown.set(item.id, shown.get(item.id) + 1)
  })

  for (const quiz of list) {
    if ((shown.get(quiz.id) ?? 0) > 0) continue
    let best = null
    for (const host of list) {
      if (host.id === quiz.id) continue
      const chosen = picks.get(host.id) ?? []
      if (chosen.some((item) => item.id === quiz.id)) continue
      let worst = -1
      let worstCount = -1
      chosen.forEach((item, index) => {
        const times = shown.get(item.id) ?? 0
        if (times > worstCount) {
          worstCount = times
          worst = index
        }
      })
      if (worst < 0 || worstCount < 2) continue
      const score = (sharesGroup(host, quiz) ? 10 : 0) + worstCount
      if (!best || score > best.score) best = { hostId: host.id, worst, score }
    }
    if (!best) continue
    const chosen = picks.get(best.hostId)
    const removed = chosen[best.worst]
    chosen[best.worst] = quiz
    shown.set(removed.id, shown.get(removed.id) - 1)
    shown.set(quiz.id, (shown.get(quiz.id) ?? 0) + 1)
  }

  return picks
}

export function resultBounds(result) {
  const hasScore = Object.hasOwn(result, "score")
  const hasMin = Object.hasOwn(result, "min")
  const hasMax = Object.hasOwn(result, "max")
  if (hasScore && (hasMin || hasMax)) {
    throw new Error("use score or min/max, not both")
  }
  if (hasScore) {
    if (!Number.isInteger(result.score)) throw new Error("score must be an integer")
    return { min: result.score, max: result.score }
  }
  if (!hasMin || !hasMax) throw new Error("result needs score, or min and max")
  if (!Number.isInteger(result.min) || !Number.isInteger(result.max)) {
    throw new Error("min and max must be integers")
  }
  if (result.min > result.max) throw new Error("min cannot be greater than max")
  return { min: result.min, max: result.max }
}

export function resultForScore(quiz, score) {
  return quiz.results.find((result) => {
    const { min, max } = resultBounds(result)
    return score >= min && score <= max
  })
}

function assertDate(where, value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    fail(where, "published must be YYYY-MM-DD")
  }
  const [year, month, day] = value.split("-").map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    fail(where, `published is not a real date (${value})`)
  }
}

function assertResultFields(where, result) {
  if (!result || typeof result !== "object" || Array.isArray(result)) fail(where, "result must be an object")
  if (!idPattern.test(result.id ?? "")) fail(where, `bad result id ${result.id}`)
  for (const key of ["title", "meter", "summary", "comment"]) {
    if (!String(result[key] ?? "").trim()) fail(where, `missing ${key}`)
  }
}

export function assertQuiz(quiz, where = quizSource(quiz)) {
  if (!quiz || typeof quiz !== "object" || Array.isArray(quiz)) fail(where, "expected an object")
  if (!idPattern.test(quiz.id ?? "")) fail(where, `bad quiz id ${quiz.id}`)
  for (const key of ["title", "emoji", "blurb", "published"]) {
    if (!String(quiz[key] ?? "").trim()) fail(where, `missing ${key}`)
  }
  assertDate(where, quiz.published)
  if (!Number.isInteger(quiz.hot) || quiz.hot < 0) fail(where, "hot must be a non-negative integer")
  if (!Array.isArray(quiz.tags) || quiz.tags.length === 0) fail(where, "needs tags")
  for (const tag of quiz.tags) {
    if (!tags.some((item) => item.id === tag)) fail(where, `unknown tag ${tag}`)
  }
  if (quiz.kind === "quiz") {
    if (!Array.isArray(quiz.questions)) fail(where, "questions must be an array")
    // New quizzes are 4 to 7. Quizzes already on the site with 3 questions still load.
    if (quiz.questions.length < 3 || quiz.questions.length > 7) {
      fail(where, `needs 3 to 7 questions, got ${quiz.questions.length}`)
    }
    for (const question of quiz.questions) {
      if (!question || typeof question !== "object") fail(where, "incomplete question")
      for (const key of ["q", "a", "b"]) {
        if (!String(question[key] ?? "").trim()) fail(where, "incomplete question")
      }
    }
    if (!Array.isArray(quiz.results)) fail(where, "results must be an array")
    if (quiz.results.length < 3 || quiz.results.length > 6) {
      fail(where, `needs 3 to 6 results, got ${quiz.results.length}`)
    }
    const claimed = new Map()
    const seen = new Set()
    for (const result of quiz.results) {
      assertResultFields(`${where} (${result?.id ?? "?"})`, result)
      if (seen.has(result.id)) fail(where, `duplicate result ${result.id}`)
      seen.add(result.id)
      let bounds
      try {
        bounds = resultBounds(result)
      } catch (error) {
        fail(`${where} (${result.id})`, error.message)
      }
      for (let score = bounds.min; score <= bounds.max; score += 1) {
        if (score < 0 || score > quiz.questions.length) {
          fail(where, `${result.id} score ${score} is outside 0..${quiz.questions.length}`)
        }
        if (claimed.has(score)) {
          fail(where, `score ${score} is claimed by ${claimed.get(score)} and ${result.id}`)
        }
        claimed.set(score, result.id)
      }
    }
    for (let score = 0; score <= quiz.questions.length; score += 1) {
      if (!claimed.has(score)) fail(where, `score ${score} has no result`)
    }
  } else if (quiz.kind === "worldcup") {
    if (!Array.isArray(quiz.fighters)) fail(where, "fighters must be an array")
    if (quiz.fighters.length !== 8) fail(where, `needs 8 fighters, got ${quiz.fighters.length}`)
    const seen = new Set()
    for (const fighter of quiz.fighters) {
      assertResultFields(`${where} (${fighter?.id ?? "?"})`, fighter)
      if (seen.has(fighter.id)) fail(where, `duplicate result ${fighter.id}`)
      seen.add(fighter.id)
      for (const key of ["emoji", "name", "tease"]) {
        if (!String(fighter[key] ?? "").trim()) fail(`${where} (${fighter.id})`, `missing ${key}`)
      }
    }
  } else {
    fail(where, `unknown kind ${quiz.kind}`)
  }
}

function resultMap(quiz) {
  if (quiz.kind === "worldcup") return quiz.fighters.map((fighter) => fighter.id).join(",")
  return quiz.results
    .map((result) => {
      const { min, max } = resultBounds(result)
      return `${result.id}:${min}-${max}`
    })
    .join(",")
}

function assertQuizFolders() {
  let entries
  try {
    entries = readdirSync(quizDir, { withFileTypes: true })
  } catch (error) {
    fail("src/quizzes", error.message)
  }
  const known = new Set(locales.map((locale) => locale.dir).filter(Boolean))
  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    if (known.has(entry.name)) continue
    const names = readdirSync(join(quizDir, entry.name)).filter((name) => name.endsWith(".json"))
    if (names.length) fail(`src/quizzes/${entry.name}`, "folder is not a registered locale in src/content.js")
  }
}

function assertTranslations() {
  const base = quizzesByLocale[defaultLocale]
  for (const locale of locales) {
    if (locale.id === defaultLocale) continue
    copyFor(locale.id)
    for (const quiz of quizzesByLocale[locale.id]) {
      const original = base.find((item) => item.id === quiz.id)
      if (!original) continue
      const where = quizSource(quiz)
      if (original.kind !== quiz.kind) fail(where, `kind must match ${quizSource(original)}`)
      if (resultMap(original) !== resultMap(quiz)) {
        fail(where, `result ids and score ranges must match ${quizSource(original)}`)
      }
    }
  }
}

export function assertContent() {
  assertQuizFolders()
  if (quizzes.length < 4) throw new Error("src/quizzes: need a gallery, not a single test")
  for (const locale of locales) {
    copyFor(locale.id)
    const ids = new Set()
    for (const quiz of quizzesByLocale[locale.id]) {
      const where = quizSource(quiz)
      assertQuiz(quiz, where)
      if (ids.has(quiz.id)) fail(where, `duplicate quiz ${quiz.id}`)
      ids.add(quiz.id)
    }
  }
  assertTranslations()
}

assertContent()
