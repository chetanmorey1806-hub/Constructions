import { useCallback, useEffect, useMemo, useState } from 'react'
import * as store from './storage.js'
import { loadFile } from './files.js'

/** Live view of a collection — re-renders whenever anything writes to it. */
export function useCollection(name, { filter, sort } = {}) {
  const [rows, setRows] = useState(() => store.all(name))

  useEffect(() => {
    setRows(store.all(name))
    return store.subscribe(name, () => setRows(store.all(name)))
  }, [name])

  return useMemo(() => {
    let out = rows
    if (filter) out = out.filter(filter)
    if (sort) out = [...out].sort(sort)
    return out
  }, [rows, filter, sort])
}

/** Live view of a single record by id. */
export function useRecord(name, id) {
  const [row, setRow] = useState(() => (id ? store.find(name, id) : null))

  useEffect(() => {
    const sync = () => setRow(id ? store.find(name, id) : null)
    sync()
    return store.subscribe(name, sync)
  }, [name, id])

  return row
}

/** Object URL for a stored file, revoked automatically on unmount/change. */
export function useFileUrl(fileId) {
  const [url, setUrl] = useState(null)

  useEffect(() => {
    let revoked = false
    let objectUrl = null
    if (!fileId) {
      setUrl(null)
      return undefined
    }
    loadFile(fileId).then((blob) => {
      if (revoked || !blob) return
      objectUrl = URL.createObjectURL(blob)
      setUrl(objectUrl)
    })
    return () => {
      revoked = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [fileId])

  return url
}

/** Small helper for form state with per-field error clearing. */
export function useForm(initial, validate) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})

  const set = useCallback((patch) => {
    setValues((v) => ({ ...v, ...patch }))
    setErrors((e) => {
      const keys = Object.keys(patch)
      if (!keys.some((k) => e[k])) return e
      const next = { ...e }
      keys.forEach((k) => delete next[k])
      return next
    })
  }, [])

  const onChange = useCallback(
    (e) => set({ [e.target.name]: e.target.value }),
    [set]
  )

  const submit = useCallback(
    (handler) => (e) => {
      e?.preventDefault?.()
      const found = validate ? validate(values) : {}
      setErrors(found)
      if (Object.keys(found).length) {
        // Put the caret on the first thing that needs fixing.
        document.getElementById(Object.keys(found)[0])?.focus()
        return
      }
      handler(values)
    },
    [values, validate]
  )

  return { values, errors, set, onChange, submit, setValues, setErrors }
}
