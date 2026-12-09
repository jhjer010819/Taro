import "./styles.css"
import { finishedResult, track } from "./track.js"

const sheet = document.querySelector("[data-browse]")
const toast = document.querySelector("[data-toast]")
let toastTimer = 0
let lastOpener = null

function readCopy() {
  const node = document.querySelector("#site-copy")
  if (!node) return {}
  try {
    return JSON.parse(node.textContent)
  } catch {
    return {}
  }
}

const copy = readCopy()
const fallback = {
  kakaoTry: "나도 해보기",
  toastKakaoOk: "카카오톡에 붙여넣을 링크를 복사했어요.",
  toastKakaoFail: "복사하지 못했어요. 주소창의 링크를 길게 눌러 복사해 주세요.",
  toastLinkOk: "링크를 복사했어요. 대화방에 붙여넣어 보세요.",
  toastLinkFail: "복사하지 못했어요. 주소창의 링크를 직접 복사해 주세요.",
}

function text(key) {
  return copy[key] || fallback[key]
}

function showToast(message) {
  if (!toast) return
  toast.textContent = message
  toast.classList.add("is-on")
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => toast.classList.remove("is-on"), 2600)
}

function openSheet(opener) {
  if (!sheet) return
  lastOpener = opener instanceof HTMLElement ? opener : null
  sheet.hidden = false
  document.body.classList.add("is-locked")
  sheet.querySelector("[data-close-browse]")?.focus()
}

function closeSheet() {
  if (!sheet || sheet.hidden) return
  sheet.hidden = true
  document.body.classList.remove("is-locked")
  lastOpener?.focus()
}

for (const button of document.querySelectorAll("[data-open-browse]")) {
  button.addEventListener("click", () => openSheet(button))
}

sheet?.querySelectorAll("[data-close-browse]").forEach((node) => {
  node.addEventListener("click", closeSheet)
})

const langMenu = document.querySelector(".lang-menu")
const langButton = langMenu?.querySelector(".lang-menu__button")
const langList = langMenu?.querySelector(".lang-menu__list")

function closeLangMenu() {
  if (!langList || langList.hidden) return
  langList.hidden = true
  langButton?.setAttribute("aria-expanded", "false")
}

function openLangMenu() {
  if (!langList) return
  langList.hidden = false
  langButton?.setAttribute("aria-expanded", "true")
}

langButton?.addEventListener("click", () => {
  if (langList?.hidden) openLangMenu()
  else closeLangMenu()
})

document.addEventListener("click", (event) => {
  if (!langMenu?.contains(event.target)) closeLangMenu()
})

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSheet()
    closeLangMenu()
  }
})

for (const link of document.querySelectorAll("[data-lang-switch]")) {
  link.addEventListener("click", () => {
    track("lang_switch", { to: link.dataset.langSwitch })
  })
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    const area = document.createElement("textarea")
    area.value = value
    area.setAttribute("readonly", "")
    area.style.position = "fixed"
    area.style.left = "-9999px"
    document.body.appendChild(area)
    area.select()
    let ok = false
    try {
      ok = document.execCommand("copy")
    } catch {
      ok = false
    }
    area.remove()
    return ok
  }
}

function sharePayload(button) {
  const url = new URL(button.dataset.path, window.location.origin).href
  return {
    url,
    title: button.dataset.title || document.title,
    text: button.dataset.text || "",
    image: new URL(button.dataset.image || "/og/home.png", window.location.origin).href,
  }
}

function kakaoKey() {
  return document.documentElement.dataset.kakaoKey?.trim() || ""
}

async function shareKakao(button) {
  const payload = sharePayload(button)
  const key = kakaoKey()
  if (!key || !window.Kakao) return false
  if (!window.Kakao.isInitialized()) window.Kakao.init(key)
  window.Kakao.Share.sendDefault({
    objectType: "feed",
    content: {
      title: payload.title,
      description: payload.text,
      imageUrl: payload.image,
      link: { mobileWebUrl: payload.url, webUrl: payload.url },
    },
    buttons: [
      {
        title: text("kakaoTry"),
        link: { mobileWebUrl: payload.url, webUrl: payload.url },
      },
    ],
  })
  return true
}

async function shareNative(button) {
  if (!navigator.share) return false
  const payload = sharePayload(button)
  try {
    await navigator.share({ title: payload.title, text: payload.text, url: payload.url })
    return true
  } catch (error) {
    if (error?.name === "AbortError") return true
    return false
  }
}

for (const button of document.querySelectorAll("[data-share]")) {
  button.addEventListener("click", async () => {
    const method = button.dataset.share
    if (method === "kakao") {
      const sent = await shareKakao(button)
      if (sent) {
        track("share_click", { method: "kakao" })
        return
      }
      const payload = sharePayload(button)
      const ok = await copyText(payload.url)
      showToast(ok ? text("toastLinkOk") : text("toastLinkFail"))
      track("share_click", { method: "copy" })
      return
    }
    if (method === "native" && navigator.share) {
      const sent = await shareNative(button)
      if (sent) {
        track("share_click", { method: "native" })
        return
      }
    }
    // No share sheet (most desktops) or it failed: copy the link instead.
    const payload = sharePayload(button)
    const ok = await copyText(payload.url)
    showToast(ok ? text("toastLinkOk") : text("toastLinkFail"))
    track("share_click", { method: "copy" })
  })
}

const resultPage = document.querySelector("[data-result-page]")
if (resultPage) {
  const own = finishedResult(resultPage.dataset.quiz) === resultPage.dataset.result
  resultPage.dataset.mode = own ? "own" : "friend"
}

// Save image is a plain download. Share image hands the PNG itself to the share
// sheet (Instagram, KakaoTalk, WhatsApp; iOS also offers Save Image there). It only
// shows on touch devices whose browser can share files.
const storyBase = () => ({ id: resultPage?.dataset.quiz || "", result: resultPage?.dataset.result || "" })

// The image is downloaded from a blob made in the page, not from its web address.
// Chrome on Android asks before saving a file from a URL, but saves a page-made
// blob straight away and offers to open it (in Gallery). The timetable tool saves
// the same way. If the fetch fails, the plain link download still runs.
const storyBlobs = new Map()
function storyBlob(link) {
  if (!storyBlobs.has(link)) {
    storyBlobs.set(
      link,
      fetch(link.href)
        .then((response) => (response.ok ? response.blob() : null))
        .catch(() => null),
    )
  }
  return storyBlobs.get(link)
}

for (const link of document.querySelectorAll("[data-story-save]")) {
  let blob = null
  storyBlob(link).then((ready) => {
    blob = ready
  })
  link.addEventListener("click", (event) => {
    track("story_save", { ...storyBase(), method: "download" })
    if (!blob) return
    event.preventDefault()
    const url = URL.createObjectURL(blob)
    const save = document.createElement("a")
    save.href = url
    save.download = link.getAttribute("download") || "taro.png"
    document.body.append(save)
    save.click()
    save.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 10000)
  })
}

const coarse = window.matchMedia?.("(pointer: coarse)").matches
for (const button of document.querySelectorAll("[data-story-share]")) {
  if (!coarse || typeof navigator.canShare !== "function") continue
  let file = null
  // Fetched ahead of the tap: Safari only lets share() run straight from the tap.
  fetch(button.dataset.href)
    .then((response) => (response.ok ? response.blob() : null))
    .then((blob) => {
      if (!blob) return
      const ready = new File([blob], button.dataset.name || "taro.png", { type: "image/png" })
      if (navigator.canShare({ files: [ready] })) {
        file = ready
        button.hidden = false
      }
    })
    .catch(() => {})
  button.addEventListener("click", async () => {
    if (!file) return
    try {
      // Files only: a title or text makes some apps drop the image.
      await navigator.share({ files: [file] })
      track("story_save", { ...storyBase(), method: "share" })
    } catch {}
  })
}

for (const link of document.querySelectorAll("[data-related]")) {
  link.addEventListener("click", () => {
    track("related_click", {
      id: resultPage?.dataset.quiz || "",
      target: link.dataset.related,
    })
  })
}
