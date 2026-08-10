import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../../components/Icon.jsx'
import { useCollection } from '../db/hooks.js'
import { PROJECT_STATUS_TONE } from '../db/schema.js'
import {
  CONSTRUCTION_STAGES,
  WORK_SHEETS,
  completionPct,
  workQuantity,
} from '../db/works.js'
import { Card, EmptyState, PageHead, Progress, StatusPill } from '../components/ui.jsx'

/**
 * Module 23 — Work Progress Tracking.
 * One bar per construction stage and per work category, weighted by measured
 * quantity so a 900 sq ft wall counts more than a 40 sq ft one.
 */
export function progressRows({ activities, rccWorks, workItems }) {
  const stageRows = CONSTRUCTION_STAGES.map((s) => {
    const rows =
      s.key === 'rcc'
        ? [...activities.filter((a) => a.stageKey === s.key), ...rccWorks]
        : activities.filter((a) => a.stageKey === s.key)
    return { key: s.key, label: s.name, icon: s.icon, count: rows.length, pct: completionPct(rows, () => 1) }
  })

  const sheetRows = WORK_SHEETS.map((s) => {
    const rows = workItems.filter((r) => r.sheet === s.key)
    return { key: s.key, label: s.name, icon: s.icon, count: rows.length, pct: completionPct(rows, workQuantity) }
  })

  return [...stageRows, ...sheetRows]
}

/** Reusable bar list — used on the project overview and the global page. */
export function ProgressBars({ rows, projectId, emptyHint }) {
  const live = rows.filter((r) => r.count > 0)
  if (live.length === 0) {
    return (
      <EmptyState
        icon="layers"
        title="Nothing to track yet"
        text={emptyHint || 'Set up the construction process and add work measurements to see progress here.'}
      />
    )
  }
  return (
    <ul className="aprogbars">
      {live.map((r) => (
        <li key={r.key}>
          <span className="aprogbars__name">
            <Icon name={r.icon} size={15} />
            {r.label}
          </span>
          <Progress value={r.pct} tone={r.pct === 100 ? 'green' : r.pct === 0 ? 'red' : 'amber'} />
          <span className="aprogbars__pct">{r.pct}%</span>
          <span className="aprogbars__n amuted">{r.count} items</span>
        </li>
      ))}
    </ul>
  )
}

/** Global page — every project's progress side by side. */
export default function WorkProgress() {
  const projects = useCollection('projects')
  const activities = useCollection('activities')
  const rccWorks = useCollection('rccWorks')
  const workItems = useCollection('workItems')

  const perProject = useMemo(
    () =>
      projects
        .map((p) => {
          const scope = {
            activities: activities.filter((a) => a.projectId === p.id),
            rccWorks: rccWorks.filter((r) => r.projectId === p.id),
            workItems: workItems.filter((r) => r.projectId === p.id),
          }
          const rows = progressRows(scope)
          const tracked = rows.filter((r) => r.count > 0)
          const overall = tracked.length
            ? Math.round(tracked.reduce((t, r) => t + r.pct, 0) / tracked.length)
            : 0
          return { ...p, rows, tracked: tracked.length, overall }
        })
        .filter((p) => p.tracked > 0)
        .sort((a, b) => b.overall - a.overall),
    [projects, activities, rccWorks, workItems]
  )

  return (
    <>
      <PageHead
        title="Construction progress"
        subtitle="Stage-wise and trade-wise completion, weighted by measured quantity"
      />

      {perProject.length === 0 ? (
        <Card>
          <EmptyState
            icon="layers"
            title="No project is being tracked yet"
            text="Open a project, set up the Construction Process, and add work measurements."
            action={
              <Link to="/admin/projects" className="abtn abtn--primary">
                Go to projects
              </Link>
            }
          />
        </Card>
      ) : (
        perProject.map((p) => (
          <Card
            key={p.id}
            title={p.name}
            action={
              <div className="acard__actions">
                <StatusPill value={p.status} tone={PROJECT_STATUS_TONE[p.status]} />
                <strong>{p.overall}%</strong>
                <Link className="abtn abtn--ghost abtn--sm" to={`/admin/projects/${p.id}?tab=process`}>
                  Open
                </Link>
              </div>
            }
          >
            <ProgressBars rows={p.rows} projectId={p.id} />
          </Card>
        ))
      )}
    </>
  )
}
