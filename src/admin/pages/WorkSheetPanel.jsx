import { useMemo, useState } from 'react'
import Icon from '../../components/Icon.jsx'
import * as store from '../db/storage.js'
import { useCollection, useForm } from '../db/hooks.js'
import { inr, n } from '../db/schema.js'
import {
  WORK_SHEETS,
  WORK_STATUS,
  WORK_STATUS_TONE,
  blankWorkItem,
  completionPct,
  floorNames,
  sheetByKey,
  workConsumption,
  workLabour,
  workMaterial,
  workQuantity,
  workTotal,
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

/**
 * Modules 6–13. One measured work sheet per category — brickwork, plaster,
 * flooring, doors & windows, electrical, plumbing, waterproofing, painting.
 * Rows are grouped by location so an electrical sheet reads room by room.
 */
export default function WorkSheetPanel({ project }) {
  const projectId = project.id
  const [sheetKey, setSheetKey] = useState(WORK_SHEETS[0].key)
  const [editing, setEditing] = useState(null)

  const all = useCollection('workItems', { filter: (r) => r.projectId === projectId })
  const cfg = sheetByKey(sheetKey)
  const rows = useMemo(() => all.filter((r) => r.sheet === sheetKey), [all, sheetKey])

  const totals = useMemo(
    () => ({
      quantity: rows.reduce((t, r) => t + workQuantity(r), 0),
      material: rows.reduce((t, r) => t + workMaterial(r), 0),
      labour: rows.reduce((t, r) => t + workLabour(r), 0),
      total: rows.reduce((t, r) => t + workTotal(r), 0),
    }),
    [rows]
  )

  /** Consumption summed across every row, keyed by label. */
  const consumption = useMemo(() => {
    const map = new Map()
    rows.forEach((r) =>
      workConsumption(r).forEach((c) => {
        const prev = map.get(c.label)
        // "Warranty" and "Thickness" are properties, not quantities to add up.
        if (['Warranty', 'Thickness'].includes(c.label)) map.set(c.label, { ...c, value: c.value })
        else map.set(c.label, { ...c, value: +((prev?.value || 0) + Number(c.value || 0)).toFixed(1) })
      })
    )
    return [...map.values()].filter((c) => c.value > 0)
  }, [rows])

  const grouped = useMemo(() => {
    const map = new Map()
    rows.forEach((r) => {
      const key = r.location?.trim() || 'Unassigned'
      if (!map.has(key)) map.set(key, [])
      map.get(key).push(r)
    })
    return [...map.entries()].sort((a, b) => (a[0] === 'Unassigned' ? 1 : a[0].localeCompare(b[0])))
  }, [rows])

  const pct = completionPct(rows)

  return (
    <div className="astack">
      {/* -------------------------------------------- category switcher */}
      <div className="asegment" role="tablist" aria-label="Work category">
        {WORK_SHEETS.map((s) => {
          const count = all.filter((r) => r.sheet === s.key).length
          return (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={sheetKey === s.key}
              className={`aseg${sheetKey === s.key ? ' is-active' : ''}`}
              onClick={() => setSheetKey(s.key)}
            >
              <Icon name={s.icon} size={15} />
              {s.short}
              {count > 0 && <span className="aseg__n">{count}</span>}
            </button>
          )
        })}
      </div>

      <Card
        title={`${cfg.name} — module ${cfg.module}`}
        action={
          <button
            type="button"
            className="abtn abtn--primary abtn--sm"
            onClick={() => setEditing(blankWorkItem(projectId, sheetKey))}
          >
            <Icon name={cfg.icon} size={15} />
            Add entry
          </button>
        }
      >
        <div className="acost">
          <div>
            <span>Measured</span>
            <strong>
              {totals.quantity.toLocaleString('en-IN', { maximumFractionDigits: 1 })}{' '}
              <small className="amuted">{cfg.unit}</small>
            </strong>
          </div>
          <div>
            <span>Material</span>
            <strong>{inr(totals.material)}</strong>
          </div>
          <div>
            <span>Labour</span>
            <strong>{inr(totals.labour)}</strong>
          </div>
          <div>
            <span>Total</span>
            <strong className="apos">{inr(totals.total)}</strong>
          </div>
          <div>
            <span>Complete</span>
            <strong>{pct}%</strong>
          </div>
        </div>

        {rows.length > 0 && (
          <>
            <Progress value={pct} tone={pct === 100 ? 'green' : 'amber'} />
            {consumption.length > 0 && (
              <div className="aconsume">
                <span className="aconsume__label">Material consumption</span>
                {consumption.map((c) => (
                  <span key={c.label} className="aconsume__item">
                    <span className="aconsume__v">
                      <strong>{Number(c.value).toLocaleString('en-IN')}</strong> {c.unit}
                    </span>
                    <small>{c.label}</small>
                  </span>
                ))}
                <small className="aconsume__note">
                  Rule-of-thumb factors — check against your own mix design before ordering.
                </small>
              </div>
            )}
          </>
        )}
      </Card>

      <Card title={`Measurement sheet (${rows.length})`} pad={false}>
        {rows.length === 0 ? (
          <EmptyState
            icon={cfg.icon}
            title={`No ${cfg.short.toLowerCase()} entries`}
            text={`Measure each ${cfg.key === 'electrical' ? 'room' : 'item'} — the quantity, cost and material consumption are worked out for you.`}
            action={
              <button
                type="button"
                className="abtn abtn--primary"
                onClick={() => setEditing(blankWorkItem(projectId, sheetKey))}
              >
                Add the first entry
              </button>
            }
          />
        ) : (
          <div className="atable-wrap">
            <table className="atable">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Details</th>
                  <th className="num">Qty ({cfg.unit})</th>
                  <th className="num">Rate</th>
                  <th className="num">Labour</th>
                  <th className="num">Total</th>
                  <th>Status</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              {grouped.map(([location, list]) => (
                <tbody key={location}>
                  <tr className="agroup">
                    <td colSpan={2}>
                      {location}
                      <span className="atag">{list.length}</span>
                    </td>
                    <td className="num">
                      {list.reduce((t, r) => t + workQuantity(r), 0).toLocaleString('en-IN', { maximumFractionDigits: 1 })}
                    </td>
                    <td colSpan={2} />
                    <td className="num astrong">{inr(list.reduce((t, r) => t + workTotal(r), 0))}</td>
                    <td colSpan={2} />
                  </tr>
                  {list.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <button type="button" className="alink alink--strong" onClick={() => setEditing(r)}>
                          {r.type}
                        </button>
                      </td>
                      <td className="amuted">{describe(cfg, r)}</td>
                      <td className="num">
                        {workQuantity(r).toLocaleString('en-IN', { maximumFractionDigits: 1 })}
                      </td>
                      <td className="num">{r.rate ? inr(r.rate) : '—'}</td>
                      <td className="num">{r.labourRate ? inr(r.labourRate) : '—'}</td>
                      <td className="num astrong">{inr(workTotal(r))}</td>
                      <td>
                        <StatusPill value={r.status} tone={WORK_STATUS_TONE[r.status]} />
                      </td>
                      <td className="num">
                        <button type="button" className="aicon-btn" onClick={() => setEditing(r)} aria-label="Edit">
                          <Icon name="tools" size={15} />
                        </button>
                        <button
                          type="button"
                          className="aicon-btn adanger"
                          onClick={() => store.remove('workItems', r.id)}
                          aria-label="Delete"
                        >
                          <Icon name="close" size={15} strokeWidth={2.2} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              ))}
              <tfoot>
                <tr>
                  <td colSpan={2}>Total</td>
                  <td className="num astrong">
                    {totals.quantity.toLocaleString('en-IN', { maximumFractionDigits: 1 })}
                  </td>
                  <td colSpan={2} />
                  <td className="num astrong">{inr(totals.total)}</td>
                  <td colSpan={2} />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </Card>

      <WorkModal row={editing} project={project} onClose={() => setEditing(null)} />
    </div>
  )
}

/** One-line summary of the dimensions actually entered. */
function describe(cfg, r) {
  const bits = []
  if (r.floor) bits.push(r.floor)
  if (cfg.key === 'brickwork') {
    bits.push(`${r.length || '?'} × ${r.height || '?'} ft`, `${r.thickness || '?'}"`, r.material)
    const ded = cfg.deduction(r)
    if (ded > 0) bits.push(`less ${ded.toFixed(0)} sq ft openings`)
  } else if (cfg.key === 'flooring') {
    bits.push(`${r.length || '?'} × ${r.width || '?'} ft`, r.tileSize)
  } else if (cfg.key === 'doors') {
    bits.push(`${r.count || 0} nos`, r.width && r.height ? `${r.width} × ${r.height} ft` : '', r.material)
  } else if (cfg.key === 'electrical') {
    bits.push(`${r.count || 0} nos`, r.material)
  } else if (cfg.key === 'plumbing') {
    bits.push(r.measureBy === 'Running feet' ? `${r.length || 0} rft` : `${r.count || 0} nos`, r.pipeSize)
  } else if (cfg.key === 'waterproofing') {
    bits.push(`${r.length || '?'} × ${r.width || '?'} ft`, r.chemical)
  } else {
    bits.push(`${r.length || '?'} × ${r.height || '?'} ft`, r.brand || r.surface)
  }
  return bits.filter(Boolean).join(' · ')
}

/* --------------------------------------------------------------- modal */
function WorkModal({ row, project, onClose }) {
  const open = Boolean(row)
  const cfg = open ? sheetByKey(row.sheet) : null
  const { values, errors, onChange, submit, setValues } = useForm(row || {}, (v) => validate(cfg, v))
  const [seenId, setSeenId] = useState(null)

  if (open && seenId !== row.id) {
    setSeenId(row.id)
    setValues(row)
  }
  if (!open && seenId) setSeenId(null)
  if (!open) return null

  const isNew = !store.find('workItems', row.id)
  const qty = workQuantity(values)
  const floors = floorNames(project.floors)

  return (
    <Modal
      open
      wide
      title={`${isNew ? 'Add' : 'Edit'} — ${cfg.name}`}
      onClose={onClose}
      footer={
        <>
          {!isNew && (
            <ConfirmButton
              label="Delete"
              className="abtn abtn--ghost adanger"
              question="Remove this measurement?"
              onConfirm={() => {
                store.remove('workItems', values.id)
                onClose()
              }}
            />
          )}
          <span className="amodal__total">
            {qty.toLocaleString('en-IN', { maximumFractionDigits: 1 })} {cfg.unit} ·{' '}
            <strong>{inr(workTotal(values))}</strong>
          </span>
          <button type="button" className="abtn abtn--ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="work-form" className="abtn abtn--primary">
            {isNew ? 'Add entry' : 'Save changes'}
          </button>
        </>
      }
    >
      <form
        id="work-form"
        className="agrid agrid--3"
        onSubmit={submit((v) => {
          store.upsert('workItems', { ...v, projectId: project.id })
          onClose()
        })}
        noValidate
      >
        <Field label="Work type" id="type" required error={errors.type}>
          <Select id="type" value={values.type} onChange={onChange} options={cfg.types} />
        </Field>
        <Field
          label={cfg.roomwise ? 'Room' : 'Location'}
          id="location"
          hint={cfg.roomwise ? 'Groups the sheet room by room' : 'Room, wall or area'}
        >
          <Text id="location" value={values.location || ''} onChange={onChange} placeholder={cfg.roomwise ? 'Bedroom 1' : 'North wall'} />
        </Field>
        <Field label="Floor" id="floor">
          <Select id="floor" value={values.floor || ''} onChange={onChange} placeholder="Not specified" options={floors} />
        </Field>

        {cfg.fields.map((f) => (
          <Field key={f.id} label={f.label} id={f.id} required={f.required} error={errors[f.id]} hint={f.hint}>
            {f.type === 'select' ? (
              <Select id={f.id} value={values[f.id] ?? f.options[0]} onChange={onChange} options={f.options} />
            ) : (
              <Text
                id={f.id}
                value={values[f.id] ?? ''}
                onChange={onChange}
                placeholder={f.placeholder}
                inputMode={f.type === 'num' ? 'decimal' : undefined}
              />
            )}
          </Field>
        ))}

        <Field label={`Material rate (₹ per ${cfg.unit.toLowerCase()})`} id="rate">
          <Text id="rate" value={values.rate || ''} onChange={onChange} inputMode="decimal" placeholder="150" />
        </Field>
        <Field label={`Labour rate (₹ per ${cfg.unit.toLowerCase()})`} id="labourRate">
          <Text id="labourRate" value={values.labourRate || ''} onChange={onChange} inputMode="decimal" placeholder="45" />
        </Field>
        <Field label="Status" id="status">
          <Select id="status" value={values.status} onChange={onChange} options={WORK_STATUS} />
        </Field>

        <div className="aworkout">
          <div>
            <span>Quantity</span>
            <strong>
              {qty.toLocaleString('en-IN', { maximumFractionDigits: 1 })} {cfg.unit}
            </strong>
          </div>
          {cfg.key === 'brickwork' && (
            <div>
              <span>Gross − openings</span>
              <strong>
                {cfg.gross(values).toFixed(0)} − {cfg.deduction(values).toFixed(0)} sq ft
              </strong>
            </div>
          )}
          <div>
            <span>Material</span>
            <strong>{inr(workMaterial(values))}</strong>
          </div>
          <div>
            <span>Labour</span>
            <strong>{inr(workLabour(values))}</strong>
          </div>
          <div>
            <span>Total</span>
            <strong className="apos">{inr(workTotal(values))}</strong>
          </div>
          {workConsumption(values).map((c) => (
            <div key={c.label}>
              <span>{c.label}</span>
              <strong>
                {Number(c.value).toLocaleString('en-IN')} {c.unit}
              </strong>
            </div>
          ))}
        </div>

        <Field label="Remarks" id="remarks" wide>
          <Textarea id="remarks" value={values.remarks || ''} onChange={onChange} />
        </Field>
      </form>
    </Modal>
  )
}

function validate(cfg, v) {
  const e = {}
  if (!cfg.types.includes(v.type)) e.type = 'Choose a work type'
  cfg.fields.forEach((f) => {
    if (f.required && (!String(v[f.id] ?? '').trim() || n(v[f.id]) <= 0))
      e[f.id] = `${f.label} is required`
  })
  if (!e.type && workQuantity(v) <= 0 && !Object.keys(e).length)
    e[cfg.fields.find((f) => f.required)?.id ?? 'type'] = 'Enter dimensions that give a quantity above zero'
  return e
}
