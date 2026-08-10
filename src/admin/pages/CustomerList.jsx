import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../../components/Icon.jsx'
import * as store from '../db/storage.js'
import { useCollection, useForm } from '../db/hooks.js'
import { blankCustomer, inr, shortDate, validateCustomer } from '../db/schema.js'
import { Card, EmptyState, Field, Modal, PageHead, SearchBox, Select, Text, Textarea, Toolbar } from '../components/ui.jsx'

export default function CustomerList() {
  const customers = useCollection('customers', { sort: (a, b) => a.name.localeCompare(b.name) })
  const projects = useCollection('projects')
  const payments = useCollection('payments')
  const [q, setQ] = useState('')
  const [adding, setAdding] = useState(false)

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase()
    return customers
      .filter(
        (c) =>
          !term ||
          [c.name, c.mobile, c.email, c.city].some((v) => String(v || '').toLowerCase().includes(term))
      )
      .map((c) => {
        const mine = projects.filter((p) => p.customerId === c.id)
        const paid = payments
          .filter((p) => p.customerId === c.id)
          .reduce((n, p) => n + Number(p.amount || 0), 0)
        return { ...c, projectCount: mine.length, active: mine.filter((p) => p.status === 'In Progress').length, paid }
      })
  }, [customers, projects, payments, q])

  return (
    <>
      <PageHead title="Customers" subtitle="Owner records, documents and payment history">
        <button type="button" className="abtn abtn--primary" onClick={() => setAdding(true)}>
          <Icon name="people" size={16} />
          Register customer
        </button>
      </PageHead>

      <Toolbar>
        <SearchBox value={q} onChange={setQ} placeholder="Search by name, mobile, email or city…" />
        <span className="acount">
          {rows.length} of {customers.length}
        </span>
      </Toolbar>

      <Card pad={false}>
        {rows.length === 0 ? (
          <EmptyState
            icon="people"
            title={customers.length ? 'No customers match that search' : 'No customers yet'}
            text={
              customers.length
                ? 'Try a different name or mobile number.'
                : 'Register the plot owner first — projects are created against a customer.'
            }
            action={
              !customers.length && (
                <button type="button" className="abtn abtn--primary" onClick={() => setAdding(true)}>
                  Register the first customer
                </button>
              )
            }
          />
        ) : (
          <div className="atable-wrap">
            <table className="atable">
              <thead>
                <tr>
                  <th>Owner</th>
                  <th>Mobile</th>
                  <th>City</th>
                  <th className="num">Projects</th>
                  <th className="num">Received</th>
                  <th>Registered</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {rows.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <Link to={`/admin/customers/${c.id}`} className="alink alink--strong">
                        {c.name}
                      </Link>
                      {c.email && <div className="amuted">{c.email}</div>}
                    </td>
                    <td>
                      <a className="alink" href={`tel:${c.mobile.replace(/\s/g, '')}`}>
                        {c.mobile}
                      </a>
                    </td>
                    <td>{c.city || '—'}</td>
                    <td className="num">
                      {c.projectCount}
                      {c.active > 0 && <span className="atag atag--amber">{c.active} live</span>}
                    </td>
                    <td className="num">{c.paid ? inr(c.paid) : '—'}</td>
                    <td>{shortDate(c.createdAt)}</td>
                    <td className="num">
                      <Link to={`/admin/customers/${c.id}`} className="abtn abtn--ghost abtn--sm">
                        Open
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <CustomerFormModal open={adding} onClose={() => setAdding(false)} />
    </>
  )
}

/* ------------------------------------------------------- create / edit */
export function CustomerFormModal({ open, onClose, customer }) {
  const form = useForm(customer || blankCustomer(), validateCustomer)
  const { values, errors, onChange, submit, setValues } = form
  const editing = Boolean(customer)

  // Reset the fields each time the dialog is opened.
  const [seenOpen, setSeenOpen] = useState(false)
  if (open && !seenOpen) {
    setSeenOpen(true)
    setValues(customer || blankCustomer())
  }
  if (!open && seenOpen) setSeenOpen(false)

  const save = (v) => {
    const record = { ...v, pan: v.pan.toUpperCase().trim(), aadhaar: v.aadhaar.replace(/\s/g, '') }
    if (editing) store.update('customers', record.id, record)
    else store.insert('customers', record)
    onClose(record)
  }

  return (
    <Modal
      open={open}
      wide
      title={editing ? 'Edit customer' : 'Register customer'}
      onClose={() => onClose()}
      footer={
        <>
          <button type="button" className="abtn abtn--ghost" onClick={() => onClose()}>
            Cancel
          </button>
          <button type="submit" form="customer-form" className="abtn abtn--primary">
            {editing ? 'Save changes' : 'Register customer'}
          </button>
        </>
      }
    >
      <form id="customer-form" className="agrid agrid--2" onSubmit={submit(save)} noValidate>
        <Field label="Owner name" id="name" required error={errors.name}>
          <Text id="name" value={values.name} onChange={onChange} placeholder="Mr. Rajanikanth" />
        </Field>
        <Field label="Mobile number" id="mobile" required error={errors.mobile}>
          <Text id="mobile" value={values.mobile} onChange={onChange} placeholder="+91 98250 12345" inputMode="tel" />
        </Field>

        <Field label="Alternate mobile" id="altMobile">
          <Text id="altMobile" value={values.altMobile} onChange={onChange} inputMode="tel" />
        </Field>
        <Field label="Email" id="email" error={errors.email}>
          <Text id="email" value={values.email} onChange={onChange} placeholder="owner@example.com" />
        </Field>

        <Field label="Address" id="address" wide>
          <Text id="address" value={values.address} onChange={onChange} placeholder="House / street / area" />
        </Field>

        <Field label="City" id="city">
          <Text id="city" value={values.city} onChange={onChange} placeholder="Indore" />
        </Field>
        <Field label="PAN" id="pan" error={errors.pan} hint="Format ABCDE1234F">
          <Text id="pan" value={values.pan} onChange={onChange} placeholder="ABCDE1234F" style={{ textTransform: 'uppercase' }} />
        </Field>

        <Field
          label="Aadhaar number"
          id="aadhaar"
          error={errors.aadhaar}
          hint="Optional. Stored in this browser only — see the note in Settings."
          wide
        >
          <Text id="aadhaar" value={values.aadhaar} onChange={onChange} placeholder="12 digits" inputMode="numeric" />
        </Field>

        <Field label="Notes" id="notes" wide>
          <Textarea id="notes" value={values.notes} onChange={onChange} placeholder="Anything the site team should know" />
        </Field>
      </form>
    </Modal>
  )
}
