import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../../components/Icon.jsx'
import { useCollection } from '../db/hooks.js'
import { useCosts } from '../db/useCosts.js'
import {
  DRAWING_STATUS_TONE,
  PROJECT_STATUS,
  PROJECT_STATUS_TONE,
  inr,
  n,
  shortDate,
  sumBy,
} from '../db/schema.js'
import { Card, EmptyState, PageHead, Progress, Stat, StatusPill } from '../components/ui.jsx'

const today = () => new Date().toISOString().slice(0, 10)

export default function Dashboard() {
  const projects = useCollection('projects')
  const customers = useCollection('customers')
  const drawings = useCollection('drawings')
  const payments = useCollection('payments')
  const activities = useCollection('activities')
  const rccWorks = useCollection('rccWorks')
  const book = useCosts() // whole-book rollup of modules 5–9

  const stats = useMemo(() => {
    const live = projects.filter((p) => p.status === 'In Progress')
    const builtUp = projects.reduce((t, p) => t + Number(p.builtUpArea || 0), 0)
    const received = payments.reduce((t, p) => t + Number(p.amount || 0), 0)
    const pending = drawings.filter((d) => d.status !== 'Approved').length
    return { live: live.length, builtUp, received, pending }
  }, [projects, drawings, payments])

  /* Stages whose planned end has passed while the work is still open. */
  const behind = useMemo(
    () =>
      activities
        .filter((s) => s.endDate === '' && s.status === 'In progress')
        .map((s) => ({ ...s, project: projects.find((p) => p.id === s.projectId) }))
        .slice(0, 6),
    [activities, projects]
  )

  const overdueBills = useMemo(
    () =>
      book.bills
        .filter((b) => b.dueDate && b.dueDate < today() && b.status !== 'Paid' && b.status !== 'Cancelled')
        .map((b) => ({ ...b, project: projects.find((p) => p.id === b.projectId) })),
    [book.bills, projects]
  )

  const byStatus = useMemo(
    () =>
      PROJECT_STATUS.map((s) => ({
        status: s,
        count: projects.filter((p) => p.status === s).length,
      })).filter((r) => r.count > 0),
    [projects]
  )

  const needsAttention = useMemo(
    () =>
      drawings
        .filter((d) => d.status === 'Revision Needed' || d.status === 'For Review')
        .map((d) => ({ ...d, project: projects.find((p) => p.id === d.projectId) }))
        .slice(0, 6),
    [drawings, projects]
  )

  const recentPayments = useMemo(
    () =>
      [...payments]
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 5)
        .map((p) => ({ ...p, customer: customers.find((c) => c.id === p.customerId) })),
    [payments, customers]
  )

  const active = useMemo(
    () =>
      projects
        .filter((p) => p.status === 'In Progress' || p.status === 'Approved')
        .map((p) => {
          const set = drawings.filter((d) => d.projectId === p.id)
          const ok = set.filter((d) => d.status === 'Approved').length
          return { ...p, design: set.length ? Math.round((ok / set.length) * 100) : 0, sheets: set.length }
        }),
    [projects, drawings]
  )

  return (
    <>
      <PageHead title="Dashboard" subtitle="Everything on the books right now" />

      <div className="astats">
        <Stat icon="building" label="Projects" value={projects.length} sub={`${stats.live} in progress`} />
        <Stat icon="people" label="Customers" value={customers.length} />
        <Stat icon="layers" label="Built-up area" value={`${stats.builtUp.toLocaleString('en-IN')} sq ft`} sub="across all projects" tone="amber" />
        <Stat icon="rupee" label="Payments received" value={inr(stats.received)} tone="green" />
      </div>

      {/* -------------------------------------------- money across the book */}
      {(book.estimated > 0 || book.spent > 0) && (
        <Card
          title="Money across all projects"
          action={
            <Link to="/admin/costs" className="abtn abtn--ghost abtn--sm">
              Full costing report
            </Link>
          }
        >
          <div className="acost">
            <div>
              <span>Estimated value</span>
              <strong>{inr(book.estimated)}</strong>
            </div>
            <div>
              <span>Spent on site</span>
              <strong>{inr(book.spent)}</strong>
            </div>
            <div>
              <span>Billed</span>
              <strong>{inr(book.billed)}</strong>
            </div>
            <div>
              <span>Received</span>
              <strong className="apos">{inr(book.received)}</strong>
            </div>
            <div>
              <span>Outstanding</span>
              <strong className={book.outstanding ? 'aneg' : ''}>{inr(book.outstanding)}</strong>
            </div>
          </div>
          {overdueBills.length > 0 && (
            <div className="anotice anotice--warn" style={{ marginTop: 14 }}>
              <Icon name="clock" size={16} />
              {overdueBills.length} bill{overdueBills.length > 1 ? 's are' : ' is'} past the due date:{' '}
              {overdueBills
                .slice(0, 3)
                .map((b) => `${b.billNumber} (${b.project?.name || 'unknown'})`)
                .join(', ')}
            </div>
          )}
        </Card>
      )}

      <div className="agrid agrid--sidebar">
        <div className="astack">
          <Card
            title="Active projects"
            action={
              <Link to="/admin/projects" className="abtn abtn--ghost abtn--sm">
                All projects
              </Link>
            }
            pad={false}
          >
            {active.length === 0 ? (
              <EmptyState
                icon="building"
                title="Nothing in progress"
                text="Create a project or move one to Approved / In Progress."
                action={
                  <Link to="/admin/projects" className="abtn abtn--primary">
                    Go to projects
                  </Link>
                }
              />
            ) : (
              <div className="atable-wrap">
                <table className="atable">
                  <thead>
                    <tr>
                      <th>Project</th>
                      <th>Status</th>
                      <th>Target</th>
                      <th style={{ width: 170 }}>Design set</th>
                    </tr>
                  </thead>
                  <tbody>
                    {active.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <Link to={`/admin/projects/${p.id}`} className="alink alink--strong">
                            {p.name}
                          </Link>
                          <div className="amuted aclip">{p.siteAddress}</div>
                        </td>
                        <td>
                          <StatusPill value={p.status} tone={PROJECT_STATUS_TONE[p.status]} />
                        </td>
                        <td>{p.completionDate ? shortDate(p.completionDate) : '—'}</td>
                        <td>
                          <Progress value={p.design} tone="green" />
                          <span className="amuted" style={{ fontSize: '0.78rem' }}>
                            {p.design}% of {p.sheets} sheets
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>

          <Card
            title="Drawings needing attention"
            action={
              <Link to="/admin/drawings" className="abtn abtn--ghost abtn--sm">
                Full register
              </Link>
            }
            pad={false}
          >
            {needsAttention.length === 0 ? (
              <EmptyState icon="check" title="Nothing pending" text="Every drawing is either approved or not yet started." />
            ) : (
              <ul className="adoclist">
                {needsAttention.map((d) => (
                  <li key={d.id}>
                    <span className="adoclist__icon">
                      <Icon name="ruler" size={18} />
                    </span>
                    <div>
                      <strong>
                        {d.sheetNumber ? `${d.sheetNumber} · ` : ''}
                        {d.title}
                      </strong>
                      <span className="amuted">
                        {d.type} · {d.revision} · {d.project?.name || 'Unknown project'}
                      </span>
                    </div>
                    <div className="adoclist__acts">
                      <StatusPill value={d.status} tone={DRAWING_STATUS_TONE[d.status]} />
                      {d.project && (
                        <Link className="abtn abtn--ghost abtn--sm" to={`/admin/projects/${d.projectId}?tab=drawings`}>
                          Open
                        </Link>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <div className="astack">
          <Card title="Projects by status">
            {byStatus.length === 0 ? (
              <p className="amuted" style={{ margin: 0 }}>
                No projects yet.
              </p>
            ) : (
              <ul className="amini">
                {byStatus.map((r) => (
                  <li key={r.status}>
                    <StatusPill value={r.status} tone={PROJECT_STATUS_TONE[r.status]} />
                    <span className="astrong">{r.count}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card
            title="Recent payments"
            action={
              <Link to="/admin/customers" className="abtn abtn--ghost abtn--sm">
                Customers
              </Link>
            }
          >
            {recentPayments.length === 0 ? (
              <p className="amuted" style={{ margin: 0 }}>
                No payments recorded.
              </p>
            ) : (
              <ul className="amini">
                {recentPayments.map((p) => (
                  <li key={p.id}>
                    <span>
                      {p.customer?.name || 'Unknown'}
                      <small className="amuted"> · {shortDate(p.date)}</small>
                    </span>
                    <span className="astrong">{inr(p.amount)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card title="Activities in progress">
            {behind.length === 0 ? (
              <p className="amuted" style={{ margin: 0 }}>
                No activity is currently open on site.
              </p>
            ) : (
              <ul className="amini">
                {behind.map((s) => (
                  <li key={s.id}>
                    <span>
                      {s.name}
                      <small className="amuted"> · {s.project?.name || 'unknown'}</small>
                    </span>
                    <Link
                      className="abtn abtn--ghost abtn--sm"
                      to={`/admin/projects/${s.projectId}?tab=progress`}
                    >
                      Open
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card title="Pending design work">
            <div className="astat astat--plain">
              <span className="astat__icon">
                <Icon name="ruler" size={20} />
              </span>
              <div>
                <div className="astat__value">{stats.pending}</div>
                <div className="astat__label">drawings not yet approved</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}
