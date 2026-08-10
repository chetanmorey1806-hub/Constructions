import Icon from '../../components/Icon.jsx'
import { useFileUrl } from '../db/hooks.js'
import { isPreviewable } from '../db/files.js'

/** "View" / "Save" buttons for a stored attachment. */
export default function OpenFile({ fileId, fileName, fileType, label = 'View', download = true }) {
  const url = useFileUrl(fileId)
  if (!fileId || !url) return null

  return (
    <>
      {isPreviewable(fileType) && (
        <a className="abtn abtn--ghost abtn--sm" href={url} target="_blank" rel="noreferrer">
          <Icon name="expand" size={14} />
          {label}
        </a>
      )}
      {download && (
        <a className="abtn abtn--ghost abtn--sm" href={url} download={fileName || 'file'}>
          <Icon name="arrow" size={14} />
          Save
        </a>
      )}
    </>
  )
}
