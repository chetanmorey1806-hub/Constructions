import { useState } from 'react'
import Icon from '../../components/Icon.jsx'
import * as store from '../db/storage.js'
import { useCollection, useForm } from '../db/hooks.js'
import {
  BILL_STATUS,
  BILL_STATUS_TONE,
  blankBill,
  inr,
  n,
  shortDate,
  sumBy,
  validateBill,
} from '../db/schema.js'
import {
  Card,
  ConfirmButton,
  EmptyState,
  Field,
  Modal,
  Select,
  StatusPill,
  Text,
  Textarea,
} from '../components/ui.jsx'
import { PaymentModal } from './CustomerDetail.jsx'

const today = () => new Date().toISOString().slice(0, 10)

/** Module 9 — running bills raised against the project, and money received. */
export default function BillingPanel({ project, customer, estimated }) {
  const projectId = project.id
  const bills = useCollection('bills', {
    filter: (b) => b.projectId === projectId,
    sort: (a, b) => b.date.localeCompare(a.date),
  })
  const payments = useCollection('payments', {
    filter: (p) => p.projectId === projectId,
    sort: (a, b) => b.date.localeCompare(a.date),
  })
  const [editing, setEditing] = useState(null)
  const [payOpen, setPayOpen] = useState(false)

  const live = bills.filter((b) => b.status !== 'Cancelled' && b.status !== 'Draft')
  const billed = sumBy(live, (b) => n(b.amount))
  const received = sumBy(payments, (p) => n(p.amount))
  const outstanding = Math.max(0, billed - received)
  const unbilled = Math.max(0, estimated - billed)
  const overdue = live.filter((b) => b.dueDate && b.dueDate < today() && b.status !== 'Paid')

  return (
    <div className="astack">
      <Card title="Billing position">
        <div className="acost">
          <div>
            <span>Estimated value</span>
            <strong>{inr(estimated)}</strong>
          </div>
          <div>
            <span>Billed to date</span>
            <strong>{inr(billed)}</strong>
          </div>
          <div>
            <span>Received</span>
            <strong className="apos">{inr(received)}</strong>
          </div>
          <div>
            <span>Outstanding</span>
            <strong className={outstanding ? 'aneg' : ''}>{inr(outstanding)}</strong>
          </div>
          <div>
            <span>Still to bill</span>
            <strong>{inr(unbilled)}</strong>
          </div>
        </div>
        {overdue.length > 0 && (
          <div className="anotice anotice--warn" style={{ marginTop: 14 }}>
            <Icon name="clock" size={16} />
            {overdue.length} bill{overdue.length > 1 ? 's are' : ' is'} past the due date —{' '}
            {overdue.map((b) => b.billNumber).join(', ')}
          </div>
        )}
      </Card>

      <Card
        title={`Running bills (${bills.length})`}
        action={
          <button
            type="button"
            className="abtn abtn--primary abtn--sm"
            onClick={() => setEditing(blankBill(projectId, project.customerId))}
            disabled={!customer}
          >
            <Icon name="doc" size={15} />
            Raise bill
          </button>
        }
        pad={false}
      >
        {!customer ? (
          <EmptyState icon="people" title="Link a customer first" text="Bills are raised against the project owner." />
        ) : bills.length === 0 ? (
          <EmptyState
            icon="doc"
            title="No bills raised"
            text="Raise a running-account bill at each stage of the work."
            action={
              <button
                type="button"
                className="abtn abtn--primary"
                onClick={() => setEditing(blankBill(projectId, project.customerId))}
              >
                Raise the first bill
              </button>
            }
          />
        ) : (
          <div className="atable-wrap">
            <table className="atable">
              <thead>
                <tr>
                  <th>Bill no.</th>
                  <th>Date</th>
                  <th>Towards</th>
                  <th>Due</th>
                  <th>Status</th>
                  <th className="num">Amount</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {bills.map((b) => {
                  const isOverdue = b.dueDate && b.dueDate < today() && b.status !== 'Paid' && b.status !== 'Cancelled'
                  return (
                    <tr key={b.id}>
                      <td className="astrong">{b.billNumber}</td>
                      <td>{shortDate(b.date)}</td>
                      <td>
                        <button type="button" className="alink" onClick={() => setEditing(b)}>
                          {b.title}
                        </button>
                      </td>
                      <td className={isOverdue ? 'aneg astrong' : 'amuted'}>
                        {b.dueDate ? shortDate(b.dueDate) : '—'}
                      </td>
                      <td>
                        <StatusPill value={b.status} tone={BILL_STATUS_TONE[b.status]} />
                      </td>
                      <td className="num astrong">{inr(b.amount)}</td>
                      <td className="num">
                        <button type="button" className="aicon-btn" onClick={() => setEditing(b)} aria-label="Edit bill">
                          <Icon name="tools" size={15} />
                        </button>
                        <button
                          type="button"
                          className="aicon-btn adanger"
                          onClick={() => store.remove('bills', b.id)}
                          aria-label="Delete bill"
                        >
                          <Icon name="close" size={15} strokeWidth={2.2} />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={5}>Billed (excluding drafts and cancelled)</td>
                  <td className="num astrong">{inr(billed)}</td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </Card>

      <Card
        title={`Payments received (${payments.length})`}
        action={
          <button
            type="button"
            className="abtn abtn--primary abtn--sm"
            onClick={() => setPayOpen(true)}
            disabled={!customer}
          >
            <Icon name="rupee" size={15} />
            Record payment
          </button>
        }
        pad={false}
      >
        {payments.length === 0 ? (
          <EmptyState icon="rupee" title="Nothing received yet" text="Log each payment as it comes in." />
        ) : (
          <div className="atable-wrap">
            <table className="atable">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Towards</th>
                  <th>Mode</th>
                  <th>Reference</th>
                  <th className="num">Amount</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td>{shortDate(p.date)}</td>
                    <td>{p.towards || '—'}</td>
                    <td>{p.mode}</td>
                    <td className="amuted">{p.reference || '—'}</td>
                    <td className="num astrong">{inr(p.amount)}</td>
                    <td className="num">
                      <button
                        type="button"
                        className="aicon-btn adanger"
                        onClick={() => store.remove('payments', p.id)}
                        aria-label="Delete payment"
                      >
                        <Icon name="close" size={15} strokeWidth={2.2} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={4}>Total received</td>
                  <td className="num astrong">{inr(received)}</td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </Card>

      <BillModal bill={editing} project={project} onClose={() => setEditing(null)} />
      <PaymentModal
        open={payOpen}
        onClose={() => setPayOpen(false)}
        customerId={project.customerId}
        projectId={projectId}
        projects={[project]}
      />
    </div>
  )
}

function BillModal({ bill, project, onClose }) {
  const open = Boolean(bill)
  const { values, errors, onChange, submit, setValues } = useForm(
    bill || blankBill(project.id, project.customerId),
    validateBill
  )
  const [seenId, setSeenId] = useState(null)
  if (open && seenId !== bill.id) {
    setSeenId(bill.id)
    setValues(bill)
  }
  if (!open && seenId) setSeenId(null)

  const isNew = open && !store.find('bills', bill.id)

  return (
    <Modal
      open={open}
      wide
      title={isNew ? 'Raise running bill' : `Bill ${values.billNumber}`}
      onClose={onClose}
      footer={
        <>
          {!isNew && (
            <ConfirmButton
              label="Delete bill"
              className="abtn abtn--ghost adanger"
              question={`Delete bill ${values.billNumber}? Payments already recorded are not affected.`}
              onConfirm={() => {
                store.remove('bills', values.id)
                onClose()
              }}
            />
          )}
          <span className="amodal__total">
            Amount <strong>{inr(values.amount)}</strong>
          </span>
          <button type="button" className="abtn abtn--ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="bill-form" className="abtn abtn--primary">
            {isNew ? 'Raise bill' : 'Save changes'}
          </button>
        </>
      }
    >
      <form
        id="bill-form"
        className="agrid agrid--2"
        onSubmit={submit((v) => {
          store.upsert('bills', { ...v, projectId: project.id, customerId: project.customerId })
          onClose()
        })}
        noValidate
      >
        <Field label="Bill number" id="billNumber" required error={errors.billNumber} hint="e.g. RA-04">
          <Text id="billNumber" value={values.billNumber} onChange={onChange} placeholder="RA-04" />
        </Field>
        <Field label="Amount (₹)" id="amount" required error={errors.amount}>
          <Text id="amount" value={values.amount} onChange={onChange} inputMode="decimal" placeholder="2100000" />
        </Field>

        <Field label="Bill date" id="date" required error={errors.date}>
          <Text id="date" type="date" value={values.date} onChange={onChange} />
        </Field>
        <Field label="Due date" id="dueDate" error={errors.dueDate}>
          <Text id="dueDate" type="date" value={values.dueDate} onChange={onChange} />
        </Field>

        <Field label="Towards" id="title" required error={errors.title} wide>
          <Text id="title" value={values.title} onChange={onChange} placeholder="Brickwork & first floor slab" />
        </Field>

        <Field label="Status" id="status" wide>
          <Select id="status" value={values.status} onChange={onChange} options={BILL_STATUS} />
        </Field>

        <Field label="Notes" id="notes" wide>
          <Textarea id="notes" value={values.notes} onChange={onChange} />
        </Field>
      </form>
    </Modal>
  )
}
