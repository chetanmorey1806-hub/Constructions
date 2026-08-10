/**
 * Uploaded files (drawings, land documents, site photos) stored as Blobs in
 * IndexedDB. localStorage would cap out at ~5 MB and a single scanned drawing
 * can be larger than that on its own.
 */
const DB_NAME = 'gharkam-admin-files'
const STORE = 'files'
let dbPromise = null

function open() {
  if (dbPromise) return dbPromise
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' })
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
  return dbPromise
}

function tx(mode, run) {
  return open().then(
    (db) =>
      new Promise((resolve, reject) => {
        const t = db.transaction(STORE, mode)
        const store = t.objectStore(STORE)
        let result
        try {
          result = run(store)
        } catch (err) {
          reject(err)
          return
        }
        t.oncomplete = () => resolve(result?.result ?? result)
        t.onerror = () => reject(t.error)
        t.onabort = () => reject(t.error)
      })
  )
}

/** Store a File/Blob and return the metadata to keep alongside the record. */
export async function saveFile(file) {
  const id = globalThis.crypto?.randomUUID?.() ?? `f-${Date.now()}-${Math.random().toString(36).slice(2)}`
  await tx('readwrite', (store) =>
    store.put({ id, name: file.name, type: file.type, size: file.size, blob: file })
  )
  return { fileId: id, fileName: file.name, fileType: file.type, fileSize: file.size }
}

export async function loadFile(id) {
  if (!id) return null
  const row = await tx('readonly', (store) => store.get(id))
  return row?.blob ?? null
}

export async function deleteFile(id) {
  if (!id) return
  await tx('readwrite', (store) => store.delete(id))
}

export async function deleteFiles(ids = []) {
  await Promise.all(ids.filter(Boolean).map(deleteFile))
}

export async function clearFiles() {
  await tx('readwrite', (store) => store.clear())
}

/** Total bytes held in IndexedDB, for the storage meter on the dashboard. */
export async function totalBytes() {
  const db = await open()
  return new Promise((resolve) => {
    let sum = 0
    const t = db.transaction(STORE, 'readonly')
    const cursor = t.objectStore(STORE).openCursor()
    cursor.onsuccess = () => {
      const c = cursor.result
      if (!c) return resolve(sum)
      sum += c.value?.size || 0
      c.continue()
    }
    cursor.onerror = () => resolve(sum)
  })
}

export const isPreviewable = (type = '') => type.startsWith('image/') || type === 'application/pdf'
