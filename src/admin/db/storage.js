/**
 * Tiny localStorage-backed collection store with change notification.
 *
 * Records only — uploaded files live in IndexedDB (see files.js), because
 * drawing PDFs and site photos would blow the ~5 MB localStorage quota.
 *
 * Every mutation notifies subscribers in this tab and, via the native
 * `storage` event, any other tab the office has open.
 */
const PREFIX = 'gharkam.admin.'
const listeners = new Map() // collection -> Set<fn>

export class QuotaError extends Error {
  constructor() {
    super('Browser storage is full. Delete some records or uploaded files and try again.')
    this.name = 'QuotaError'
  }
}

function notify(name) {
  listeners.get(name)?.forEach((fn) => fn())
}

export function read(name) {
  try {
    const raw = localStorage.getItem(PREFIX + name)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch (err) {
    console.error(`Could not read collection "${name}":`, err)
    return []
  }
}

export function write(name, rows) {
  try {
    localStorage.setItem(PREFIX + name, JSON.stringify(rows))
  } catch (err) {
    if (err?.name === 'QuotaExceededError' || err?.code === 22) throw new QuotaError()
    throw err
  }
  notify(name)
}

export function subscribe(name, fn) {
  if (!listeners.has(name)) listeners.set(name, new Set())
  listeners.get(name).add(fn)
  return () => listeners.get(name)?.delete(fn)
}

/* Keep other tabs in sync. */
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key?.startsWith(PREFIX)) notify(e.key.slice(PREFIX.length))
  })
}

/* ------------------------------------------------------------- CRUD */
export const all = (name) => read(name)

export const find = (name, id) => read(name).find((r) => r.id === id) || null

export const where = (name, predicate) => read(name).filter(predicate)

export function insert(name, record) {
  const rows = read(name)
  rows.push(record)
  write(name, rows)
  return record
}

export function update(name, id, patch) {
  const rows = read(name)
  const i = rows.findIndex((r) => r.id === id)
  if (i === -1) return null
  rows[i] = { ...rows[i], ...patch, id }
  write(name, rows)
  return rows[i]
}

/** Insert or update depending on whether the id already exists. */
export function upsert(name, record) {
  const rows = read(name)
  const i = rows.findIndex((r) => r.id === record.id)
  if (i === -1) rows.push(record)
  else rows[i] = record
  write(name, rows)
  return record
}

export function remove(name, id) {
  const rows = read(name)
  const next = rows.filter((r) => r.id !== id)
  if (next.length === rows.length) return false
  write(name, next)
  return true
}

export function removeWhere(name, predicate) {
  const rows = read(name)
  const next = rows.filter((r) => !predicate(r))
  const removed = rows.length - next.length
  if (removed) write(name, next)
  return removed
}

/* ------------------------------------------------------- housekeeping */
export const COLLECTIONS = [
  'customers',
  'projects',
  'plots',
  'drawings',
  'payments',
  'documents',
  'estimateItems',
  'materials',
  'labour',
  'activities',
  'rccWorks',
  'workItems',
  'bills',
]

export function exportAll() {
  return COLLECTIONS.reduce((acc, c) => ({ ...acc, [c]: read(c) }), { exportedAt: new Date().toISOString() })
}

export function clearAll() {
  COLLECTIONS.forEach((c) => {
    localStorage.removeItem(PREFIX + c)
    notify(c)
  })
}

/** Rough byte count of everything we have stored, for the dashboard. */
export function usageBytes() {
  return COLLECTIONS.reduce((n, c) => n + (localStorage.getItem(PREFIX + c)?.length ?? 0), 0)
}

export const flag = {
  get: (key) => localStorage.getItem(PREFIX + '_' + key),
  set: (key, value) => localStorage.setItem(PREFIX + '_' + key, value),
}
