// Minimal click/lead tracker using localStorage; can be replaced with analytics later.
// It only records event names and non-personal context, and never leaves the browser.
const KEY = 'mmx-tracking'

export function track(eventName, payload = {}) {
  try {
    const now = new Date().toISOString()
    const prev = JSON.parse(localStorage.getItem(KEY) || '[]')
    prev.push({ event: eventName, at: now, ...payload })
    localStorage.setItem(KEY, JSON.stringify(prev.slice(-100)))
  } catch {
    // Storage may be unavailable (private mode); tracking is best-effort.
  }
}

export function getEvents() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}
