import { useMemo, useState } from 'react'
import Icon from '../../components/Icon.jsx'
import * as store from '../db/storage.js'
import { deleteFiles } from '../db/files.js'
import { useCollection, useFileUrl, useForm } from '../db/hooks.js'
import {
  DRAWING_STATUS,
  DRAWING_STATUS_TONE,
  DRAWING_TYPES,
  blankDrawing,
  fileSize,
  shortDate,
  validateDrawing,
} from '../db/schema.js'
import FileField from '../components/FileField.jsx'
import {
  Card,
  ConfirmButton,
  EmptyState,
  Field,
  Modal,
  Progress,
  Select,
  StatusPill,
  Text,
  Textarea,
} from '../components/ui.jsx'

/**
 * Module 4 — House Planning & Design.
 * A register of the twelve drawing types, each with revision, sheet number,
 * drawn-by / checked-by and approval status, mirroring the issued title block.
 */
export default function DrawingPanel({ projectId }) {
  const drawings = useCollection('drawings', { filter: (d) => d.projectId === projectId })
  const [editing, setEditing] = useState(null) // drawing object or {type} seed
  const [view, setView] = useState(null)
  const [filter, setFilter] = useState('All')

  const byType = useMemo(() => {
    const map = new Map(DRAWING_TYPES.map((t) => [t, []]))
    drawings.forEach((d) => {
      if (!map.has(d.type)) map.set(d.type, [])
      map.get(d.type).push(d)
    })
    return map
  }, [drawings])

  const approved = drawings.filter((d) => d.status === 'Approved').length
  const pct = drawings.length ? Math.round((approved / drawings.length) * 100) : 0
  const covered = DRAWING_TYPES.filter((t) => (byType.get(t) || []).length > 0).length

  const shown = filter === 'All' ? drawings : drawings.filter((d) => d.status === filter)

  const removeDrawing = async (d) => {
    await deleteFiles([d.fileId])
    store.remove('drawings', d.id)
  }

  return (
    <div className="astack">
      <Card title="Drawing set coverage">
        <div className="aschedule">
          <div>
            <span className="amuted">
              {covered} of {DRAWING_TYPES.length} drawing types started · {approved} of {drawings.length} approved
            </span>
            <strong>{pct}%</strong>
          </div>
          <Progress value={pct} tone="green" />
        </div>

        <div className="atypes">
          {DRAWING_TYPES.map((t) => {
            const items = byType.get(t) || []
            const latest = items[items.length - 1]
            return (
              <button
                key={t}
                type="button"
                className={`atype${items.length ? ' has-items' : ''}`}
                onClick={() => (latest ? setEditing(latest) : setEditing({ ...blankDrawing(projectId, t) }))}
              >
                <span className="atype__name">{t}</span>
                {latest ? (
                  <span className="atype__meta">
                    <StatusPill value={latest.status} tone={DRAWING_STATUS_TONE[latest.status]} />
                    <span className="amuted">
                      {latest.sheetNumber || '—'} · {latest.revision}
                    </span>
                  </span>
                ) : (
                  <span className="atype__add">
                    <Icon name="expand" size={14} /> Add
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </Card>

      <Card
        title={`Drawing register (${drawings.length})`}
        action={
          <div className="acard__actions">
            <Select
              id="drawing-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              options={['All', ...DRAWING_STATUS]}
            />
            <button
              type="button"
              className="abtn abtn--primary abtn--sm"
              onClick={() => setEditing(blankDrawing(projectId))}
            >
              <Icon name="ruler" size={15} />
              Add drawing
            </button>
          </div>
        }
        pad={false}
      >
        {shown.length === 0 ? (
          <EmptyState
            icon="ruler"
            title={drawings.length ? 'Nothing at that status' : 'No drawings issued yet'}
            text={
              drawings.length
                ? 'Pick a different status filter.'
                : 'Add the floor plan, elevation and structural sheets as they are issued.'
            }
            action={
              !drawings.length && (
                <button
                  type="button"
                  className="abtn abtn--primary"
                  onClick={() => setEditing(blankDrawing(projectId))}
                >
                  Add the first drawing
                </button>
              )
            }
          />
        ) : (
          <div className="atable-wrap">
            <table className="atable">
              <thead>
                <tr>
                  <th>Sheet</th>
                  <th>Type</th>
                  <th>Title</th>
                  <th>Rev</th>
                  <th>Scale</th>
                  <th>Drawn / Checked</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>File</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {shown.map((d) => (
                  <tr key={d.id}>
                    <td className="astrong">{d.sheetNumber || '—'}</td>
                    <td>{d.type}</td>
                    <td>
                      <button type="button" className="alink alink--strong" onClick={() => setEditing(d)}>
                        {d.title}
                      </button>
                      {d.notes && <div className="amuted aclip">{d.notes}</div>}
                    </td>
                    <td>{d.revision}</td>
                    <td className="amuted">{d.scale || '—'}</td>
                    <td className="amuted">
                      {d.drawnBy || '—'}
                      {d.checkedBy ? ` / ${d.checkedBy}` : ''}
                    </td>
                    <td>{d.drawingDate ? shortDate(d.drawingDate) : '—'}</td>
                    <td>
                      <StatusPill value={d.status} tone={DRAWING_STATUS_TONE[d.status]} />
                    </td>
                    <td>
                      {d.fileId ? (
                        <button type="button" className="abtn abtn--ghost abtn--sm" onClick={() => setView(d)}>
                          <Icon name="expand" size={14} />
                          {fileSize(d.fileSize)}
                        </button>
                      ) : (
                        <span className="amuted">—</span>
                      )}
                    </td>
                    <td className="num">
                      <button type="button" className="aicon-btn" onClick={() => setEditing(d)} aria-label="Edit drawing">
                        <Icon name="tools" size={15} />
                      </button>
                      <button
                        type="button"
                        className="aicon-btn adanger"
                        onClick={() => removeDrawing(d)}
                        aria-label="Delete drawing"
                      >
                        <Icon name="close" size={15} strokeWidth={2.2} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <DrawingModal
        drawing={editing}
        projectId={projectId}
        onClose={() => setEditing(null)}
        onDelete={removeDrawing}
      />
      <DrawingViewer drawing={view} onClose={() => setView(null)} />
    </div>
  )
}

/* ------------------------------------------------------- create / edit */
function DrawingModal({ drawing, projectId, onClose, onDelete }) {
  const open = Boolean(drawing)
  const form = useForm(drawing || blankDrawing(projectId), validateDrawing)
  const { values, errors, onChange, submit, setValues, set } = form
  const [seenId, setSeenId] = useState(null)

  if (open && seenId !== drawing.id) {
    setSeenId(drawing.id)
    setValues(drawing)
  }
  if (!open && seenId) setSeenId(null)

  const isNew = open && !store.find('drawings', drawing.id)

  const save = (v) => {
    store.upsert('drawings', { ...v, projectId })
    onClose()
  }

  /** Bump R0 → R1 → R2 … and drop the sheet back into review. */
  const bumpRevision = () => {
    const n = Number(String(values.revision).replace(/\D/g, '') || 0) + 1
    set({ revision: `R${n}`, status: 'For Review' })
  }

  return (
    <Modal
      open={open}
      wide
      title={isNew ? 'Add drawing' : `${values.type} — ${values.sheetNumber || 'no sheet no.'}`}
      onClose={onClose}
      footer={
        <>
          {!isNew && (
            <ConfirmButton
              label="Delete drawing"
              className="abtn abtn--ghost adanger"
              question={`Delete "${values.title}"? The attached file is removed too.`}
              onConfirm={() => {
                onDelete(values)
                onClose()
              }}
            />
          )}
          <span style={{ flex: 1 }} />
          <button type="button" className="abtn abtn--ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="drawing-form" className="abtn abtn--primary">
            {isNew ? 'Add drawing' : 'Save changes'}
          </button>
        </>
      }
    >
      <form id="drawing-form" className="agrid agrid--3" onSubmit={submit(save)} noValidate>
        <Field label="Drawing type" id="type" required error={errors.type} wide>
          <Select id="type" value={values.type} onChange={onChange} options={DRAWING_TYPES} />
        </Field>
        <Field label="Sheet number" id="sheetNumber" hint="e.g. S-04, A-04">
          <Text id="sheetNumber" value={values.sheetNumber} onChange={onChange} placeholder="S-04" />
        </Field>

        <Field label="Sheet title" id="title" required error={errors.title} wide>
          <Text id="title" value={values.title} onChange={onChange} placeholder="GF & FF Column Plan" />
        </Field>
        <Field label="Scale" id="scale">
          <Text id="scale" value={values.scale} onChange={onChange} placeholder="NTS" />
        </Field>

        <Field label="Revision" id="revision" required error={errors.revision}>
          <div className="arev">
            <Text id="revision" value={values.revision} onChange={onChange} placeholder="R0" />
            <button type="button" className="abtn abtn--ghost abtn--sm" onClick={bumpRevision} title="Issue next revision">
              <Icon name="arrow" size={14} />
              Next rev
            </button>
          </div>
        </Field>
        <Field label="Drawn by" id="drawnBy">
          <Text id="drawnBy" value={values.drawnBy} onChange={onChange} placeholder="Rahul Jain" />
        </Field>
        <Field label="Checked by" id="checkedBy">
          <Text id="checkedBy" value={values.checkedBy} onChange={onChange} placeholder="Husain" />
        </Field>

        <Field label="Drawing date" id="drawingDate">
          <Text id="drawingDate" type="date" value={values.drawingDate} onChange={onChange} />
        </Field>
        <Field label="Status" id="status" wide>
          <Select id="status" value={values.status} onChange={onChange} options={DRAWING_STATUS} />
        </Field>

        <Field label="Drawing file" id="file" wide hint="PDF or an exported image of the sheet">
          <FileField label="drawing" value={values} onChange={(meta) => set(meta)} />
        </Field>

        <Field label="Notes" id="notes" wide>
          <Textarea id="notes" value={values.notes} onChange={onChange} placeholder="Revision reason, comments from the client, site queries…" />
        </Field>
      </form>
    </Modal>
  )
}

/* ------------------------------------------------------------- viewer */
function DrawingViewer({ drawing, onClose }) {
  const url = useFileUrl(drawing?.fileId)
  if (!drawing) return null

  return (
    <Modal
      open
      wide
      title={`${drawing.sheetNumber ? `${drawing.sheetNumber} — ` : ''}${drawing.title} (${drawing.revision})`}
      onClose={onClose}
      footer={
        url && (
          <a className="abtn abtn--primary" href={url} download={drawing.fileName}>
            <Icon name="arrow" size={15} />
            Download {drawing.fileName}
          </a>
        )
      }
    >
      {!url ? (
        <p className="amuted">Loading the file…</p>
      ) : drawing.fileType?.startsWith('image/') ? (
        <img className="aviewer__img" src={url} alt={drawing.title} />
      ) : drawing.fileType === 'application/pdf' ? (
        <iframe className="aviewer__pdf" src={url} title={drawing.title} />
      ) : (
        <EmptyState icon="doc" title="Preview not available" text={`${drawing.fileName} — use the download button below.`} />
      )}
    </Modal>
  )
}
