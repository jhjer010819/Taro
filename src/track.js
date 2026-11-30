// Forwards to gtag when the page installed it. No-op otherwise.
export function track(name, params = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", name, params)
  }
}

const storageKey = "taro-finished"

export function markFinished(id, result) {
  try {
    const data = JSON.parse(sessionStorage.getItem(storageKey) || "{}")
    data[id] = result
    sessionStorage.setItem(storageKey, JSON.stringify(data))
  } catch {
    // Private mode can block sessionStorage. The result page then stays in friend mode.
  }
}

export function finishedResult(id) {
  try {
    const data = JSON.parse(sessionStorage.getItem(storageKey) || "{}")
    return data[id] || ""
  } catch {
    return ""
  }
}
