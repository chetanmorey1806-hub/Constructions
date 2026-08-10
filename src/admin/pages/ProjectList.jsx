import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../../components/Icon.jsx'
import * as store from '../db/storage.js'
import { useCollection, useForm } from '../db/hooks.js'
import {
  CONSTRUCTION_TYPES,
  PROJECT_STATUS,
  PROJECT_STATUS_TONE,
  blankPlot,
  blankProject,
  plotAreaFromDims,
  shortDate,
  validateProject,
} from '../db/schema.js'
import {
  Card,
  EmptyState,
  Field,
  Modal,
  PageHead,
  SearchBox,
  Select,
  StatusPill,
  Text,
  Textarea,
  Toolbar,
} from '../components/ui.jsx'

export default function ProjectList() {
  const projects = useCollection('projects', { sort: (a, b) => b.createdAt.localeCompare(a.createdAt) })
  const customers = useCollection('customers')
  const drawings = useCollection('drawings')
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('All')
  const [adding, setAdding] = useState(false)

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase()
    return projects
      .filter((p) => status === 'All' || p.status === status)
      .filter((p) => {
        if (!term) return true
        const cust = customers.find((c) => c.id === p.customerId)?.name || ''
        return [p.name, p.siteAddress, cust].some((v) => String(v || '').toLowerCase().includes(term))
      })
      .map((p) => ({
        ...p,
        customer: customers.find((c) => c.id === p.customerId),
        drawingCount: drawings.filter((d) => d.projectId === p.id).length,
        approved: drawings.filter((d) => d.projectId === p.id && d.status === 'Approved').length,
      }))
  }, [projects, customers, drawings, q, status])

  const counts = useMemo(() => {
    const map = { All: projects.length }
    PROJECT_STATUS.forEach((s) => {
      map[s] = projects.filter((p) => p.status === s).length
    })
    return map
  }, [projects])

  return (
    <>
      <PageHead title="Projects" subtitle="Every house and building on the books">
        <button type="button" className="abtn abtn--primary" onClick={() => setAdding(true)}>
          <Icon name="building" size={16} />
          New construction project
        </button>
      </PageHead>

      <Toolbar>
        <SearchBox value={q} onChange={setQ} placeholder="Search project, site address or owner…" />
        <div className="achips">
          {['All', ...PROJECT_STATUS].map((s) => (
            <button
              key={s}
              type="button"
              className={`achip${status === s ? ' is-active' : ''}`}
              onClick={() => setStatus(s)}
            >
              {s}
              <span>{counts[s] ?? 0}</span>
            </button>
          ))}
        </div>
      </Toolbar>

      {rows.length === 0 ? (
        <Card>
          <EmptyState
            icon="building"
            title={projects.length ? 'Nothing matches those filters' : 'No projects yet'}
            text={
              projects.length
                ? 'Clear the search or pick a different status.'
                : 'Register a customer first, then create the project against them.'
            }
            action={
              !projects.length && (
                <button type="button" className="abtn abtn--primary" onClick={() => setAdding(true)}>
                  Create the first project
                </button>
              )
            }
          />
        </Card>
      ) : (
        <div className="acards">
          {rows.map((p) => (
            <Link key={p.id} to={`/admin/projects/${p.id}`} className="aproj">
              <div className="aproj__top">
                <StatusPill value={p.status} tone={PROJECT_STATUS_TONE[p.status]} />
                <span className="atag">{p.constructionType}</span>
              </div>
              <h3>{p.name}</h3>
              <p className="amuted aproj__addr">{p.siteAddress}</p>

              <dl className="aproj__facts">
                <div>
                  <dt>Owner</dt>
                  <dd>{p.customer?.name || <span className="amuted">Unassigned</span>}</dd>
                </div>
                <div>
                  <dt>Plot</dt>
                  <dd>
                    {p.plotArea ? `${p.plotArea} sq ft` : '—'}
                    {p.plotLength && p.plotWidth && (
                      <span className="amuted"> ({p.plotLength}×{p.plotWidth})</span>
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Built-up</dt>
                  <dd>{p.builtUpArea ? `${p.builtUpArea} sq ft` : '—'}</dd>
                </div>
                <div>
                  <dt>Floors</dt>
                  <dd>{p.floors}</dd>
                </div>
              </dl>

              <footer className="aproj__foot">
                <span>
                  <Icon name="calendar" size={14} />
                  {p.startDate ? shortDate(p.startDate) : 'Not started'} → {p.completionDate ? shortDate(p.completionDate) : 'TBC'}
                </span>
                <span>
                  <Icon name="ruler" size={14} />
                  {p.approved}/{p.drawingCount} drawings approved
                </span>
              </footer>
            </Link>
          ))}
        </div>
      )}

      <ProjectFormModal open={adding} onClose={() => setAdding(false)} customers={customers} />
    </>
  )
}

/* --------------------------------------------------------- create/edit */
export function ProjectFormModal({ open, onClose, project, customers, lockCustomer }) {
  const form = useForm(project || blankProject(lockCustomer || ''), validateProject)
  const { values, errors, onChange, submit, setValues, set } = form
  const editing = Boolean(project)

  const [seen, setSeen] = useState(false)
  if (open && !seen) {
    setSeen(true)
    setValues(project || blankProject(lockCustomer || ''))
  }
  if (!open && seen) setSeen(false)

  /** Typing length × width fills the plot area unless it was entered by hand. */
  const onDim = (e) => {
    const next = { ...values, [e.target.name]: e.target.value }
    const derived = plotAreaFromDims(next.plotLength, next.plotWidth)
    const wasDerived = !values.plotArea || values.plotArea === String(plotAreaFromDims(values.plotLength, values.plotWidth))
    set({ [e.target.name]: e.target.value, ...(derived && wasDerived ? { plotArea: String(derived) } : {}) })
  }

  const save = (v) => {
    if (editing) {
      store.update('projects', v.id, v)
    } else {
      store.insert('projects', v)
      // Module 3 record is created alongside so the Plot tab is ready to fill.
      store.insert('plots', { ...blankPlot(v.id), plotArea: v.plotArea, front: v.plotWidth, left: v.plotLength })
    }
    onClose(v)
  }

  return (
    <Modal
      open={open}
      wide
      title={editing ? 'Edit project' : 'Create new construction project'}
      onClose={() => onClose()}
      footer={
        <>
          <button type="button" className="abtn abtn--ghost" onClick={() => onClose()}>
            Cancel
          </button>
          <button type="submit" form="project-form" className="abtn abtn--primary">
            {editing ? 'Save changes' : 'Create project'}
          </button>
        </>
      }
    >
      <form id="project-form" className="agrid agrid--2" onSubmit={submit(save)} noValidate>
        <Field label="Customer / owner" id="customerId" required error={errors.customerId} wide>
          <Select
            id="customerId"
            value={values.customerId}
            onChange={onChange}
            disabled={Boolean(lockCustomer)}
            placeholder="Select the plot owner"
            options={customers.map((c) => ({ value: c.id, label: `${c.name} — ${c.mobile}` }))}
          />
        </Field>

        <Field label="Project name" id="name" required error={errors.name} wide>
          <Text id="name" value={values.name} onChange={onChange} placeholder="Proposed Residential Building — Rajanikanth" />
        </Field>

        <Field label="Site address" id="siteAddress" required error={errors.siteAddress} wide>
          <Text id="siteAddress" value={values.siteAddress} onChange={onChange} placeholder="Plot 41, Ring Road, Indore 452001" />
        </Field>

        <Field label="Plot length (ft)" id="plotLength">
          <Text id="plotLength" value={values.plotLength} onChange={onDim} inputMode="decimal" placeholder="60" />
        </Field>
        <Field label="Plot width (ft)" id="plotWidth">
          <Text id="plotWidth" value={values.plotWidth} onChange={onDim} inputMode="decimal" placeholder="39" />
        </Field>

        <Field label="Plot area (sq ft)" id="plotArea" error={errors.plotArea} hint="Filled from length × width, editable">
          <Text id="plotArea" value={values.plotArea} onChange={onChange} inputMode="decimal" />
        </Field>
        <Field label="Built-up area (sq ft)" id="builtUpArea" error={errors.builtUpArea}>
          <Text id="builtUpArea" value={values.builtUpArea} onChange={onChange} inputMode="decimal" placeholder="4100" />
        </Field>

        <Field label="Number of floors" id="floors" required error={errors.floors} hint="Ground counts as 1">
          <Text id="floors" value={values.floors} onChange={onChange} inputMode="numeric" />
        </Field>
        <Field label="Construction type" id="constructionType" error={errors.constructionType}>
          <Select id="constructionType" value={values.constructionType} onChange={onChange} options={CONSTRUCTION_TYPES} />
        </Field>

        <Field label="Start date" id="startDate">
          <Text id="startDate" type="date" value={values.startDate} onChange={onChange} />
        </Field>
        <Field label="Expected completion" id="completionDate" error={errors.completionDate}>
          <Text id="completionDate" type="date" value={values.completionDate} onChange={onChange} />
        </Field>

        <Field label="Project status" id="status" wide>
          <Select id="status" value={values.status} onChange={onChange} options={PROJECT_STATUS} />
        </Field>

        <Field label="Notes" id="notes" wide>
          <Textarea id="notes" value={values.notes} onChange={onChange} placeholder="Anything worth recording about the scope" />
        </Field>
      </form>
    </Modal>
  )
}
