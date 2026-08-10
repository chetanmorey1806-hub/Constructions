import { useRef, useState } from 'react'
import Icon from '../../components/Icon.jsx'
import { saveFile, deleteFile, isPreviewable } from '../db/files.js'
import { useFileUrl } from '../db/hooks.js'
import { fileSize } from '../db/schema.js'

const MAX_BYTES = 25 * 1024 * 1024

/**
 * Upload / replace / preview a single attachment.
 * The blob goes to IndexedDB; `onChange` receives the metadata to save on the record.
 */
export default function FileField({ value, onChange, accept = 'image/*,application/pdf', label = 'Attachment' }) {
  const input = useRef(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const url = useFileUrl(value?.fileId)

  const pick = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.size > MAX_BYTES) {
      setError(`File is ${fileSize(file.size)} — the limit is ${fileSize(MAX_BYTES)}.`)
      return
    }
    setError('')
    setBusy(true)
    try {
      if (value?.fileId) await deleteFile(value.fileId)
      const meta = await saveFile(file)
      onChange(meta)
    } catch (err) {
      console.error(err)
      setError('Could not store the file. Browser storage may be full.')
    } finally {
      setBusy(false)
    }
  }

  const clear = async () => {
    if (value?.fileId) await deleteFile(value.fileId)
    onChange({ fileId: '', fileName: '', fileType: '', fileSize: 0 })
  }

  return (
    <div className="afile">
      <input ref={input} type="file" accept={accept} onChange={pick} hidden />

      {value?.fileId ? (
        <div className="afile__has">
          <div className="afile__thumb">
            {url && value.fileType?.startsWith('image/') ? (
              <img src={url} alt="" />
            ) : (
              <Icon name="doc" size={22} />
            )}
          </div>
          <div className="afile__meta">
            <strong title={value.fileName}>{value.fileName}</strong>
            <span>
              {fileSize(value.fileSize)}
              {value.fileType ? ` · ${value.fileType.split('/').pop().toUpperCase()}` : ''}
            </span>
          </div>
          <div className="afile__acts">
            {url && isPreviewable(value.fileType) && (
              <a className="abtn abtn--ghost abtn--sm" href={url} target="_blank" rel="noreferrer">
                <Icon name="expand" size={14} />
                View
              </a>
            )}
            {url && (
              <a className="abtn abtn--ghost abtn--sm" href={url} download={value.fileName}>
                <Icon name="arrow" size={14} />
                Save
              </a>
            )}
            <button type="button" className="abtn abtn--ghost abtn--sm" onClick={() => input.current?.click()}>
              Replace
            </button>
            <button type="button" className="abtn abtn--ghost abtn--sm adanger" onClick={clear}>
              Remove
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className="afile__drop" onClick={() => input.current?.click()} disabled={busy}>
          <Icon name={busy ? 'clock' : 'expand'} size={20} />
          <span>{busy ? 'Storing…' : `Upload ${label.toLowerCase()}`}</span>
          <small>PNG, JPG or PDF · up to {fileSize(MAX_BYTES)}</small>
        </button>
      )}

      {error && <span className="afield__error">{error}</span>}
    </div>
  )
}
