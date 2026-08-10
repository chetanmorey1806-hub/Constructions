import { useMemo, useState } from 'react'
import Icon from '../../components/Icon.jsx'
import * as store from '../db/storage.js'
import { useCollection, useForm } from '../db/hooks.js'
import {
  MATERIALS,
  TRADES,
  UNITS,
  blankLabour,
  blankMaterial,
  inr,
  labourAmount,
  materialAmount,
  n,
  shortDate,
  sumBy,
  validateLabour,
  validateMaterial,
} from '../db/schema.js'
import {
  Card,
  ConfirmButton,
  EmptyState,
  Field,
  Modal,
  SearchBox,
  Select,
  Text,
  Textarea,
  Toolbar,
} from '../components/ui.jsx'

/* ============================================================ module 6 */
export function MaterialPanel({ projectId }) {
  const rows = useCollection('materials', {
    filter: (r) => r.projectId === projectId,
    sort: (a, b) => b.date.localeCompare(a.date),
  })
  const [editing, setEditing] = useState(null)
  const [q, setQ] = useState('')

  const shown = useMemo(() => {
    const t = q.trim().toLowerCase()
    return t
      ? rows.filter((r) =>
          [r.material, r.supplier, r.billNumber].some((v) => String(v || '').toLowerCase().includes(t))
        )
      : rows
  }, [rows, q])

  const total = sumBy(rows, materialAmount)

  /** Spend grouped by material, biggest first — where the money actually went. */
  const byMaterial = useMemo(() => {
    const map = new Map()
    rows.forEach((r) => map.set(r.material, (map.get(r.material) || 0) + materialAmount(r)))
    return [...map.entries()].sort((a, b) => b[1] - a[1])
  }, [rows])

  return (
    <div className="astack">
      <Card title={`Material spend — ${inr(total)}`}>
        {byMaterial.length === 0 ? (
          <p className="amuted" style={{ margin: 0 }}>
            No purchases recorded yet.
          </p>
        ) : (
          <ul className="abreak">
            {byMaterial.map(([name, amt]) => (
              <li key={name}>
                <span>{name}</span>
                <div className="abreak__bar">
                  <div style={{ width: `${total ? (amt / total) * 100 : 0}%` }} />
                </div>
                <strong>{inr(amt)}</strong>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card
        title={`Purchases (${rows.length})`}
        action={
          <button
            type="button"
            className="abtn abtn--primary abtn--sm"
            onClick={() => setEditing(blankMaterial(projectId))}
          >
            <Icon name="layers" size={15} />
            Record purchase
          </button>
        }
        pad={false}
      >
        <div style={{ padding: '12px 18px 0' }}>
          <Toolbar>
            <SearchBox value={q} onChange={setQ} placeholder="Search material, supplier or bill no.…" />
          </Toolbar>
        </div>

        {shown.length === 0 ? (
          <EmptyState
            icon="layers"
            title={rows.length ? 'Nothing matches that search' : 'No material purchases'}
            text={
              rows.length
                ? 'Try a different material or supplier.'
                : 'Log cement, steel, sand and everything else bought for this site.'
            }
          />
        ) : (
          <div className="atable-wrap">
            <table className="atable">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Material</th>
                  <th>Supplier</th>
                  <th>Bill no.</th>
                  <th className="num">Qty</th>
                  <th className="num">Rate</th>
                  <th className="num">Amount</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {shown.map((r) => (
                  <tr key={r.id}>
                    <td>{shortDate(r.date)}</td>
                    <td>
                      <button type="button" className="alink alink--strong" onClick={() => setEditing(r)}>
                        {r.material}
                      </button>
                    </td>
                    <td className="amuted">{r.supplier || '—'}</td>
                    <td className="amuted">{r.billNumber || '—'}</td>
                    <td className="num">
                      {n(r.quantity).toLocaleString('en-IN')} <span className="amuted">{r.unit}</span>
                    </td>
                    <td className="num">{inr(r.rate)}</td>
                    <td className="num astrong">{inr(materialAmount(r))}</td>
                    <td className="num">
                      <button type="button" className="aicon-btn" onClick={() => setEditing(r)} aria-label="Edit">
                        <Icon name="tools" size={15} />
                      </button>
                      <button
                        type="button"
                        className="aicon-btn adanger"
                        onClick={() => store.remove('materials', r.id)}
                        aria-label="Delete"
                      >
                        <Icon name="close" size={15} strokeWidth={2.2} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={6}>Total material cost</td>
                  <td className="num astrong">{inr(total)}</td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </Card>

      <MaterialModal row={editing} projectId={projectId} onClose={() => setEditing(null)} />
    </div>
  )
}

function MaterialModal({ row, projectId, onClose }) {
  const open = Boolean(row)
  const { values, errors, onChange, submit, setValues } = useForm(
    row || blankMaterial(projectId),
    validateMaterial
  )
  const [seenId, setSeenId] = useState(null)
  if (open && seenId !== row.id) {
    setSeenId(row.id)
    setValues(row)
  }
  if (!open && seenId) setSeenId(null)

  const isNew = open && !store.find('materials', row.id)
  const amount = materialAmount(values)

  return (
    <Modal
      open={open}
      wide
      title={isNew ? 'Record material purchase' : 'Edit purchase'}
      onClose={onClose}
      footer={
        <>
          {!isNew && (
            <ConfirmButton
              label="Delete"
              className="abtn abtn--ghost adanger"
              question="Remove this purchase from the log?"
              onConfirm={() => {
                store.remove('materials', values.id)
                onClose()
              }}
            />
          )}
          <span className="amodal__total">
            Amount <strong>{inr(amount)}</strong>
          </span>
          <button type="button" className="abtn abtn--ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="mat-form" className="abtn abtn--primary">
            {isNew ? 'Save purchase' : 'Save changes'}
          </button>
        </>
      }
    >
      <form
        id="mat-form"
        className="agrid agrid--3"
        onSubmit={submit((v) => {
          store.upsert('materials', { ...v, projectId })
          onClose()
        })}
        noValidate
      >
        <Field label="Purchase date" id="date" required error={errors.date}>
          <Text id="date" type="date" value={values.date} onChange={onChange} />
        </Field>
        <Field label="Material" id="material" required error={errors.material}>
          <Select id="material" value={values.material} onChange={onChange} options={MATERIALS} />
        </Field>
        <Field label="Supplier" id="supplier">
          <Text id="supplier" value={values.supplier} onChange={onChange} placeholder="Shree Cement Agency" />
        </Field>

        <Field label="Quantity" id="quantity" required error={errors.quantity}>
          <Text id="quantity" value={values.quantity} onChange={onChange} inputMode="decimal" placeholder="900" />
        </Field>
        <Field label="Unit" id="unit">
          <Select id="unit" value={values.unit} onChange={onChange} options={UNITS} />
        </Field>
        <Field label="Rate (₹ per unit)" id="rate" required error={errors.rate}>
          <Text id="rate" value={values.rate} onChange={onChange} inputMode="decimal" placeholder="372" />
        </Field>

        <Field label="Supplier bill no." id="billNumber">
          <Text id="billNumber" value={values.billNumber} onChange={onChange} placeholder="INV-2241" />
        </Field>
        <Field label="Amount" id="amount-preview" hint="Quantity × rate">
          <output className="areadout">{inr(amount)}</output>
        </Field>
        <Field label="Notes" id="notes">
          <Text id="notes" value={values.notes} onChange={onChange} />
        </Field>
      </form>
    </Modal>
  )
}

/* ============================================================ module 7 */
export function LabourPanel({ projectId }) {
  const rows = useCollection('labour', {
    filter: (r) => r.projectId === projectId,
    sort: (a, b) => b.date.localeCompare(a.date),
  })
  const [editing, setEditing] = useState(null)

  const total = sumBy(rows, labourAmount)
  const mandays = sumBy(rows, (r) => n(r.workers) * n(r.days))

  const byTrade = useMemo(() => {
    const map = new Map()
    rows.forEach((r) => map.set(r.trade, (map.get(r.trade) || 0) + labourAmount(r)))
    return [...map.entries()].sort((a, b) => b[1] - a[1])
  }, [rows])

  return (
    <div className="astack">
      <Card title={`Labour cost — ${inr(total)}`}>
        <p className="amuted" style={{ marginTop: 0 }}>
          {mandays.toLocaleString('en-IN')} man-days booked across {rows.length} entries.
        </p>
        {byTrade.length === 0 ? (
          <p className="amuted" style={{ margin: 0 }}>
            No labour recorded yet.
          </p>
        ) : (
          <ul className="abreak">
            {byTrade.map(([name, amt]) => (
              <li key={name}>
                <span>{name}</span>
                <div className="abreak__bar">
                  <div style={{ width: `${total ? (amt / total) * 100 : 0}%` }} />
                </div>
                <strong>{inr(amt)}</strong>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card
        title={`Labour entries (${rows.length})`}
        action={
          <button
            type="button"
            className="abtn abtn--primary abtn--sm"
            onClick={() => setEditing(blankLabour(projectId))}
          >
            <Icon name="people" size={15} />
            Add entry
          </button>
        }
        pad={false}
      >
        {rows.length === 0 ? (
          <EmptyState
            icon="people"
            title="No labour recorded"
            text="Log each trade by number of workers, days on site and the day rate."
            action={
              <button
                type="button"
                className="abtn abtn--primary"
                onClick={() => setEditing(blankLabour(projectId))}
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
                  <th>Date</th>
                  <th>Trade</th>
                  <th>Contractor</th>
                  <th className="num">Workers</th>
                  <th className="num">Days</th>
                  <th className="num">Day rate</th>
                  <th className="num">Amount</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td>{shortDate(r.date)}</td>
                    <td>
                      <button type="button" className="alink alink--strong" onClick={() => setEditing(r)}>
                        {r.trade}
                      </button>
                    </td>
                    <td className="amuted">{r.contractor || '—'}</td>
                    <td className="num">{r.workers}</td>
                    <td className="num">{r.days}</td>
                    <td className="num">{inr(r.rate)}</td>
                    <td className="num astrong">{inr(labourAmount(r))}</td>
                    <td className="num">
                      <button type="button" className="aicon-btn" onClick={() => setEditing(r)} aria-label="Edit">
                        <Icon name="tools" size={15} />
                      </button>
                      <button
                        type="button"
                        className="aicon-btn adanger"
                        onClick={() => store.remove('labour', r.id)}
                        aria-label="Delete"
                      >
                        <Icon name="close" size={15} strokeWidth={2.2} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={6}>Total labour cost</td>
                  <td className="num astrong">{inr(total)}</td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </Card>

      <LabourModal row={editing} projectId={projectId} onClose={() => setEditing(null)} />
    </div>
  )
}

function LabourModal({ row, projectId, onClose }) {
  const open = Boolean(row)
  const { values, errors, onChange, submit, setValues } = useForm(
    row || blankLabour(projectId),
    validateLabour
  )
  const [seenId, setSeenId] = useState(null)
  if (open && seenId !== row.id) {
    setSeenId(row.id)
    setValues(row)
  }
  if (!open && seenId) setSeenId(null)

  const isNew = open && !store.find('labour', row.id)
  const amount = labourAmount(values)

  return (
    <Modal
      open={open}
      wide
      title={isNew ? 'Add labour entry' : 'Edit labour entry'}
      onClose={onClose}
      footer={
        <>
          {!isNew && (
            <ConfirmButton
              label="Delete"
              className="abtn abtn--ghost adanger"
              question="Remove this labour entry?"
              onConfirm={() => {
                store.remove('labour', values.id)
                onClose()
              }}
            />
          )}
          <span className="amodal__total">
            Amount <strong>{inr(amount)}</strong>
          </span>
          <button type="button" className="abtn abtn--ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="lab-form" className="abtn abtn--primary">
            {isNew ? 'Save entry' : 'Save changes'}
          </button>
        </>
      }
    >
      <form
        id="lab-form"
        className="agrid agrid--3"
        onSubmit={submit((v) => {
          store.upsert('labour', { ...v, projectId })
          onClose()
        })}
        noValidate
      >
        <Field label="Date" id="date" required error={errors.date}>
          <Text id="date" type="date" value={values.date} onChange={onChange} />
        </Field>
        <Field label="Trade" id="trade" required error={errors.trade}>
          <Select id="trade" value={values.trade} onChange={onChange} options={TRADES} />
        </Field>
        <Field label="Contractor / mukadam" id="contractor">
          <Text id="contractor" value={values.contractor} onChange={onChange} placeholder="Ramesh Contractor" />
        </Field>

        <Field label="Number of workers" id="workers" required error={errors.workers}>
          <Text id="workers" value={values.workers} onChange={onChange} inputMode="numeric" placeholder="8" />
        </Field>
        <Field label="Days" id="days" required error={errors.days}>
          <Text id="days" value={values.days} onChange={onChange} inputMode="decimal" placeholder="26" />
        </Field>
        <Field label="Day rate (₹)" id="rate" required error={errors.rate}>
          <Text id="rate" value={values.rate} onChange={onChange} inputMode="decimal" placeholder="780" />
        </Field>

        <Field label="Amount" id="amount-preview" hint="Workers × days × rate" wide>
          <output className="areadout">{inr(amount)}</output>
        </Field>
        <Field label="Notes" id="notes">
          <Textarea id="notes" value={values.notes} onChange={onChange} />
        </Field>
      </form>
    </Modal>
  )
}
