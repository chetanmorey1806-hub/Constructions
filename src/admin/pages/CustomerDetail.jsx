import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Icon from '../../components/Icon.jsx'
import * as store from '../db/storage.js'
import { deleteFiles } from '../db/files.js'
import { useCollection, useForm, useRecord } from '../db/hooks.js'
import {
  CUSTOMER_DOC_TYPES,
  PAYMENT_MODES,
  PROJECT_STATUS_TONE,
  blankDocument,
  blankPayment,
  fileSize,
  inr,
  maskAadhaar,
  shortDate,
  validatePayment,
} from '../db/schema.js'
import FileField from '../components/FileField.jsx'
import OpenFile from '../components/OpenFile.jsx'
import {
  Card,
  ConfirmButton,
  EmptyState,
  Field,
  Modal,
  PageHead,
  Select,
  StatusPill,
  Text,
  Textarea,
} from '../components/ui.jsx'
import { CustomerFormModal } from './CustomerList.jsx'

export default function CustomerDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const customer = useRecord('customers', id)
  const projects = useCollection('projects', { filter: (p) => p.customerId === id })
  const payments = useCollection('payments', { filter: (p) => p.customerId === id, sort: (a, b) => b.date.localeCompare(a.date) })
  const documents = useCollection('documents', { filter: (d) => d.ownerType === 'customer' && d.ownerId === id })

  const [editing, setEditing] = useState(false)
  const [payOpen, setPayOpen] = useState(false)
  const [docOpen, setDocOpen] = useState(false)
  const [showAadhaar, setShowAadhaar] = useState(false)

  const total = useMemo(() => payments.reduce((n, p) => n + Number(p.amount || 0), 0), [payments])

  if (!customer) {
    return (
      <EmptyState
        icon="people"
        title="Customer not found"
        text="This record may have been deleted."
        action={
          <Link to="/admin/customers" className="abtn abtn--primary">
            Back to customers
          </Link>
        }
      />
    )
  }

  const removeCustomer = async () => {
    const mine = store.where('projects', (p) => p.customerId === id).map((p) => p.id)
    const docs = store.where('documents', (d) => d.ownerType === 'customer' && d.ownerId === id)
    await deleteFiles(docs.map((d) => d.fileId))
    store.removeWhere('documents', (d) => d.ownerType === 'customer' && d.ownerId === id)
    store.removeWhere('payments', (p) => p.customerId === id)
    // Projects keep their own cleanup — detach them rather than silently deleting work.
    mine.forEach((pid) => store.update('projects', pid, { customerId: '' }))
    store.remove('customers', id)
    navigate('/admin/customers')
  }

  const deleteDoc = async (doc) => {
    await deleteFiles([doc.fileId])
    store.remove('documents', doc.id)
  }

  return (
    <>
      <PageHead
        title={customer.name}
        subtitle={[customer.city, customer.address].filter(Boolean).join(' · ') || 'No address on record'}
        back={
          <Link to="/admin/customers" className="acrumb">
            <Icon name="arrow" size={14} style={{ transform: 'rotate(180deg)' }} />
            Customers
          </Link>
        }
      >
        <button type="button" className="abtn abtn--ghost" onClick={() => setEditing(true)}>
          Edit details
        </button>
        <ConfirmButton
          label="Delete customer"
          question={`Delete ${customer.name}? Payments and documents go too. Their ${projects.length} project(s) are kept but will show no customer.`}
          onConfirm={removeCustomer}
        />
      </PageHead>

      <div className="agrid agrid--sidebar">
        <div className="astack">
          {/* -------------------------------------------------- projects */}
          <Card
            title={`Projects (${projects.length})`}
            action={
              <Link to="/admin/projects" className="abtn abtn--ghost abtn--sm">
                New project
              </Link>
            }
            pad={false}
          >
            {projects.length === 0 ? (
              <EmptyState icon="building" title="No projects yet" text="Create a project against this customer from the Projects page." />
            ) : (
              <div className="atable-wrap">
                <table className="atable">
                  <thead>
                    <tr>
                      <th>Project</th>
                      <th>Type</th>
                      <th className="num">Built-up</th>
                      <th>Status</th>
                      <th aria-label="Actions" />
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <Link to={`/admin/projects/${p.id}`} className="alink alink--strong">
                            {p.name}
                          </Link>
                          <div className="amuted">{p.siteAddress}</div>
                        </td>
                        <td>{p.constructionType}</td>
                        <td className="num">{p.builtUpArea ? `${p.builtUpArea} sq ft` : '—'}</td>
                        <td>
                          <StatusPill value={p.status} tone={PROJECT_STATUS_TONE[p.status]} />
                        </td>
                        <td className="num">
                          <Link to={`/admin/projects/${p.id}`} className="abtn abtn--ghost abtn--sm">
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

          {/* -------------------------------------------------- payments */}
          <Card
            title={`Payment history — ${inr(total)} received`}
            action={
              <button type="button" className="abtn abtn--primary abtn--sm" onClick={() => setPayOpen(true)}>
                Record payment
              </button>
            }
            pad={false}
          >
            {payments.length === 0 ? (
              <EmptyState icon="rupee" title="No payments recorded" text="Log each stage payment as it is received." />
            ) : (
              <div className="atable-wrap">
                <table className="atable">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Towards</th>
                      <th>Project</th>
                      <th>Mode</th>
                      <th>Reference</th>
                      <th className="num">Amount</th>
                      <th aria-label="Actions" />
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((p) => {
                      const proj = projects.find((x) => x.id === p.projectId)
                      return (
                        <tr key={p.id}>
                          <td>{shortDate(p.date)}</td>
                          <td>{p.towards || '—'}</td>
                          <td className="amuted">{proj ? proj.name : '—'}</td>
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
                      )
                    })}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={5}>Total received</td>
                      <td className="num astrong">{inr(total)}</td>
                      <td />
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </Card>

          {/* ------------------------------------------------- documents */}
          <Card
            title={`Documents (${documents.length})`}
            action={
              <button type="button" className="abtn abtn--primary abtn--sm" onClick={() => setDocOpen(true)}>
                Upload document
              </button>
            }
            pad={false}
          >
            {documents.length === 0 ? (
              <EmptyState icon="doc" title="No documents uploaded" text="Aadhaar, PAN, signed agreement and any identity proof." />
            ) : (
              <ul className="adoclist">
                {documents.map((d) => (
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
                    <DocActions doc={d} onDelete={() => deleteDoc(d)} />
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        {/* ------------------------------------------------------ sidebar */}
        <div className="astack">
          <Card title="Contact">
            <dl className="adl">
              <dt>Mobile</dt>
              <dd>
                <a className="alink" href={`tel:${customer.mobile.replace(/\s/g, '')}`}>
                  {customer.mobile}
                </a>
              </dd>
              {customer.altMobile && (
                <>
                  <dt>Alternate</dt>
                  <dd>{customer.altMobile}</dd>
                </>
              )}
              <dt>Email</dt>
              <dd>{customer.email ? <a className="alink" href={`mailto:${customer.email}`}>{customer.email}</a> : '—'}</dd>
              <dt>Address</dt>
              <dd>{customer.address || '—'}</dd>
              <dt>City</dt>
              <dd>{customer.city || '—'}</dd>
            </dl>
          </Card>

          <Card title="Identity">
            <dl className="adl">
              <dt>PAN</dt>
              <dd>{customer.pan || '—'}</dd>
              <dt>Aadhaar</dt>
              <dd>
                {customer.aadhaar ? (
                  <>
                    {showAadhaar ? customer.aadhaar.replace(/(\d{4})(?=\d)/g, '$1 ') : maskAadhaar(customer.aadhaar)}
                    <button type="button" className="alink alink--tiny" onClick={() => setShowAadhaar((v) => !v)}>
                      {showAadhaar ? 'Hide' : 'Reveal'}
                    </button>
                  </>
                ) : (
                  '—'
                )}
              </dd>
              <dt>Registered</dt>
              <dd>{shortDate(customer.createdAt)}</dd>
            </dl>
          </Card>

          {customer.notes && (
            <Card title="Notes">
              <p className="anote">{customer.notes}</p>
            </Card>
          )}
        </div>
      </div>

      <CustomerFormModal open={editing} customer={customer} onClose={() => setEditing(false)} />
      <PaymentModal
        open={payOpen}
        onClose={() => setPayOpen(false)}
        customerId={id}
        projects={projects}
      />
      <DocumentModal
        open={docOpen}
        onClose={() => setDocOpen(false)}
        ownerType="customer"
        ownerId={id}
        categories={CUSTOMER_DOC_TYPES}
      />
    </>
  )
}

/* ------------------------------------------------------------ helpers */
function DocActions({ doc, onDelete }) {
  return (
    <div className="adoclist__acts">
      <OpenFile fileId={doc.fileId} fileName={doc.fileName} fileType={doc.fileType} />
      <button type="button" className="aicon-btn adanger" onClick={onDelete} aria-label="Delete document">
        <Icon name="close" size={15} strokeWidth={2.2} />
      </button>
    </div>
  )
}

export function PaymentModal({ open, onClose, customerId, projectId, projects = [] }) {
  const form = useForm(blankPayment(customerId, projectId), validatePayment)
  const { values, errors, onChange, submit, setValues, set } = form
  const [seen, setSeen] = useState(false)
  if (open && !seen) {
    setSeen(true)
    setValues(blankPayment(customerId, projectId))
  }
  if (!open && seen) setSeen(false)

  const save = (v) => {
    store.insert('payments', { ...v, amount: String(Number(v.amount)) })
    onClose()
  }

  return (
    <Modal
      open={open}
      title="Record payment"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="abtn abtn--ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="payment-form" className="abtn abtn--primary">
            Save payment
          </button>
        </>
      }
    >
      <form id="payment-form" className="agrid agrid--2" onSubmit={submit(save)} noValidate>
        <Field label="Date received" id="date" required error={errors.date}>
          <Text id="date" type="date" value={values.date} onChange={onChange} />
        </Field>
        <Field label="Amount (₹)" id="amount" required error={errors.amount}>
          <Text id="amount" value={values.amount} onChange={onChange} inputMode="numeric" placeholder="500000" />
        </Field>
        <Field label="Mode" id="mode" error={errors.mode}>
          <Select id="mode" value={values.mode} onChange={onChange} options={PAYMENT_MODES} />
        </Field>
        <Field label="Reference / cheque no." id="reference">
          <Text id="reference" value={values.reference} onChange={onChange} placeholder="NEFT/2025/1129" />
        </Field>
        {projects.length > 0 && (
          <Field label="Against project" id="projectId" wide>
            <Select
              id="projectId"
              value={values.projectId}
              onChange={onChange}
              placeholder="Not tied to a project"
              options={projects.map((p) => ({ value: p.id, label: p.name }))}
            />
          </Field>
        )}
        <Field label="Towards" id="towards" wide hint="Stage the payment covers, e.g. “Ground floor slab”">
          <Text id="towards" value={values.towards} onChange={onChange} placeholder="Footing & plinth stage" />
        </Field>
        <Field label="Notes" id="notes" wide>
          <Textarea id="notes" value={values.notes} onChange={onChange} />
        </Field>
      </form>
    </Modal>
  )
}

export function DocumentModal({ open, onClose, ownerType, ownerId, categories }) {
  const [doc, setDoc] = useState(() => blankDocument(ownerType, ownerId, categories[0]))
  const [error, setError] = useState('')
  const [seen, setSeen] = useState(false)
  if (open && !seen) {
    setSeen(true)
    setDoc(blankDocument(ownerType, ownerId, categories[0]))
    setError('')
  }
  if (!open && seen) setSeen(false)

  const save = (e) => {
    e.preventDefault()
    if (!doc.fileId) {
      setError('Choose a file to upload')
      return
    }
    store.insert('documents', { ...doc, title: doc.title.trim() || doc.fileName })
    onClose()
  }

  return (
    <Modal
      open={open}
      title="Upload document"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="abtn abtn--ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="doc-form" className="abtn abtn--primary">
            Save document
          </button>
        </>
      }
    >
      <form id="doc-form" className="agrid agrid--2" onSubmit={save} noValidate>
        <Field label="Category" id="category">
          <Select
            id="category"
            value={doc.category}
            onChange={(e) => setDoc({ ...doc, category: e.target.value })}
            options={categories}
          />
        </Field>
        <Field label="Title" id="title" hint="Defaults to the file name">
          <Text id="title" value={doc.title} onChange={(e) => setDoc({ ...doc, title: e.target.value })} />
        </Field>
        <Field label="File" id="file" wide error={error}>
          <FileField
            label="document"
            value={doc}
            onChange={(meta) => {
              setDoc((d) => ({ ...d, ...meta }))
              setError('')
            }}
          />
        </Field>
      </form>
    </Modal>
  )
}
