import { useEffect, useState } from 'react'
import Icon from '../../components/Icon.jsx'
import * as store from '../db/storage.js'
import { deleteFiles } from '../db/files.js'
import { useCollection, useFileUrl, useForm } from '../db/hooks.js'
import {
  DIRECTIONS,
  LAND_DOC_TYPES,
  blankPlot,
  fileSize,
  nowISO,
  shortDate,
  validatePlot,
} from '../db/schema.js'
import { Card, EmptyState, Field, Select, Text, Textarea } from '../components/ui.jsx'
import OpenFile from '../components/OpenFile.jsx'
import { DocumentModal } from './CustomerDetail.jsx'

/** Module 3 — plot dimensions, road, direction, land documents and site photos. */
export default function PlotPanel({ projectId }) {
  const plots = useCollection('plots', { filter: (p) => p.projectId === projectId })
  const documents = useCollection('documents', {
    filter: (d) => d.ownerType === 'plot' && d.ownerId === projectId,
  })

  const existing = plots[0]
  const form = useForm(existing || blankPlot(projectId), validatePlot)
  const { values, errors, onChange, submit, setValues } = form
  const [saved, setSaved] = useState(false)
  const [docOpen, setDocOpen] = useState(false)

  // Adopt the stored record once it loads (or when switching project).
  useEffect(() => {
    setValues(existing || blankPlot(projectId))
  }, [existing?.id, projectId]) // eslint-disable-line react-hooks/exhaustive-deps

  const save = (v) => {
    store.upsert('plots', { ...v, projectId, updatedAt: nowISO() })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const photos = documents.filter((d) => d.fileType?.startsWith('image/'))
  const papers = documents.filter((d) => !d.fileType?.startsWith('image/'))

  const removeDoc = async (doc) => {
    await deleteFiles([doc.fileId])
    store.remove('documents', doc.id)
  }

  return (
    <div className="agrid agrid--sidebar">
      <div className="astack">
        <Card
          title="Plot information"
          action={saved && <span className="asaved"><Icon name="check" size={14} strokeWidth={3} /> Saved</span>}
        >
          <form className="agrid agrid--3" onSubmit={submit(save)} noValidate>
            <Field label="Survey / Gat number" id="surveyNumber" wide>
              <Text id="surveyNumber" value={values.surveyNumber} onChange={onChange} placeholder="Gat No. 214/2B" />
            </Field>
            <Field label="Plot area (sq ft)" id="plotArea" error={errors.plotArea}>
              <Text id="plotArea" value={values.plotArea} onChange={onChange} inputMode="decimal" />
            </Field>

            <Field label="Front (ft)" id="front" error={errors.front}>
              <Text id="front" value={values.front} onChange={onChange} inputMode="decimal" placeholder="39" />
            </Field>
            <Field label="Back (ft)" id="back" error={errors.back}>
              <Text id="back" value={values.back} onChange={onChange} inputMode="decimal" placeholder="39" />
            </Field>
            <Field label="Left (ft)" id="left" error={errors.left}>
              <Text id="left" value={values.left} onChange={onChange} inputMode="decimal" placeholder="60" />
            </Field>

            <Field label="Right (ft)" id="right" error={errors.right}>
              <Text id="right" value={values.right} onChange={onChange} inputMode="decimal" placeholder="60" />
            </Field>
            <Field label="Road width (ft)" id="roadWidth" error={errors.roadWidth}>
              <Text id="roadWidth" value={values.roadWidth} onChange={onChange} inputMode="decimal" placeholder="30" />
            </Field>
            <Field label="Facing direction" id="direction">
              <Select id="direction" value={values.direction} onChange={onChange} options={DIRECTIONS} />
            </Field>

            <Field label="Site location" id="locationText" wide hint="Landmark or locality description">
              <Text id="locationText" value={values.locationText} onChange={onChange} placeholder="Ring Road, opposite Sneh Nagar garden" />
            </Field>
            <Field label="Latitude" id="latitude" error={errors.latitude}>
              <Text id="latitude" value={values.latitude} onChange={onChange} placeholder="22.7196" inputMode="decimal" />
            </Field>
            <Field label="Longitude" id="longitude" error={errors.longitude}>
              <Text id="longitude" value={values.longitude} onChange={onChange} placeholder="75.8577" inputMode="decimal" />
            </Field>

            <Field label="Notes" id="notes" wide>
              <Textarea id="notes" value={values.notes} onChange={onChange} placeholder="Access, boundary conditions, existing structures…" />
            </Field>

            <div className="aform-actions">
              <button type="submit" className="abtn abtn--primary">
                Save plot details
              </button>
              {existing && <span className="amuted">Last updated {shortDate(existing.updatedAt)}</span>}
            </div>
          </form>
        </Card>

        {/* --------------------------------------------------- documents */}
        <Card
          title={`Land documents (${papers.length})`}
          action={
            <button type="button" className="abtn abtn--primary abtn--sm" onClick={() => setDocOpen(true)}>
              Upload document
            </button>
          }
          pad={false}
        >
          {papers.length === 0 ? (
            <EmptyState icon="doc" title="No land documents" text="7/12 extract, sale deed, property card, NA order or layout approval." />
          ) : (
            <ul className="adoclist">
              {papers.map((d) => (
                <li key={d.id}>
                  <span className="adoclist__icon">
                    <Icon name="doc" size={18} />
                  </span>
                  <div>
                    <strong>{d.title || d.fileName}</strong>
                    <span className="amuted">
                      {d.category} · {fileSize(d.fileSize)} · {shortDate(d.uploadedAt)}
                    </span>
                  </div>
                  <div className="adoclist__acts">
                    <OpenFile fileId={d.fileId} fileName={d.fileName} fileType={d.fileType} />
                    <button type="button" className="aicon-btn adanger" onClick={() => removeDoc(d)} aria-label="Delete">
                      <Icon name="close" size={15} strokeWidth={2.2} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* ------------------------------------------------- site photos */}
        <Card
          title={`Site photos (${photos.length})`}
          action={
            <button type="button" className="abtn abtn--ghost abtn--sm" onClick={() => setDocOpen(true)}>
              Add photo
            </button>
          }
        >
          {photos.length === 0 ? (
            <EmptyState icon="pin" title="No site photos" text="Upload photos of the plot, boundaries and road approach." />
          ) : (
            <div className="aphotos">
              {photos.map((p) => (
                <Photo key={p.id} doc={p} onDelete={() => removeDoc(p)} />
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* ------------------------------------------------------- summary */}
      <div className="astack">
        <Card title="Plot summary">
          <PlotDiagram values={values} />
          <dl className="adl" style={{ marginTop: 16 }}>
            <dt>Survey no.</dt>
            <dd>{values.surveyNumber || '—'}</dd>
            <dt>Area</dt>
            <dd>{values.plotArea ? `${values.plotArea} sq ft` : '—'}</dd>
            <dt>Road width</dt>
            <dd>{values.roadWidth ? `${values.roadWidth} ft` : '—'}</dd>
            <dt>Facing</dt>
            <dd>{values.direction}</dd>
          </dl>
          {values.latitude && values.longitude && (
            <a
              className="abtn abtn--ghost abtn--sm"
              style={{ marginTop: 12 }}
              href={`https://www.google.com/maps/search/?api=1&query=${values.latitude},${values.longitude}`}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="pin" size={14} />
              Open location in Maps
            </a>
          )}
        </Card>
      </div>

      <DocumentModal
        open={docOpen}
        onClose={() => setDocOpen(false)}
        ownerType="plot"
        ownerId={projectId}
        categories={[...LAND_DOC_TYPES, 'Site Photo']}
      />
    </div>
  )
}

/* -------------------------------------------------------------- pieces */
function PlotDiagram({ values }) {
  const { front, back, left, right, roadWidth, direction } = values
  const dim = (v) => (v ? `${v}'` : '—')

  return (
    <div className="aplot">
      <span className="aplot__edge aplot__edge--top">{dim(back)}</span>
      <span className="aplot__edge aplot__edge--left">{dim(left)}</span>
      <div className="aplot__box">
        <Icon name="home" size={26} />
        <span>{values.plotArea ? `${values.plotArea} sq ft` : 'Plot'}</span>
        <small>{direction} facing</small>
      </div>
      <span className="aplot__edge aplot__edge--right">{dim(right)}</span>
      <span className="aplot__edge aplot__edge--bottom">{dim(front)}</span>
      <div className="aplot__road">
        <span>Road {roadWidth ? `${roadWidth}'` : ''}</span>
      </div>
    </div>
  )
}

function Photo({ doc, onDelete }) {
  const url = useFileUrl(doc.fileId)
  return (
    <figure className="aphoto">
      {url ? <img src={url} alt={doc.title || doc.fileName} /> : <div className="aphoto__ph" />}
      <figcaption>
        <span title={doc.title || doc.fileName}>{doc.title || doc.fileName}</span>
        <button type="button" className="aicon-btn adanger" onClick={onDelete} aria-label="Delete photo">
          <Icon name="close" size={14} strokeWidth={2.4} />
        </button>
      </figcaption>
    </figure>
  )
}

