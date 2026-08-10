import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../../components/Icon.jsx'
import { useCollection } from '../db/hooks.js'
import {
  PROJECT_STATUS_TONE,
  estimateAmount,
  inr,
  labourAmount,
  materialAmount,
  n,
  sumBy,
} from '../db/schema.js'
import { completionPct, workQuantity } from '../db/works.js'
import { Card, EmptyState, PageHead, Progress, Stat, StatusPill } from '../components/ui.jsx'

/** Estimate vs spend vs billed vs received, for every project on the books. */
export default function CostReport() {
  const projects = useCollection('projects')
  const estimateItems = useCollection('estimateItems')
  const materials = useCollection('materials')
  const labour = useCollection('labour')
  const bills = useCollection('bills')
  const payments = useCollection('payments')
  const activities = useCollection('activities')
  const rccWorks = useCollection('rccWorks')
  const workItems = useCollection('workItems')

  const rows = useMemo(
    () =>
      projects
        .map((p) => {
          const mine = (r) => r.projectId === p.id
          const estimated = sumBy(estimateItems.filter(mine), estimateAmount)
          const materialCost = sumBy(materials.filter(mine), materialAmount)
          const labourCost = sumBy(labour.filter(mine), labourAmount)
          const spent = materialCost + labourCost
          const billed = sumBy(
            bills.filter((b) => mine(b) && b.status !== 'Draft' && b.status !== 'Cancelled'),
            (b) => n(b.amount)
          )
          const received = sumBy(payments.filter(mine), (r) => n(r.amount))
          const proc = [...activities.filter(mine), ...rccWorks.filter(mine)]
          const works = workItems.filter(mine)
          const parts = [
            proc.length ? completionPct(proc, () => 1) : null,
            works.length ? completionPct(works, workQuantity) : null,
          ].filter((v) => v !== null)
          const physical = parts.length ? Math.round(parts.reduce((a, b) => a + b, 0) / parts.length) : 0
          return {
            ...p,
            estimated,
            materialCost,
            labourCost,
            spent,
            billed,
            received,
            physical,
            outstanding: Math.max(0, billed - received),
            margin: estimated - spent,
            burn: estimated ? Math.round((spent / estimated) * 100) : 0,
          }
        })
        .sort((a, b) => b.estimated - a.estimated),
    [projects, estimateItems, materials, labour, bills, payments, activities, rccWorks, workItems]
  )

  const totals = useMemo(
    () => ({
      estimated: sumBy(rows, (r) => r.estimated),
      material: sumBy(rows, (r) => r.materialCost),
      labour: sumBy(rows, (r) => r.labourCost),
      spent: sumBy(rows, (r) => r.spent),
      billed: sumBy(rows, (r) => r.billed),
      received: sumBy(rows, (r) => r.received),
      outstanding: sumBy(rows, (r) => r.outstanding),
    }),
    [rows]
  )

  const costed = rows.filter((r) => r.estimated > 0 || r.spent > 0)

  return (
    <>
      <PageHead
        title="Costing & billing"
        subtitle="What was quoted, what it has cost, what has been billed and what came in"
      />

      <div className="astats">
        <Stat icon="doc" label="Estimated value" value={inr(totals.estimated)} sub={`${rows.length} projects`} />
        <Stat
          icon="brick"
          label="Spent on site"
          value={inr(totals.spent)}
          sub={`${inr(totals.material)} material · ${inr(totals.labour)} labour`}
          tone="amber"
        />
        <Stat icon="rupee" label="Received" value={inr(totals.received)} sub={`${inr(totals.billed)} billed`} tone="green" />
        <Stat icon="clock" label="Outstanding" value={inr(totals.outstanding)} sub="billed but not received" />
      </div>

      <Card title={`Project costing (${costed.length})`} pad={false}>
        {costed.length === 0 ? (
          <EmptyState
            icon="rupee"
            title="No costing recorded yet"
            text="Open a project and build its estimate, then log material and labour against it."
            action={
              <Link to="/admin/projects" className="abtn abtn--primary">
                Go to projects
              </Link>
            }
          />
        ) : (
          <div className="atable-wrap">
            <table className="atable atable--wide">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Status</th>
                  <th className="num">Estimate</th>
                  <th className="num">Material</th>
                  <th className="num">Labour</th>
                  <th className="num">Spent</th>
                  <th className="num">Margin</th>
                  <th style={{ width: 130 }}>Burn</th>
                  <th className="num">Billed</th>
                  <th className="num">Received</th>
                  <th className="num">Outstanding</th>
                </tr>
              </thead>
              <tbody>
                {costed.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <Link to={`/admin/projects/${r.id}?tab=estimate`} className="alink alink--strong">
                        {r.name}
                      </Link>
                      <div className="amuted">{r.physical}% built</div>
                    </td>
                    <td>
                      <StatusPill value={r.status} tone={PROJECT_STATUS_TONE[r.status]} />
                    </td>
                    <td className="num">{inr(r.estimated)}</td>
                    <td className="num">{inr(r.materialCost)}</td>
                    <td className="num">{inr(r.labourCost)}</td>
                    <td className="num astrong">{inr(r.spent)}</td>
                    <td className={`num astrong ${r.margin >= 0 ? 'apos' : 'aneg'}`}>{inr(r.margin)}</td>
                    <td>
                      <Progress value={Math.min(100, r.burn)} tone={r.burn > 100 ? 'red' : 'amber'} />
                      <span className="amuted" style={{ fontSize: '0.76rem' }}>
                        {r.burn}%
                      </span>
                    </td>
                    <td className="num">{inr(r.billed)}</td>
                    <td className="num">{inr(r.received)}</td>
                    <td className={`num ${r.outstanding ? 'aneg astrong' : 'amuted'}`}>
                      {r.outstanding ? inr(r.outstanding) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={2}>Totals</td>
                  <td className="num">{inr(totals.estimated)}</td>
                  <td className="num">{inr(totals.material)}</td>
                  <td className="num">{inr(totals.labour)}</td>
                  <td className="num astrong">{inr(totals.spent)}</td>
                  <td className={`num astrong ${totals.estimated - totals.spent >= 0 ? 'apos' : 'aneg'}`}>
                    {inr(totals.estimated - totals.spent)}
                  </td>
                  <td />
                  <td className="num">{inr(totals.billed)}</td>
                  <td className="num">{inr(totals.received)}</td>
                  <td className="num astrong">{inr(totals.outstanding)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </Card>

      {rows.some((r) => r.estimated === 0 && r.spent === 0) && (
        <Card title="Projects with no costing">
          <ul className="amini">
            {rows
              .filter((r) => r.estimated === 0 && r.spent === 0)
              .map((r) => (
                <li key={r.id}>
                  <span>{r.name}</span>
                  <Link className="abtn abtn--ghost abtn--sm" to={`/admin/projects/${r.id}?tab=estimate`}>
                    <Icon name="doc" size={14} />
                    Build estimate
                  </Link>
                </li>
              ))}
          </ul>
        </Card>
      )}
    </>
  )
}
