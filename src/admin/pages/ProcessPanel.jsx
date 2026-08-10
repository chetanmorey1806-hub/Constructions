import { useMemo, useState } from 'react'
import Icon from '../../components/Icon.jsx'
import * as store from '../db/storage.js'
import { useCollection, useForm } from '../db/hooks.js'
import { shortDate } from '../db/schema.js'
import {
  CONSTRUCTION_STAGES,
  RCC_ELEMENTS,
  WORK_STATUS,
  WORK_STATUS_TONE,
  blankActivity,
  blankRccWork,
  completionPct,
  floorNames,
} from '../db/works.js'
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

const today = () => new Date().toISOString().slice(0, 10)
const NEXT = { 'Not started': 'In progress', 'In progress': 'Done', Done: 'On hold', 'On hold': 'Not started' }

/**
 * Module 5 — Construction Process. The main execution module.
 * Four stages, each a checklist of activities; the RCC stage additionally
 * tracks Columns / Beams / Slab floor by floor.
 */
export default function ProcessPanel({ project }) {
  const projectId = project.id
  const activities = useCollection('activities', {
    filter: (a) => a.projectId === projectId,
    sort: (a, b) => a.order - b.order,
  })
  const rccWorks = useCollection('rccWorks', {
    filter: (r) => r.projectId === projectId,
    sort: (a, b) => a.order - b.order,
  })
  const [editing, setEditing] = useState(null)
  const [openStage, setOpenStage] = useState(CONSTRUCTION_STAGES[0].key)

  const floors = useMemo(() => floorNames(project.floors), [project.floors])
  const started = activities.length > 0 || rccWorks.length > 0

  const setUp = () => {
    CONSTRUCTION_STAGES.forEach((stage, si) =>
      stage.activities.forEach((name, ai) =>
        store.insert('activities', blankActivity(projectId, stage.key, name, si * 100 + ai))
      )
    )
    floors.forEach((floor, fi) =>
      RCC_ELEMENTS.forEach((el, ei) => store.insert('rccWorks', blankRccWork(projectId, floor, el, fi * 10 + ei)))
    )
  }

  const stageRows = (key) => activities.filter((a) => a.stageKey === key)

  const overall = completionPct([...activities, ...rccWorks], () => 1)

  const cycle = (collection, row) => {
    const status = NEXT[row.status]
    const patch = { status }
    if (collection === 'activities') {
      if (status === 'In progress' && !row.startDate) patch.startDate = today()
      if (status === 'Done' && !row.endDate) patch.endDate = today()
    } else if (status === 'Done' && !row.castDate) patch.castDate = today()
    store.update(collection, row.id, patch)
  }

  if (!started) {
    return (
      <Card>
        <EmptyState
          icon="layers"
          title="Construction process not set up"
          text={`Creates the four stages with all their activities, plus floor-wise RCC tracking for ${floors.length} floor${floors.length > 1 ? 's' : ''} (${floors.join(', ')}).`}
          action={
            <button type="button" className="abtn abtn--primary" onClick={setUp}>
              <Icon name="check" size={16} strokeWidth={2.6} />
              Set up the construction process
            </button>
          }
        />
      </Card>
    )
  }

  return (
    <div className="astack">
      <Card title="Process completion">
        <div className="aschedule">
          <div>
            <span className="amuted">
              {[...activities, ...rccWorks].filter((r) => r.status === 'Done').length} of{' '}
              {activities.length + rccWorks.length} items done
            </span>
            <strong>{overall}%</strong>
          </div>
          <Progress value={overall} tone={overall === 100 ? 'green' : 'amber'} />
        </div>

        <ul className="aprogbars" style={{ marginTop: 18 }}>
          {CONSTRUCTION_STAGES.map((s) => {
            const rows = s.key === 'rcc' ? [...stageRows(s.key), ...rccWorks] : stageRows(s.key)
            const pct = completionPct(rows, () => 1)
            return (
              <li key={s.key}>
                <span className="aprogbars__name">
                  <Icon name={s.icon} size={15} />
                  {s.name}
                </span>
                <Progress value={pct} tone={pct === 100 ? 'green' : pct === 0 ? 'red' : 'amber'} />
                <span className="aprogbars__pct">{pct}%</span>
                <span className="aprogbars__n amuted">{rows.length} items</span>
              </li>
            )
          })}
        </ul>
      </Card>

      {CONSTRUCTION_STAGES.map((stage, si) => {
        const rows = stageRows(stage.key)
        const isOpen = openStage === stage.key
        const rccRows = stage.floorwise ? rccWorks : []
        const pct = completionPct([...rows, ...rccRows], () => 1)

        return (
          <Card
            key={stage.key}
            title={`Stage ${si + 1} — ${stage.name}`}
            action={
              <div className="acard__actions">
                <span className="amuted">{pct}% complete</span>
                <button
                  type="button"
                  className="abtn abtn--ghost abtn--sm"
                  onClick={() => setOpenStage(isOpen ? '' : stage.key)}
                  aria-expanded={isOpen}
                >
                  {isOpen ? 'Collapse' : 'Expand'}
                </button>
                <button
                  type="button"
                  className="abtn abtn--primary abtn--sm"
                  onClick={() =>
                    setEditing({ kind: 'activity', row: blankActivity(projectId, stage.key, '', si * 100 + rows.length) })
                  }
                >
                  Add activity
                </button>
              </div>
            }
            pad={false}
          >
            {!isOpen ? (
              <div style={{ padding: '12px 18px' }}>
                <Progress value={pct} tone={pct === 100 ? 'green' : 'amber'} />
              </div>
            ) : (
              <>
                <ul className="achecks">
                  {rows.map((a) => (
                    <li key={a.id} className={`acheck is-${a.status.replace(/\s/g, '-').toLowerCase()}`}>
                      <button
                        type="button"
                        className="acheck__box"
                        onClick={() => cycle('activities', a)}
                        title={`${a.status} — click to advance`}
                        aria-label={`${a.name}: ${a.status}`}
                      >
                        {a.status === 'Done' ? (
                          <Icon name="check" size={14} strokeWidth={3} />
                        ) : a.status === 'In progress' ? (
                          <span className="acheck__half" />
                        ) : a.status === 'On hold' ? (
                          <span className="acheck__hold" />
                        ) : null}
                      </button>
                      <button type="button" className="acheck__name alink" onClick={() => setEditing({ kind: 'activity', row: a })}>
                        {a.name}
                      </button>
                      <StatusPill value={a.status} tone={WORK_STATUS_TONE[a.status]} />
                      <span className="acheck__dates amuted">
                        {a.startDate ? shortDate(a.startDate) : '—'} → {a.endDate ? shortDate(a.endDate) : '—'}
                      </span>
                      <button
                        type="button"
                        className="aicon-btn adanger"
                        onClick={() => store.remove('activities', a.id)}
                        aria-label="Delete activity"
                      >
                        <Icon name="close" size={14} strokeWidth={2.2} />
                      </button>
                    </li>
                  ))}
                </ul>

                {stage.floorwise && (
                  <div className="afloors">
                    <div className="afloors__head">
                      <h3>Floor-wise RCC</h3>
                      <span className="amuted">Click a cell to advance its status</span>
                    </div>
                    <div className="atable-wrap">
                      <table className="atable afloors__table">
                        <thead>
                          <tr>
                            <th>Floor</th>
                            {RCC_ELEMENTS.map((e) => (
                              <th key={e}>{e}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {floors.map((floor) => (
                            <tr key={floor}>
                              <td className="astrong">{floor}</td>
                              {RCC_ELEMENTS.map((el) => {
                                const cell = rccWorks.find((r) => r.floor === floor && r.element === el)
                                if (!cell)
                                  return (
                                    <td key={el}>
                                      <button
                                        type="button"
                                        className="acell acell--add"
                                        onClick={() =>
                                          store.insert(
                                            'rccWorks',
                                            blankRccWork(projectId, floor, el, floors.indexOf(floor) * 10)
                                          )
                                        }
                                      >
                                        <Icon name="expand" size={13} /> Add
                                      </button>
                                    </td>
                                  )
                                return (
                                  <td key={el}>
                                    <button
                                      type="button"
                                      className={`acell acell--${cell.status.replace(/\s/g, '-').toLowerCase()}`}
                                      onClick={() => cycle('rccWorks', cell)}
                                      onContextMenu={(e) => {
                                        e.preventDefault()
                                        setEditing({ kind: 'rcc', row: cell })
                                      }}
                                      title={`${cell.status} — click to advance, right-click for details`}
                                    >
                                      <strong>{cell.status}</strong>
                                      {cell.castDate && <small>{shortDate(cell.castDate)}</small>}
                                      {(cell.concreteCuFt || cell.steelKg) && (
                                        <small>
                                          {cell.concreteCuFt ? `${cell.concreteCuFt} cft` : ''}
                                          {cell.concreteCuFt && cell.steelKg ? ' · ' : ''}
                                          {cell.steelKg ? `${cell.steelKg} kg` : ''}
                                        </small>
                                      )}
                                    </button>
                                  </td>
                                )
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </>
            )}
          </Card>
        )
      })}

      <ActivityModal editing={editing} projectId={projectId} floors={floors} onClose={() => setEditing(null)} />
    </div>
  )
}

/* --------------------------------------------------------------- modal */
function ActivityModal({ editing, projectId, floors, onClose }) {
  const open = Boolean(editing)
  const isRcc = editing?.kind === 'rcc'
  const collection = isRcc ? 'rccWorks' : 'activities'
  const { values, errors, onChange, submit, setValues } = useForm(editing?.row || {}, (v) => {
    const e = {}
    if (!isRcc && !String(v.name || '').trim()) e.name = 'Activity name is required'
    return e
  })
  const [seenId, setSeenId] = useState(null)

  if (open && seenId !== editing.row.id) {
    setSeenId(editing.row.id)
    setValues(editing.row)
  }
  if (!open && seenId) setSeenId(null)
  if (!open) return null

  const isNew = !store.find(collection, editing.row.id)

  return (
    <Modal
      open
      wide
      title={isRcc ? `${values.floor} — ${values.element}` : isNew ? 'Add activity' : values.name}
      onClose={onClose}
      footer={
        <>
          {!isNew && (
            <ConfirmButton
              label="Delete"
              className="abtn abtn--ghost adanger"
              question="Remove this item from the process?"
              onConfirm={() => {
                store.remove(collection, values.id)
                onClose()
              }}
            />
          )}
          <span style={{ flex: 1 }} />
          <button type="button" className="abtn abtn--ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="act-form" className="abtn abtn--primary">
            {isNew ? 'Add' : 'Save changes'}
          </button>
        </>
      }
    >
      <form
        id="act-form"
        className="agrid agrid--2"
        onSubmit={submit((v) => {
          store.upsert(collection, { ...v, projectId })
          onClose()
        })}
        noValidate
      >
        {isRcc ? (
          <>
            <Field label="Floor" id="floor">
              <Select id="floor" value={values.floor} onChange={onChange} options={floors} />
            </Field>
            <Field label="Element" id="element">
              <Select id="element" value={values.element} onChange={onChange} options={RCC_ELEMENTS} />
            </Field>
            <Field label="Cast date" id="castDate">
              <Text id="castDate" type="date" value={values.castDate || ''} onChange={onChange} />
            </Field>
            <Field label="Status" id="status">
              <Select id="status" value={values.status} onChange={onChange} options={WORK_STATUS} />
            </Field>
            <Field label="Concrete (cu ft)" id="concreteCuFt">
              <Text id="concreteCuFt" value={values.concreteCuFt || ''} onChange={onChange} inputMode="decimal" placeholder="420" />
            </Field>
            <Field label="Steel (kg)" id="steelKg">
              <Text id="steelKg" value={values.steelKg || ''} onChange={onChange} inputMode="decimal" placeholder="3800" />
            </Field>
          </>
        ) : (
          <>
            <Field label="Activity" id="name" required error={errors.name} wide>
              <Text id="name" value={values.name || ''} onChange={onChange} placeholder="Footing Concrete" />
            </Field>
            <Field label="Start date" id="startDate">
              <Text id="startDate" type="date" value={values.startDate || ''} onChange={onChange} />
            </Field>
            <Field label="End date" id="endDate">
              <Text id="endDate" type="date" value={values.endDate || ''} onChange={onChange} />
            </Field>
            <Field label="Status" id="status" wide>
              <Select id="status" value={values.status} onChange={onChange} options={WORK_STATUS} />
            </Field>
          </>
        )}
        <Field label="Remarks" id="remarks" wide>
          <Textarea id="remarks" value={values.remarks || ''} onChange={onChange} />
        </Field>
      </form>
    </Modal>
  )
}
