import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCollection } from '../db/hooks.js'
import { DRAWING_STATUS, DRAWING_STATUS_TONE, DRAWING_TYPES, fileSize, shortDate } from '../db/schema.js'
import { Card, EmptyState, PageHead, SearchBox, Select, StatusPill, Toolbar } from '../components/ui.jsx'

/** Every drawing across every project, for the design team's daily view. */
export default function DrawingRegister() {
  const drawings = useCollection('drawings')
  const projects = useCollection('projects')
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('All')
  const [type, setType] = useState('All')
  const [project, setProject] = useState('All')

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase()
    return drawings
      .map((d) => ({ ...d, project: projects.find((p) => p.id === d.projectId) }))
      .filter((d) => status === 'All' || d.status === status)
      .filter((d) => type === 'All' || d.type === type)
      .filter((d) => project === 'All' || d.projectId === project)
      .filter((d) =>
        !term
          ? true
          : [d.title, d.sheetNumber, d.type, d.drawnBy, d.project?.name].some((v) =>
              String(v || '').toLowerCase().includes(term)
            )
      )
      .sort((a, b) => (a.project?.name || '').localeCompare(b.project?.name || '') || a.type.localeCompare(b.type))
  }, [drawings, projects, q, status, type, project])

  const counts = useMemo(
    () =>
      DRAWING_STATUS.reduce(
        (acc, s) => ({ ...acc, [s]: drawings.filter((d) => d.status === s).length }),
        { All: drawings.length }
      ),
    [drawings]
  )

  return (
    <>
      <PageHead
        title="Drawing register"
        subtitle={`${drawings.length} sheets across ${projects.length} projects`}
      />

      <Toolbar>
        <SearchBox value={q} onChange={setQ} placeholder="Search sheet no., title, type or draughtsman…" />
        <Select
          id="reg-project"
          value={project}
          onChange={(e) => setProject(e.target.value)}
          options={[{ value: 'All', label: 'All projects' }, ...projects.map((p) => ({ value: p.id, label: p.name }))]}
        />
        <Select
          id="reg-type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          options={['All', ...DRAWING_TYPES]}
        />
        <Select
          id="reg-status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          options={['All', ...DRAWING_STATUS].map((s) => ({ value: s, label: `${s} (${counts[s] ?? 0})` }))}
        />
      </Toolbar>

      <Card pad={false}>
        {rows.length === 0 ? (
          <EmptyState
            icon="ruler"
            title={drawings.length ? 'Nothing matches those filters' : 'No drawings yet'}
            text={
              drawings.length
                ? 'Clear the search or widen the filters.'
                : 'Open a project and add drawings from its Planning & Design tab.'
            }
            action={
              !drawings.length && (
                <Link to="/admin/projects" className="abtn abtn--primary">
                  Go to projects
                </Link>
              )
            }
          />
        ) : (
          <div className="atable-wrap">
            <table className="atable">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Sheet</th>
                  <th>Type</th>
                  <th>Title</th>
                  <th>Rev</th>
                  <th>Drawn / Checked</th>
                  <th>Date</th>
                  <th>File</th>
                  <th>Status</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {rows.map((d) => (
                  <tr key={d.id}>
                    <td>
                      {d.project ? (
                        <Link to={`/admin/projects/${d.projectId}?tab=drawings`} className="alink">
                          {d.project.name}
                        </Link>
                      ) : (
                        <span className="amuted">—</span>
                      )}
                    </td>
                    <td className="astrong">{d.sheetNumber || '—'}</td>
                    <td>{d.type}</td>
                    <td>{d.title}</td>
                    <td>{d.revision}</td>
                    <td className="amuted">
                      {d.drawnBy || '—'}
                      {d.checkedBy ? ` / ${d.checkedBy}` : ''}
                    </td>
                    <td>{d.drawingDate ? shortDate(d.drawingDate) : '—'}</td>
                    <td className="amuted">{d.fileId ? fileSize(d.fileSize) : '—'}</td>
                    <td>
                      <StatusPill value={d.status} tone={DRAWING_STATUS_TONE[d.status]} />
                    </td>
                    <td className="num">
                      <Link to={`/admin/projects/${d.projectId}?tab=drawings`} className="abtn abtn--ghost abtn--sm">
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
    </>
  )
}
