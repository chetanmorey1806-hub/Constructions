import { useMemo, useState } from 'react'
import Icon from '../../components/Icon.jsx'
import * as store from '../db/storage.js'
import { useCollection, useForm } from '../db/hooks.js'
import {
  UNITS,
  WORK_CATEGORIES,
  blankEstimateItem,
  estimateAmount,
  inr,
  n,
  sumBy,
  validateEstimateItem,
} from '../db/schema.js'
import {
  Card,
  ConfirmButton,
  EmptyState,
  Field,
  Modal,
  Progress,
  Select,
  Text,
  Textarea,
} from '../components/ui.jsx'

/** Module 5 — item-rate estimate (bill of quantities) for one project. */
export default function EstimatePanel({ projectId, spent = 0 }) {
  const items = useCollection('estimateItems', { filter: (r) => r.projectId === projectId })
  const [editing, setEditing] = useState(null)
  const [openCats, setOpenCats] = useState(() => new Set())

  const groups = useMemo(() => {
    const map = new Map()
    items.forEach((r) => {
      if (!map.has(r.category)) map.set(r.category, [])
      map.get(r.category).push(r)
    })
    return WORK_CATEGORIES.filter((c) => map.has(c)).map((c) => ({
      category: c,
      rows: map.get(c),
      total: sumBy(map.get(c), estimateAmount),
    }))
  }, [items])

  const total = sumBy(items, estimateAmount)
  const burn = total ? Math.min(100, Math.round((spent / total) * 100)) : 0

  const toggle = (c) =>
    setOpenCats((s) => {
      const next = new Set(s)
      next.has(c) ? next.delete(c) : next.add(c)
      return next
    })

  return (
    <div className="astack">
      <Card title="Estimate summary">
        <div className="acost">
          <div>
            <span>Estimated value</span>
            <strong>{inr(total)}</strong>
          </div>
          <div>
            <span>Spent so far</span>
            <strong>{inr(spent)}</strong>
          </div>
          <div>
            <span>{total && spent > total ? 'Over estimate by' : 'Head-room left'}</span>
            <strong className={spent > total && total ? 'aneg' : 'apos'}>
              {inr(Math.abs(total - spent))}
            </strong>
          </div>
          <div>
            <span>Line items</span>
            <strong>{items.length}</strong>
          </div>
        </div>
        {total > 0 && (
          <>
            <Progress value={burn} tone={spent > total ? 'red' : 'amber'} />
            <p className="amuted" style={{ margin: '8px 0 0', fontSize: '0.82rem' }}>
              {burn}% of the estimated value has been spent on material and labour.
            </p>
          </>
        )}
      </Card>

      <Card
        title={`Bill of quantities (${items.length} items)`}
        action={
          <button
            type="button"
            className="abtn abtn--primary abtn--sm"
            onClick={() => setEditing(blankEstimateItem(projectId))}
          >
            <Icon name="doc" size={15} />
            Add item
          </button>
        }
        pad={false}
      >
        {items.length === 0 ? (
          <EmptyState
            icon="doc"
            title="No estimate yet"
            text="Add the items of work with quantity and rate — the total builds itself."
            action={
              <button
                type="button"
                className="abtn abtn--primary"
                onClick={() => setEditing(blankEstimateItem(projectId))}
              >
                Add the first item
              </button>
            }
          />
        ) : (
          <div className="atable-wrap">
            <table className="atable atable--boq">
              <thead>
                <tr>
                  <th style={{ width: 40 }} aria-label="Expand" />
                  <th>Item of work</th>
                  <th>Unit</th>
                  <th className="num">Qty</th>
                  <th className="num">Rate</th>
                  <th className="num">Amount</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              {groups.map((g) => {
                const collapsed = openCats.has(g.category)
                return (
                  <tbody key={g.category}>
                    <tr className="agroup">
                      <td>
                        <button
                          type="button"
                          className="aicon-btn"
                          onClick={() => toggle(g.category)}
                          aria-label={collapsed ? 'Expand' : 'Collapse'}
                          aria-expanded={!collapsed}
                        >
                          <Icon
                            name="arrow"
                            size={14}
                            strokeWidth={2.4}
                            style={{ transform: collapsed ? 'none' : 'rotate(90deg)' }}
                          />
                        </button>
                      </td>
                      <td colSpan={4}>
                        {g.category}
                        <span className="atag">{g.rows.length}</span>
                      </td>
                      <td className="num astrong">{inr(g.total)}</td>
                      <td />
                    </tr>
                    {!collapsed &&
                      g.rows.map((r) => (
                        <tr key={r.id}>
                          <td />
                          <td>
                            <button type="button" className="alink" onClick={() => setEditing(r)}>
                              {r.description}
                            </button>
                            {r.notes && <div className="amuted aclip">{r.notes}</div>}
                          </td>
                          <td className="amuted">{r.unit}</td>
                          <td className="num">{n(r.quantity).toLocaleString('en-IN')}</td>
                          <td className="num">{inr(r.rate)}</td>
                          <td className="num astrong">{inr(estimateAmount(r))}</td>
                          <td className="num">
                            <button
                              type="button"
                              className="aicon-btn"
                              onClick={() => setEditing(r)}
                              aria-label="Edit item"
                            >
                              <Icon name="tools" size={15} />
                            </button>
                            <button
                              type="button"
                              className="aicon-btn adanger"
                              onClick={() => store.remove('estimateItems', r.id)}
                              aria-label="Delete item"
                            >
                              <Icon name="close" size={15} strokeWidth={2.2} />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                )
              })}
              <tfoot>
                <tr>
                  <td colSpan={5}>Total estimated value</td>
                  <td className="num astrong">{inr(total)}</td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </Card>

      <ItemModal item={editing} projectId={projectId} onClose={() => setEditing(null)} />
    </div>
  )
}

function ItemModal({ item, projectId, onClose }) {
  const open = Boolean(item)
  const form = useForm(item || blankEstimateItem(projectId), validateEstimateItem)
  const { values, errors, onChange, submit, setValues } = form
  const [seenId, setSeenId] = useState(null)

  if (open && seenId !== item.id) {
    setSeenId(item.id)
    setValues(item)
  }
  if (!open && seenId) setSeenId(null)

  const isNew = open && !store.find('estimateItems', item.id)
  const amount = estimateAmount(values)

  return (
    <Modal
      open={open}
      wide
      title={isNew ? 'Add estimate item' : 'Edit estimate item'}
      onClose={onClose}
      footer={
        <>
          {!isNew && (
            <ConfirmButton
              label="Delete item"
              className="abtn abtn--ghost adanger"
              question={`Remove "${values.description}" from the estimate?`}
              onConfirm={() => {
                store.remove('estimateItems', values.id)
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
          <button type="submit" form="boq-form" className="abtn abtn--primary">
            {isNew ? 'Add item' : 'Save changes'}
          </button>
        </>
      }
    >
      <form
        id="boq-form"
        className="agrid agrid--3"
        onSubmit={submit((v) => {
          store.upsert('estimateItems', { ...v, projectId })
          onClose()
        })}
        noValidate
      >
        <Field label="Category" id="category" required error={errors.category} wide>
          <Select id="category" value={values.category} onChange={onChange} options={WORK_CATEGORIES} />
        </Field>
        <Field label="Unit" id="unit" required error={errors.unit}>
          <Select id="unit" value={values.unit} onChange={onChange} options={UNITS} />
        </Field>

        <Field label="Item of work" id="description" required error={errors.description} wide>
          <Text
            id="description"
            value={values.description}
            onChange={onChange}
            placeholder="RCC M20 beams and slabs, 2 levels"
          />
        </Field>
        <Field label="Quantity" id="quantity" required error={errors.quantity}>
          <Text id="quantity" value={values.quantity} onChange={onChange} inputMode="decimal" placeholder="3100" />
        </Field>

        <Field label="Rate (₹ per unit)" id="rate" required error={errors.rate}>
          <Text id="rate" value={values.rate} onChange={onChange} inputMode="decimal" placeholder="360" />
        </Field>
        <Field label="Amount" id="amount-preview" hint="Quantity × rate">
          <output className="areadout">{inr(amount)}</output>
        </Field>

        <Field label="Notes" id="notes" wide>
          <Textarea id="notes" value={values.notes} onChange={onChange} placeholder="Specification, inclusions, exclusions…" />
        </Field>
      </form>
    </Modal>
  )
}
