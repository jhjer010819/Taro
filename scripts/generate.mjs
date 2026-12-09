import { createHash } from "node:crypto"
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { Resvg } from "@resvg/resvg-js"
import {
  assertContent,
  defaultLocale,
  findQuiz,
  homeHref,
  kindLabel,
  localeById,
  locales,
  quizHref,
  quizzesByLocale,
  relatedQuizzes,
  resultBounds,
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
const fontFile = join(root, "scripts/fonts/GmarketSansBold.otf")
// Gmarket Sans has Hangul, kana, and basic Latin. It has no Han and no á/ñ.
// These two files fill only the missing glyphs. They stay off posters that
// Gmarket can draw alone, so those PNGs do not get a new hash.
const latinFallbackFile = join(root, "scripts/fonts/NotoSans-Bold-latin.ttf")
const cjkFallbackFile = join(root, "scripts/fonts/DroidSansFallback-subset.ttf")
const tilts = [-0.8, 0.7, -0.4, 1, -1.1, 0.5, -0.6, 0.9]

assertContent()

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

function xml(value) {
  // Gmarket Sans has no ASCII space glyph. Word gaps are em offsets, not a missing glyph.
  return String(value)
    .split(" ")
    .map((part, index) => {
      const dx = index === 0 ? "" : ` dx="${GAP_EM}em"`
      return `<tspan${dx}>${esc(part)}</tspan>`
    })
    .join("")
}

// Word gaps are dx offsets (see xml), and resvg leaves dx out when it lines text up
// on text-anchor. A centred line with gaps was drawn half its gaps to the right, and an
// end-anchored one ran past its x by all of them. Move x back by the same amount.
const GAP_EM = 0.28
function anchorX(line, x, size, anchor = "middle") {
  const gaps = String(line).split(" ").length - 1
  const shift = gaps * GAP_EM * size * (anchor === "end" ? 1 : 0.5)
  return Math.round((x - shift) * 10) / 10
}

function chars(value) {
  return [...String(value)]
}

function isMostlyLatin(text) {
  // Count kana and Han with Hangul: a Japanese title like K-POPグループ… has more
  // Latin letters than Hangul and was being laid out as English, off the poster.
  let latin = 0
  let cjk = 0
  for (const ch of String(text)) {
    if (/[A-Za-z]/.test(ch)) latin += 1
    else if (/[\uac00-\ud7af\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/.test(ch)) cjk += 1
  }
  return latin > cjk
}

function lineMax(text, cjkMax) {
  // Without spaces every character can end a line, so lines can run longer: the CJK
  // limits here were set for Korean, where a line can only break between words.
  if (!isMostlyLatin(text) && !String(text).includes(" ")) return Math.round(cjkMax * 1.35)
  if (!isMostlyLatin(text)) return cjkMax
  return Math.max(cjkMax, 34)
}

function wrapTitle(title, max = 10) {
  const limit = isMostlyLatin(title) ? Math.max(max, 22) : max
  if (chars(title).length <= limit + 1) return [title]
  if (!title.includes(" ")) {
    const all = chars(title)
    const mid = Math.ceil(all.length / 2)
    return [all.slice(0, mid).join(""), all.slice(mid).join("")]
  }
  const lines = []
  let current = ""
  for (const word of title.split(" ")) {
    const next = current ? `${current} ${word}` : word
    if (chars(next).length > limit && current) {
      lines.push(current)
      current = word
    } else {
      current = next
    }
  }
  if (current) lines.push(current)
  return lines.slice(0, 3)
}

// Characters a Japanese line must not start with (kinsoku): they stay on the line before.
const NO_LINE_START = new Set([..."、。，．・：；！？）」』】〕〉》ー～…ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ!?),.:;"])

// Break a word that has no spaces (a Japanese sentence) into pieces of at most max
// characters, preferring to break just after 、 or 。 near the end of a piece.
function breakSpaceless(word, max) {
  const all = chars(word)
  const pieces = []
  let start = 0
  while (all.length - start > max) {
    let end = start + max
    for (let at = end; at > start + max - 6; at -= 1) {
      if ("、。！？".includes(all[at - 1])) {
        end = at
        break
      }
    }
    while (end < all.length && NO_LINE_START.has(all[end])) end += 1
    pieces.push(all.slice(start, end).join(""))
    start = end
  }
  if (start < all.length) pieces.push(all.slice(start).join(""))
  return pieces
}

function wrapByWidth(text, max) {
  const lines = []
  let current = ""
  // Text is wrapped at spaces. Japanese has none, so a long run without spaces is
  // broken by character first; before, a whole Japanese sentence stayed one line and
  // ran off both sides of the poster.
  const words = String(text)
    .split(" ")
    .flatMap((word) => (chars(word).length > max ? breakSpaceless(word, max) : [word]))
  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (chars(next).length > max && current) {
      lines.push(current)
      current = word
    } else {
      current = next
    }
  }
  if (current) lines.push(current)
  return lines
}

function quizPosterLayout(lines) {
  if (lines.length >= 3) return { size: 50, firstY: 208, blurbY: 420 }
  if (lines.length > 1) return { size: 58, firstY: 250, blurbY: 400 }
  return { size: 72, firstY: 280, blurbY: 360 }
}

function resultPosterLayout(lines) {
  if (lines.length >= 3) return { size: 46, firstY: 200 }
  if (lines.length > 1) return { size: 58, firstY: 236 }
  return { size: 76, firstY: 286 }
}

// The quiz poster shows two blurb lines. A third line used to be dropped silently,
// which cut sentences mid-word on the shared image, so stop the build instead.
function posterBlurb(quiz, locale) {
  const lines = wrapByWidth(quiz.blurb, lineMax(quiz.blurb, 24))
  if (lines.length > 2) {
    throw new Error(`${locale.id}/${quiz.id}: blurb needs ${lines.length} lines on the poster, max 2. Shorten it.`)
  }
  return lines
}

function fitCorner(text) {
  const max = isMostlyLatin(text) ? 22 : 32
  const all = chars(text)
  if (all.length <= max) return text
  // Cut titles end in an ellipsis so the corner never reads as a finished phrase.
  if (!String(text).includes(" ")) return `${all.slice(0, max - 1).join("")}…`
  let current = ""
  for (const word of String(text).split(" ")) {
    const next = current ? `${current} ${word}` : word
    if ([...next].length > max - 1) break
    current = next
  }
  return `${current || all.slice(0, max - 1).join("")}…`
}

function cornerFontSize(text) {
  const count = chars(text).length
  if (!isMostlyLatin(text) && count <= 24) return 28
  if (count <= 18) return 28
  if (count <= 26) return 22
  return 18
}

// Poster file names are hashed from their text, so a layout fix alone kept the old
// names and browsers and share caches kept the broken images. Bump this when the
// poster layout changes so every image gets a new address.
const POSTER_LAYOUT = "2026-12-09"

function hash(value) {
  return createHash("sha1").update(POSTER_LAYOUT + value).digest("hex").slice(0, 8)
}

function emptyDir(dir) {
  mkdirSync(dir, { recursive: true })
  for (const name of readdirSync(dir)) rmSync(join(dir, name), { recursive: true, force: true })
}

function write(file, contents) {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, contents)
}

function out(href) {
  return join(root, href.replace(/^\//, ""))
}

function loadFormat4(fontPath) {
  const data = readFileSync(fontPath)
  const u16 = (offset) => data.readUInt16BE(offset)
  const i16 = (offset) => data.readInt16BE(offset)
  const u32 = (offset) => data.readUInt32BE(offset)
  const numTables = u16(4)
  let cmapOffset = 0
  for (let index = 0; index < numTables; index += 1) {
    const entry = 12 + index * 16
    if (data.toString("ascii", entry, entry + 4) === "cmap") cmapOffset = u32(entry + 8)
  }
  const subtables = u16(cmapOffset + 2)
  let format4 = 0
  for (let index = 0; index < subtables; index += 1) {
    const entry = cmapOffset + 4 + index * 8
    if (u16(entry) === 3 && u16(entry + 2) === 1) format4 = cmapOffset + u32(entry + 4)
  }
  const segCount = u16(format4 + 6) / 2
  const endBase = format4 + 14
  const startBase = endBase + segCount * 2 + 2
  const deltaBase = startBase + segCount * 2
  const offsetBase = deltaBase + segCount * 2
  const covered = new Set()
  for (let index = 0; index < segCount; index += 1) {
    const end = u16(endBase + index * 2)
    const start = u16(startBase + index * 2)
    const delta = i16(deltaBase + index * 2)
    const rangeOffset = u16(offsetBase + index * 2)
    for (let code = start; code <= end && code !== 0xffff; code += 1) {
      let glyph = 0
      if (rangeOffset === 0) glyph = (code + delta) & 0xffff
      else {
        const glyphOffset = offsetBase + index * 2 + rangeOffset + (code - start) * 2
        glyph = u16(glyphOffset)
        if (glyph !== 0) glyph = (glyph + delta) & 0xffff
      }
      if (glyph !== 0) covered.add(code)
    }
  }
  return covered
}

const gmarketCoverage = loadFormat4(fontFile)
const posterCoverage = new Set([
  ...gmarketCoverage,
  ...loadFormat4(latinFallbackFile),
  ...loadFormat4(cjkFallbackFile),
])

// A glyph no font has turns into a box on the shared image. Stop the build instead,
// and name the characters so the fallback subset can be regenerated
// (scripts/fonts/FALLBACK.txt has the command).
function assertDrawable(svg, file) {
  const text = svg.replace(/<[^>]*>/g, "").replaceAll("&amp;", "&").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", '"')
  const missing = new Set()
  for (const ch of text) {
    if (/\s/.test(ch)) continue
    if (!posterCoverage.has(ch.codePointAt(0))) missing.add(ch)
  }
  if (missing.size > 0) {
    throw new Error(`${file}: no font draws ${[...missing].join("")} (regenerate scripts/fonts/DroidSansFallback-subset.ttf)`)
  }
}

function needsFallback(svg) {
  for (const ch of svg) {
    const code = ch.codePointAt(0)
    if (!gmarketCoverage.has(code)) return true
  }
  return false
}

function renderPng(svg, file, width = 1200) {
  assertDrawable(svg, file)
  const fontFiles = [fontFile]
  if (needsFallback(svg)) fontFiles.push(latinFallbackFile, cjkFallbackFile)
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    font: {
      fontFiles,
      loadSystemFonts: false,
      defaultFontFamily: "Gmarket Sans",
    },
  })
  const png = resvg.render().asPng()
  write(file, png)
  if (png.length < 5000) throw new Error(`poster too small: ${file}`)
}

// Rendered width of a line. Latin letters use their real advance widths from
// Gmarket Sans Bold (Noto Sans Bold where Gmarket has no glyph), taken from the font
// files into scripts/fonts/latin-advance.json. Hangul, kana, Han and full-width marks
// are about one em wide in every font the posters use.
const latinAdvance = JSON.parse(readFileSync(join(root, "scripts/fonts/latin-advance.json"), "utf8"))
function lineWidth(line, size) {
  let em = 0
  for (const ch of String(line)) {
    if (latinAdvance[ch] !== undefined) em += latinAdvance[ch]
    else if (/[\u1100-\u11ff\u3000-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(ch)) em += 1
    else em += 0.7
  }
  return em * size
}

// Every poster line is centred on x, so it fits while it is narrower than the poster's
// frame. A line that does not fit would be cut off on both sides: stop the build.
function assertFits(line, size, x) {
  const room = 2 * x - 160
  const width = lineWidth(line, size)
  if (width > room) {
    throw new Error(`Poster line is ${Math.round(width)}px wide, room is ${room}px: ${line}`)
  }
}

// Largest size, from size down to min in steps of 4, at which every line fits.
function fitSize(lines, size, x, min = 40) {
  const room = 2 * x - 160
  let fitted = size
  while (fitted > min && lines.some((line) => lineWidth(line, fitted) > room)) fitted -= 4
  return fitted
}

function textLine(line, y, size, x = 600) {
  assertFits(line, size, x)
  return `<text x="${anchorX(line, x, size)}" y="${y}" text-anchor="middle" font-family="Gmarket Sans" font-size="${size}" font-weight="700" fill="#141414">${xml(line)}</text>`
}

// The stamp box is sized for about seven Latin letters (RESULTADO is nine).
function kickerSize(kicker) {
  return chars(kicker).length > 7 ? 21 : 28
}

function poster({ kicker, corner, lines, size: layoutSize, firstY, meter, blurbLines, blurbY }) {
  const size = fitSize(lines, layoutSize, 600)
  const headlines = lines
    .map((line, index) => textLine(line, firstY + index * (size + 8), size))
    .join("")
  const blurbs = (blurbLines ?? [])
    .map((line, index) => {
      assertFits(line, 30, 600)
      return `<text x="${anchorX(line, 600, 30)}" y="${blurbY + index * 40}" text-anchor="middle" font-family="Gmarket Sans" font-size="30" font-weight="700" fill="#141414">${xml(line)}</text>`
    })
    .join("")
  const meterMarkup = meter
    ? (() => {
        const width = Math.min(920, Math.max(320, chars(meter).length * 38 + 96))
        const x = (1200 - width) / 2
        const y = firstY + (lines.length - 1) * (size + 8) + 34
        return `<rect x="${x}" y="${y}" width="${width}" height="74" fill="#ffe600" stroke="#141414" stroke-width="8"/>
        <text x="${anchorX(meter, 600, 34)}" y="${y + 49}" text-anchor="middle" font-family="Gmarket Sans" font-size="34" font-weight="700" fill="#141414">${xml(meter)}</text>`
      })()
    : ""
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#ffe600"/>
  <rect x="28" y="28" width="1144" height="574" fill="#fffdf8" stroke="#141414" stroke-width="14"/>
  <rect x="70" y="72" width="196" height="58" fill="#ff007f" stroke="#141414" stroke-width="6" transform="rotate(-3 168 101)"/>
  <text x="${anchorX(kicker, 168, kickerSize(kicker))}" y="110" text-anchor="middle" font-family="Gmarket Sans" font-size="${kickerSize(kicker)}" font-weight="700" fill="#141414">${xml(kicker)}</text>
  <text x="${anchorX(corner, 1090, cornerFontSize(corner), "end")}" y="112" text-anchor="end" font-family="Gmarket Sans" font-size="${cornerFontSize(corner)}" font-weight="700" fill="#141414">${xml(corner)}</text>
  ${headlines}
  ${meterMarkup}
  ${blurbs}
  <rect x="28" y="524" width="1144" height="78" fill="#141414"/>
  <text x="600" y="574" text-anchor="middle" font-family="Gmarket Sans" font-size="32" font-weight="700" fill="#ffe600">${xml(site.domain)}</text>
</svg>`
}

function clipLines(lines, max) {
  if (lines.length <= max) return lines
  const sliced = lines.slice(0, max)
  const last = [...sliced[max - 1]]
  if (last.length > 1) last.pop()
  sliced[max - 1] = `${last.join("")}…`
  return sliced
}

// The title shrinks until its longest line fits the story frame. Guessing from the
// letter count let wide Latin lines such as The Three-Year Time run off both sides.
function storyTitleSize(lines) {
  const base = lines.length >= 3 ? 68 : lines.length > 1 ? 84 : 100
  return fitSize(lines, base, 540, 48)
}

function storyPoster({ kicker, quizLines, resultLines, summaryLines }) {
  const titleSize = storyTitleSize(resultLines)
  const titleStart = 780
  const titles = resultLines.map((line, index) => textLine(line, titleStart + index * (titleSize + 12), titleSize, 540)).join("")
  const quizMarkup = quizLines
    .map((line, index) => textLine(line, 520 + index * 52, 40, 540))
    .join("")
  const summaryStart = titleStart + resultLines.length * (titleSize + 12) + 70
  const summaries = summaryLines
    .map((line, index) => textLine(line, summaryStart + index * 48, 34, 540))
    .join("")
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">
  <rect width="1080" height="1920" fill="#ffe600"/>
  <rect x="36" y="36" width="1008" height="1848" fill="#fffdf8" stroke="#141414" stroke-width="16"/>
  <rect x="78" y="96" width="250" height="68" fill="#ff007f" stroke="#141414" stroke-width="6" transform="rotate(-3 203 130)"/>
  <text x="${anchorX(kicker, 203, kickerSize(kicker))}" y="140" text-anchor="middle" font-family="Gmarket Sans" font-size="${kickerSize(kicker)}" font-weight="700" fill="#141414">${xml(kicker)}</text>
  ${quizMarkup}
  ${titles}
  ${summaries}
  <rect x="36" y="1680" width="1008" height="204" fill="#141414"/>
  <text x="540" y="1800" text-anchor="middle" font-family="Gmarket Sans" font-size="52" font-weight="700" fill="#ffe600">${xml(site.domain)}</text>
</svg>`
}

function cultureHtml(quiz) {
  const text = typeof quiz.culture === "string" ? quiz.culture.trim() : ""
  if (!text) return ""
  return `\n    <p class="culture">${esc(text)}</p>`
}

function card(quiz, list, locale, t, { feature = false, stamps = [], related = false } = {}) {
  const tilt = tilts[list.findIndex((item) => item.id === quiz.id) % tilts.length]
  const stampHtml = stamps
    .map((stamp) => `<span class="mini-stamp${stamp === t.stampNew ? " mini-stamp--new" : ""}">${esc(stamp)}</span>`)
    .join("")
  const tagHtml = quiz.tags.map((id) => `<span>#${esc(tagLabel(id, locale.id))}</span>`).join("")
  const relatedAttr = related ? ` data-related="${quiz.id}"` : ""
  return `<a class="card${feature ? " card--feature" : ""}"${relatedAttr} href="${quizHref(quiz, locale.id)}" data-hot="${quiz.hot}" data-date="${quiz.published}" data-tags="${quiz.tags.join(",")}" style="--tilt:${tilt}deg">
    <div class="card__stamps">${stampHtml}</div>
    <p class="card__emoji">${quiz.emoji}</p>
    <p class="card__kind">${esc(kindLabel(quiz, locale.id))}</p>
    <h3>${esc(quiz.title)}</h3>
    <p class="card__blurb">${esc(quiz.blurb)}</p>
    <p class="card__tags">${tagHtml}</p>
    <p class="card__meta"><span>${esc(t.start)}</span></p>
  </a>`
}

function pageExists(localeId, page) {
  if (page.type === "home" || page.type === "info") return true
  if (page.type === "quiz") return Boolean(findQuiz(localeId, page.id))
  if (page.type === "result") {
    const quiz = findQuiz(localeId, page.id)
    return Boolean(quiz && resultsOf(quiz).some((result) => result.id === page.resultId))
  }
  return false
}

function resolvePage(localeId, page) {
  if (page.type === "home" || page.type === "miss") return homeHref(localeId)
  if (page.type === "info") return `${localeById(localeId).prefix}/${page.slug}.html`
  const quiz = findQuiz(localeId, page.id)
  if (!quiz) return homeHref(localeId)
  if (page.type === "quiz") return quizHref(quiz, localeId)
  const result = resultsOf(quiz).find((item) => item.id === page.resultId)
  if (!result) return quizHref(quiz, localeId)
  return resultHref(quiz, result, localeId)
}

function alternateLinks(page, locale) {
  let ready = locales.filter((item) => pageExists(item.id, page))
  if (page?.type === "home") ready = ready.filter((item) => quizzesByLocale[item.id].length > 0)
  const xHome = `${site.url}${homeHref(xDefaultLocale)}`
  if (!page || ready.length === 0 || (locale && page.type === "home" && quizzesByLocale[locale.id].length === 0)) {
    return `<link rel="alternate" hreflang="x-default" href="${esc(xHome)}" />`
  }
  const links = ready.map((item) => {
    const href = `${site.url}${resolvePage(item.id, page)}`
    return `<link rel="alternate" hreflang="${item.htmlLang}" href="${esc(href)}" />`
  })
  links.push(`<link rel="alternate" hreflang="x-default" href="${esc(`${site.url}${xDefaultPath(page)}`)}" />`)
  return links.join("\n  ")
}

function langMenu(locale, t, page) {
  const items = locales
    .map((item) => {
      const href = resolvePage(item.id, page)
      const current = item.id === locale.id ? ` aria-current="true"` : ""
      const empty = quizzesByLocale[item.id].length === 0
      const soon = empty ? `<small class="lang-menu__soon">${esc(copyFor(item.id).soonBadge)}</small>` : ""
      return `<li><a href="${esc(href)}" hreflang="${item.htmlLang}" lang="${item.htmlLang}" data-lang-switch="${item.id}"${current}>${esc(item.label)}${soon}</a></li>`
    })
    .join("")
  return `<div class="lang-menu">
    <button type="button" class="lang-menu__button" aria-expanded="false" aria-haspopup="true" aria-controls="lang-menu-list">
      <span aria-hidden="true">🌐</span>
      <span class="lang-menu__current">${esc(locale.label)}</span>
    </button>
    <ul id="lang-menu-list" class="lang-menu__list" hidden>${items}</ul>
  </div>`
}

function header(locale, t, page, { browse = true } = {}) {
  const home = homeHref(locale.id)
  const browseButton = browse
    ? `<button type="button" class="chip chip--browse" data-open-browse>🔍 ${esc(t.browse)}</button>`
    : `<span class="topbar__spacer"></span>`
  return `<header class="topbar">
    <a class="chip chip--home" href="${home}">🏠 <span>${esc(t.home)}</span></a>
    <div class="brand-wrap">
      <a class="brand" href="${home}">${esc(t.siteName)}</a>
      ${langMenu(locale, t, page)}
    </div>
    ${browseButton}
  </header>`
}

function footer(locale, t) {
  const prefix = locale.prefix
  return `<footer class="site-footer">
    <p>${esc(t.siteName)} · ${esc(site.domain)}</p>
    <p>${esc(t.footerNote)}</p>
    <nav class="site-footer__links" aria-label="${esc(t.footerNav)}">
      <a href="${prefix}/about.html">${esc(t.about)}</a>
      <a href="${prefix}/privacy.html">${esc(t.privacy)}</a>
      <a href="${prefix}/terms.html">${esc(t.terms)}</a>
    </nav>
    <p>${esc(t.fontCredit)}</p>
  </footer>`
}

function sheet(list, locale, t, currentId) {
  const items = [...list].sort((a, b) => b.hot - a.hot)
  const rows = items
    .map((quiz) => {
      const current = quiz.id === currentId ? ` aria-current="page"` : ""
      const here = quiz.id === currentId ? t.here : ""
      const label = quiz.tags.map((id) => `#${esc(tagLabel(id, locale.id))}`).join(" ")
      return `<li><a href="${quizHref(quiz, locale.id)}"${current}><span class="sheet__emoji">${quiz.emoji}</span><span class="sheet__title">${esc(quiz.title)}${here}</span><span>${esc(kindLabel(quiz, locale.id))} · ${label}</span></a></li>`
    })
    .join("")
  return `<div class="sheet" data-browse hidden>
    <div class="sheet__backdrop" data-close-browse></div>
    <div class="sheet__panel" role="dialog" aria-modal="true" aria-labelledby="browse-title">
      <div class="sheet__head">
        <h2 id="browse-title">${esc(t.browse)}</h2>
        <button type="button" class="chip" data-close-browse>${esc(t.close)}</button>
      </div>
      <ul class="sheet__list">${rows}</ul>
    </div>
  </div>`
}

const kakaoKey = (process.env.KAKAO_JS_KEY || "").trim()

function shell({ locale, t, title, description, path, image, script, json, main, banner = "", currentId = "", robots = "", page, browse = true }) {
  const canonical = `${site.url}${path}`
  const imageUrl = `${site.url}${image}`
  const robotMeta = robots ? `<meta name="robots" content="${esc(robots)}" />` : ""
  const data = json ? `<script type="application/json" id="${json.id}">${json.body}</script>` : ""
  const siteCopy = `<script type="application/json" id="site-copy">${JSON.stringify(t.client).replaceAll("<", "\\u003c")}</script>`
  const alternates = alternateLinks(page, locale)
  const list = quizzesByLocale[locale.id]
  const htmlAttrs = kakaoKey ? ` lang="${locale.htmlLang}" data-kakao-key="${esc(kakaoKey)}"` : ` lang="${locale.htmlLang}"`
  const kakaoSdk = kakaoKey
    ? `\n<script src="https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js" crossorigin="anonymous"></script>`
    : ""
  return `<!doctype html>
<html${htmlAttrs}>
<head>
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-318MMGWL1K"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-318MMGWL1K');
</script>${kakaoSdk}
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="google-adsense-account" content="ca-pub-5854572232694460" />
  <meta name="format-detection" content="telephone=no" />
  <meta name="theme-color" content="#ffe600" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  ${robotMeta}
  <link rel="canonical" href="${esc(canonical)}" />${alternates ? `\n  ${alternates}` : ""}
  <meta property="og:locale" content="${locale.ogLocale}" />
  <meta property="og:site_name" content="${esc(t.siteName)}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:image" content="${esc(imageUrl)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="manifest" href="/site.webmanifest" />
  <link rel="preload" href="/fonts/GmarketSansBold.woff" as="font" type="font/woff" crossorigin />
  <style>body{margin:0;background:#ffe566;color:#141414}</style>
</head>
<body>
  <a class="skip" href="#content">${esc(t.skip)}</a>
  ${header(locale, t, page, { browse })}
  ${banner}
  <main id="content" class="wrap">
    ${main}
  </main>
  ${footer(locale, t)}
  ${sheet(list, locale, t, currentId)}
  <div class="toast" data-toast role="status"></div>
  ${siteCopy}
  ${data}
  <script type="module" src="${script}"></script>
</body>
</html>
`
}

function saveImage(svg, name) {
  const file = `/og/${name}.png`
  renderPng(svg, join(root, "public", file))
  return file
}

function saveStory(svg, name) {
  const file = `/story/${name}.png`
  renderPng(svg, join(root, "public", file), 1080)
  return file
}

function posterName(locale, name) {
  return locale.id === defaultLocale ? name : `${locale.id}-${name}`
}

function homeFile(locale) {
  return join(root, locale.prefix.replace(/^\//, ""), "index.html")
}

function redirectStub(to) {
  const canonical = `${site.url}${to}`
  const label = copyFor("ko").suggestGo
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(label)}</title>
  <link rel="canonical" href="${esc(canonical)}" />
  <meta http-equiv="refresh" content="0; url=${esc(to)}" />
  <meta name="robots" content="noindex" />
  <script>location.replace(${JSON.stringify(to)})</script>
</head>
<body>
  <p><a href="${esc(to)}">${esc(label)}</a></p>
</body>
</html>
`
}

emptyDir(join(root, "public/og"))
emptyDir(join(root, "public/story"))
emptyDir(join(root, "quiz"))
emptyDir(join(root, "result"))
for (const locale of locales) {
  const folder = locale.prefix.replace(/^\//, "")
  emptyDir(join(root, folder, "quiz"))
  emptyDir(join(root, folder, "result"))
}

const routes = []
function addRoute(path, page, sitemap = true) {
  routes.push({ path, page, sitemap })
}

for (const locale of locales) {
  const list = quizzesByLocale[locale.id]
  const t = copyFor(locale.id)
  // Gmarket Sans draws Hangul and basic Latin. Accented Latin and Japanese
  // kanji come out as empty boxes, so those home posters use a font-safe line.
  const posterTagline = locale.id === "ja" ? "Weird little tests" : locale.id === "es" ? "Tests raros para el rato" : t.tagline
  const posterNameLine = locale.id === "ja" ? "Taro" : t.siteName
  const homeImage = saveImage(
    poster({
      kicker: locale.id === "ja" ? "ENTER" : t.kickerHome,
      corner: locale.id === "ja" ? "NOT SCIENCE" : t.cornerHome,
      lines: [posterNameLine],
      size: 140,
      firstY: 280,
      blurbLines: wrapByWidth(posterTagline, lineMax(posterTagline, 18)),
      blurbY: 360,
    }),
    posterName(locale, "home"),
  )

  addRoute(homeHref(locale.id), { type: "home" })
  addRoute(`${locale.prefix}/404.html`, { type: "miss" }, false)
  const relatedMap = relatedQuizzes(list)

  for (const quiz of list) {
    const quizLines = wrapTitle(quiz.title, 11)
    const quizLayout = quizPosterLayout(quizLines)
    const quizImage = saveImage(
      poster({
        kicker: quiz.kind === "worldcup" ? t.kickerCup : t.kickerQuiz,
        corner: fitCorner(kindLabel(quiz, locale.id)),
        lines: quizLines,
        size: quizLayout.size,
        firstY: quizLayout.firstY,
        blurbLines: posterBlurb(quiz, locale),
        blurbY: quizLayout.blurbY,
      }),
      posterName(locale, `quiz-${quiz.id}-${hash(quiz.title + quiz.blurb)}`),
    )
    const quizPath = quizHref(quiz, locale.id)
    addRoute(quizPath, { type: "quiz", id: quiz.id })

    const tagHtml = quiz.tags.map((id) => `<span>#${esc(tagLabel(id, locale.id))}</span>`).join("")
    const unverified = t.unverified ? `\n    <p class="unverified">${esc(t.unverified)}</p>` : ""
    const play = `<article class="play">
    <p class="kicker tag-row">${tagHtml}<span>${esc(kindLabel(quiz, locale.id))}</span></p>
    <h1>${esc(quiz.title)}</h1>
    <p class="lede">${esc(quiz.blurb)}</p>${unverified}${cultureHtml(quiz)}
    <div id="stage" class="stage" aria-live="polite">
      <p>${esc(t.preparing)}</p>
    </div>
    <p class="fineprint"><button type="button" class="text-button" id="restart">${esc(t.restart)}</button></p>
  </article>`

    if (quiz.kind === "quiz") {
      const payload = {
        id: quiz.id,
        prefix: locale.prefix,
        missingResult: t.missingResult,
        questions: quiz.questions,
        results: quiz.results.map((result) => ({ id: result.id, ...resultBounds(result) })),
      }
      write(
        out(quizPath),
        shell({
          locale,
          t,
          title: `${quiz.title} | ${t.siteName}`,
          description: quiz.blurb,
          path: quizPath,
          image: quizImage,
          script: "/src/quiz.js",
          currentId: quiz.id,
          page: { type: "quiz", id: quiz.id },
          json: { id: "quiz-data", body: JSON.stringify(payload).replaceAll("<", "\\u003c") },
          main: play,
        }),
      )
    } else {
      const payload = {
        id: quiz.id,
        prefix: locale.prefix,
        prompt: t.cupPrompt,
        finalRound: t.cupFinal,
        roundTemplate: t.cupRoundTemplate,
        fighters: quiz.fighters.map(({ id, emoji, name, tease }) => ({ id, emoji, name, tease })),
      }
      write(
        out(quizPath),
        shell({
          locale,
          t,
          title: `${quiz.title} | ${t.siteName}`,
          description: quiz.blurb,
          path: quizPath,
          image: quizImage,
          script: "/src/worldcup.js",
          currentId: quiz.id,
          page: { type: "quiz", id: quiz.id },
          json: { id: "cup-data", body: JSON.stringify(payload).replaceAll("<", "\\u003c") },
          main: play,
        }),
      )
    }

    for (const result of resultsOf(quiz)) {
      const lines = wrapTitle(result.title, 10)
      const layout = resultPosterLayout(lines)
      const image = saveImage(
        poster({
          kicker: t.kickerResult,
          corner: fitCorner(quiz.title),
          lines,
          size: layout.size,
          firstY: layout.firstY,
          meter: result.meter,
        }),
        posterName(locale, `${quiz.id}-${result.id}-${hash(result.title + result.meter + result.comment)}`),
      )
      const href = resultHref(quiz, result, locale.id)
      addRoute(href, { type: "result", id: quiz.id, resultId: result.id }, false)
      const shareTitle = `${result.title} — ${quiz.title}`
      const shareText = t.shareText(quiz.title, result.title)
      const story = saveStory(
        storyPoster({
          kicker: t.kickerResult,
          quizLines: wrapTitle(quiz.title, 14).slice(0, 2),
          resultLines: wrapTitle(result.title, 8).slice(0, 3),
          // Five lines fit under even a three-line title. With three, most English,
          // Spanish and Indonesian summaries were cut off with an ellipsis.
          summaryLines: clipLines(wrapByWidth(result.summary, lineMax(result.summary, 16)), 5),
        }),
        posterName(locale, `${quiz.id}-${result.id}-${hash(result.title + result.summary + site.domain)}`),
      )
      const shareData = `data-path="${href}" data-title="${esc(shareTitle)}" data-text="${esc(shareText)}" data-image="${image}"`
      const kakaoButton =
        locale.id === "ko" && kakaoKey
          ? `\n      <button type="button" class="b-class-button" data-share="kakao" ${shareData}>💬 ${esc(t.shareKakao)}</button>`
          : ""
      const actions = `<div class="actions" data-own-actions>
      <a class="b-class-button" data-story-save href="${story}" download="${quiz.id}-${result.id}.png">⬇ ${esc(t.saveImage)}</a>
      <button type="button" class="b-class-button" data-story-share hidden data-href="${story}" data-name="${quiz.id}-${result.id}.png">🖼 ${esc(t.shareImage)}</button>
      <button type="button" class="b-class-button" data-share="native" ${shareData}>🔗 ${esc(t.shareNative)}</button>${kakaoButton}
      <a class="b-class-button" href="${quizHref(quiz, locale.id)}">🔄 ${esc(t.retry)}</a>
    </div>`
      const related = relatedMap.get(quiz.id) ?? []
      const moreBody = related.length
        ? `<div class="more__grid">${related.map((item) => card(item, list, locale, t, { related: true })).join("")}</div>`
        : `<p class="empty">${esc(t.nextEmpty)}</p>`
      const more = `<section class="more" data-next-tests>
      <h2>⚡ ${esc(t.nextTests)}</h2>
      ${moreBody}
    </section>`
      const resultBadge = t.unverified ? `\n          <p class="unverified">${esc(t.unverified)}</p>` : ""
      const main = `<article class="result-layout" data-result-page data-mode="friend" data-quiz="${quiz.id}" data-result="${result.id}">
      <div class="friend-banner" data-friend>
        <p class="stamp stamp--result">${esc(t.friendStamp)}</p>
        <p>${esc(t.friendLead)}</p>
        <a class="b-class-button b-class-button--primary" href="${quizHref(quiz, locale.id)}">${esc(t.takeTest)}</a>
      </div>
      <article class="result-card">
        <img src="${image}" alt="" width="1200" height="630" />
        <div class="result-card__body">
          <p class="stamp stamp--result">🎯 ${esc(t.finalResult)}</p>
          <p class="kicker"><a href="${quizHref(quiz, locale.id)}">${esc(quiz.title)}</a></p>
          <h1>${esc(result.title)}</h1>
          <p class="meter">${esc(result.meter)}</p>
          <p class="summary">${esc(result.summary)}</p>
          <div class="comment">
            <p class="comment__label">${esc(t.commentLabel)}</p>
            <p>${esc(result.comment)}</p>
          </div>${resultBadge}
        </div>
      </article>
      ${actions}
      ${more}
    </article>`
      write(
        out(href),
        shell({
          locale,
          t,
          title: `${shareTitle} | ${t.siteName}`,
          description: result.comment,
          path: href,
          image,
          script: "/src/page.js",
          currentId: quiz.id,
          robots: "noindex, follow",
          page: { type: "result", id: quiz.id, resultId: result.id },
          main,
        }),
      )
    }
  }

  const heroBadge = t.unverified ? `\n      <p class="unverified">${esc(t.unverified)}</p>` : ""
  const hero = `<section class="hero">
    <div class="hero__card">
      <p class="stamp stamp--blue">${esc(t.stampScience)}</p>
      <p class="stamp stamp--pink">${esc(t.stampGrade)}</p>
      <p class="hero__domain">${esc(site.domain)}</p>
      <h1>${esc(t.siteName)}</h1>
      <p class="hero__tagline">${esc(t.tagline)}</p>
      <p class="hero__desc">${esc(t.heroDesc)}</p>${heroBadge}
    </div>
  </section>`
  let homeMain = `${hero}
  <p class="home-intro">${esc(t.homeIntro)}</p>`
  if (list.length === 0) {
    homeMain += `
  <section class="miss coming">
    <h2>${esc(t.comingTitle)}</h2>
    <p>${esc(t.comingBody)}</p>
    <div class="actions"><a class="b-class-button" href="/">${esc(t.comingLink)}</a></div>
  </section>`
  } else {
    const byHot = [...list].sort((a, b) => b.hot - a.hot)
    const newestId = [...list].sort((a, b) => b.published.localeCompare(a.published))[0].id
    const popularIds = new Set(byHot.slice(0, 2).map((quiz) => quiz.id))
    const gallery = byHot
      .map((quiz) => {
        const stamps = []
        if (popularIds.has(quiz.id)) stamps.push(t.stampHot)
        if (quiz.id === newestId) stamps.push(t.stampNew)
        return card(quiz, list, locale, t, { feature: quiz.id === byHot[0].id, stamps })
      })
      .join("")
    const usedTags = new Set(list.flatMap((quiz) => quiz.tags))
    const tagButtons = [
      `<button type="button" class="tag-button" data-tag="all" aria-pressed="true">${esc(t.tagAll)}</button>`,
      ...tags
        .filter((tag) => usedTags.has(tag.id))
        .map(
          (tag) =>
            `<button type="button" class="tag-button" data-tag="${tag.id}" aria-pressed="false">#${esc(tagLabel(tag.id, locale.id))}</button>`,
        ),
    ].join("")
    homeMain += `
  <section>
    <div class="section-head">
      <h2>${esc(t.galleryTitle)}</h2>
      <p>${esc(t.galleryDesc)}</p>
    </div>
    <div class="controls">
      <div class="sorts" role="tablist" aria-label="${esc(t.sortLabel)}">
        <button type="button" class="sort-button" role="tab" data-sort="hot" aria-selected="true">${esc(t.sortHot)}</button>
        <button type="button" class="sort-button" role="tab" data-sort="new" aria-selected="false">${esc(t.sortNew)}</button>
      </div>
      <div class="tags">${tagButtons}</div>
    </div>
    <div class="grid" id="gallery">${gallery}</div>
    <p id="empty" class="empty" hidden>${esc(t.empty)}</p>
  </section>`
  }
  const home = shell({
    locale,
    t,
    title: t.homeTitle,
    description: t.homeDescription,
    path: homeHref(locale.id),
    image: homeImage,
    script: "/src/home.js",
    page: { type: "home" },
    browse: list.length > 0,
    banner: `<div class="marquee" aria-hidden="true"><div class="marquee__track"><span>${t.ticker}</span><span>${t.ticker}</span></div></div>`,
    main: homeMain,
  })
  write(homeFile(locale), home)

  write(
    out(`${locale.prefix}/404.html`),
    shell({
      locale,
      t,
      title: t.miss.title,
      description: t.miss.description,
      path: `${locale.prefix}/404.html`,
      image: homeImage,
      script: "/src/page.js",
      robots: "noindex",
      browse: list.length > 0,
      page: { type: "miss" },
      main: `<section class="miss">
      <p class="stamp stamp--result">${esc(t.miss.stamp)}</p>
      <h1>${esc(t.miss.heading)}</h1>
      <p>${esc(t.miss.body)}</p>
      <div class="actions"><a class="b-class-button" href="${homeHref(locale.id)}">🏠 ${esc(t.miss.home)}</a></div>
    </section>`,
    }),
  )

  for (const info of t.infoPages) {
    const path = `${locale.prefix}/${info.slug}.html`
    addRoute(path, { type: "info", slug: info.slug })
    write(
      out(path),
      shell({
        locale,
        t,
        title: info.title,
        description: info.description,
        path,
        image: homeImage,
        script: "/src/page.js",
        browse: list.length > 0,
        page: { type: "info", slug: info.slug },
        main: info.main,
      }),
    )
  }
}

const ko = localeById("ko")
for (const quiz of quizzesByLocale.ko) {
  write(out(`/quiz/quiz-${quiz.id}.html`), redirectStub(quizHref(quiz, ko.id)))
  for (const result of resultsOf(quiz)) {
    write(out(`/result/result-${quiz.id}-${result.id}.html`), redirectStub(resultHref(quiz, result, ko.id)))
  }
}
for (const slug of ["about", "privacy", "terms"]) {
  write(out(`/${slug}.html`), redirectStub(`${ko.prefix}/${slug}.html`))
}

const enImage = `/og/${posterName(localeById(xDefaultLocale), "home")}.png`
const pickerLinks = locales
  .map((locale) => {
    const strings = copyFor(locale.id)
    const count = quizzesByLocale[locale.id].length
    const extra = count === 0 ? `<span class="picker__soon">${esc(strings.soonBadge)}</span>` : `<span class="picker__count">${count}</span>`
    return `<li><a class="picker__item" href="${homeHref(locale.id)}" lang="${locale.htmlLang}" hreflang="${locale.htmlLang}" data-locale="${locale.id}" data-suggest="${esc(strings.suggest)}" data-suggest-go="${esc(strings.suggestGo)}"><span class="picker__label">${esc(locale.label)}</span>${extra}</a></li>`
  })
  .join("")
const pickerAlternates = locales
  .filter((locale) => quizzesByLocale[locale.id].length > 0)
  .map((locale) => `<link rel="alternate" hreflang="${locale.htmlLang}" href="${esc(`${site.url}${homeHref(locale.id)}`)}" />`)
  .join("\n  ")
const pickerDescription = copyFor(xDefaultLocale).homeDescription
write(
  join(root, "index.html"),
  `<!doctype html>
<html lang="en">
<head>
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-318MMGWL1K"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-318MMGWL1K');
</script>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="google-adsense-account" content="ca-pub-5854572232694460" />
  <meta name="theme-color" content="#ffe600" />
  <title>Taro</title>
  <meta name="description" content="${esc(pickerDescription)}" />
  <link rel="canonical" href="${site.url}/" />
  ${pickerAlternates}
  <link rel="alternate" hreflang="x-default" href="${esc(`${site.url}${homeHref(xDefaultLocale)}`)}" />
  <meta property="og:locale" content="${localeById(xDefaultLocale).ogLocale}" />
  <meta property="og:site_name" content="Taro" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Taro" />
  <meta property="og:description" content="${esc(pickerDescription)}" />
  <meta property="og:url" content="${site.url}/" />
  <meta property="og:image" content="${esc(`${site.url}${enImage}`)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="manifest" href="/site.webmanifest" />
  <link rel="preload" href="/fonts/GmarketSansBold.woff" as="font" type="font/woff" crossorigin />
  <style>body{margin:0;background:#ffe566;color:#141414}</style>
</head>
<body>
  <main class="picker" id="content" data-picker>
    <p class="suggest" data-suggest hidden>
      <span data-suggest-text></span>
      <a class="suggest__go" data-suggest-link href="${homeHref(xDefaultLocale)}"></a>
    </p>
    <p class="hero__domain">${esc(site.domain)}</p>
    <h1>Taro</h1>
    <p class="picker__lead">${esc(copyFor(xDefaultLocale).tagline)}</p>
    <ul class="picker__list">${pickerLinks}</ul>
  </main>
  <script type="module" src="/src/picker.js"></script>
</body>
</html>
`,
)
addRoute("/", { type: "picker" })

const miss = copyFor(xDefaultLocale).miss
const missLinks = locales
  .map((locale) => `<a href="${homeHref(locale.id)}" lang="${locale.htmlLang}">${esc(locale.label)}</a>`)
  .join("")
write(
  join(root, "404.html"),
  shell({
    locale: localeById(xDefaultLocale),
    t: copyFor(xDefaultLocale),
    title: miss.title,
    description: miss.description,
    path: "/404.html",
    image: enImage,
    script: "/src/page.js",
    robots: "noindex",
    browse: false,
    page: { type: "miss" },
    main: `<section class="miss">
      <p class="stamp stamp--result">${esc(miss.stamp)}</p>
      <h1>${esc(miss.heading)}</h1>
      <p>${esc(miss.body)}</p>
      <div class="actions"><a class="b-class-button" href="/">${esc(copyFor(xDefaultLocale).comingLink)}</a></div>
      <p class="site-footer__links">${missLinks}</p>
    </section>`,
  }),
)

const urls = routes
  .filter((route) => route.sitemap && route.page.type !== "result" && route.page.type !== "miss")
  .map(({ path }) => `  <url><loc>${site.url}${path}</loc></url>`)
  .join("\n")
write(
  join(root, "public/sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
write(join(root, "public/robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)

const counts = locales.map((locale) => `${locale.id} ${quizzesByLocale[locale.id].length}`).join(", ")
console.log(`generated ${routes.length} routes (${counts}), og images in public/og, story images in public/story`)
