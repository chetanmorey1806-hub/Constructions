import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Icon from '../../components/Icon.jsx'
import * as store from '../db/storage.js'
import { deleteFiles } from '../db/files.js'
import { useCollection, useRecord } from '../db/hooks.js'
import { useCosts } from '../db/useCosts.js'
import { PROJECT_STATUS, PROJECT_STATUS_TONE, inr, shortDate } from '../db/schema.js'
import {
  Card,
  ConfirmButton,
  EmptyState,
  PageHead,
  Progress,
  Select,
  Stat,
  StatusPill,
} from '../components/ui.jsx'
import { ProjectFormModal } from './ProjectList.jsx'
import PlotPanel from './PlotPanel.jsx'
import DrawingPanel from './DrawingPanel.jsx'
import EstimatePanel from './EstimatePanel.jsx'
import { LabourPanel, MaterialPanel } from './SiteCostPanel.jsx'
import ProcessPanel from './ProcessPanel.jsx'
import WorkSheetPanel from './WorkSheetPanel.jsx'
import { ProgressBars, progressRows } from './WorkProgress.jsx'
import BillingPanel from './BillingPanel.jsx'

const TABS = [
  { key: 'overview', label: 'Overview', icon: 'layers' },
  { key: 'plot', label: 'Land & Plot', icon: 'pin' },
  { key: 'drawings', label: 'Planning & Design', icon: 'ruler' },
  { key: 'estimate', label: 'Estimate', icon: 'doc' },
  { key: 'materials', label: 'Materials', icon: 'brick' },
  { key: 'labour', label: 'Labour', icon: 'people' },
  { key: 'process', label: 'Construction Process', icon: 'check' },
  { key: 'works', label: 'Work Measurement', icon: 'brick' },
  { key: 'billing', label: 'Billing', icon: 'rupee' },
]

/** Collections wiped along with the project. */
const OWNED = [
  'drawings', 'plots', 'payments', 'estimateItems', 'materials', 'labour',
  'activities', 'rccWorks', 'workItems', 'bills',
]

export default function ProjectWorkspace() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const tab = TABS.some((t) => t.key === params.get('tab')) ? params.get('tab') : 'overview'

  const project = useRecord('projects', id)
  const customers = useCollection('customers')
  const drawings = useCollection('drawings', { filter: (d) => d.projectId === id })
  const costs = useCosts(id)
  const [editing, setEditing] = useState(false)

  const customer = customers.find((c) => c.id === project?.customerId)
  const approved = drawings.filter((d) => d.status === 'Approved').length
  const designPct = drawings.length ? Math.round((approved / drawings.length) * 100) : 0
  const goto = (k) => setParams(k === 'overview' ? {} : { tab: k })

  if (!project) {
    return (
      <EmptyState
        icon="building"
        title="Project not found"
        text="This project may have been deleted."
        action={
          <Link to="/admin/projects" className="abtn abtn--primary">
            Back to projects
          </Link>
        }
      />
    )
  }

  const removeProject = async () => {
    const docs = store.where('documents', (d) => d.ownerType === 'plot' && d.ownerId === id)
    const draws = store.where('drawings', (d) => d.projectId === id)
    await deleteFiles([...docs.map((d) => d.fileId), ...draws.map((d) => d.fileId)])
    store.removeWhere('documents', (d) => d.ownerType === 'plot' && d.ownerId === id)
    OWNED.forEach((c) => store.removeWhere(c, (r) => r.projectId === id))
    store.remove('projects', id)
    navigate('/admin/projects')
  }

  const tabCount = {
    drawings: drawings.length,
    estimate: costs.estimate.length,
    materials: costs.materials.length,
    labour: costs.labour.length,
    process: costs.activities.length + costs.rccWorks.length,
    works: costs.workItems.length,
    billing: costs.bills.length,
  }

  return (
    <>
      <PageHead
        title={project.name}
        subtitle={project.siteAddress}
        back={
          <Link to="/admin/projects" className="acrumb">
            <Icon name="arrow" size={14} style={{ transform: 'rotate(180deg)' }} />
            Projects
          </Link>
        }
      >
        <label className="astatus-select">
          <span>Status</span>
          <Select
            id="project-status"
            value={project.status}
            onChange={(e) => store.update('projects', id, { status: e.target.value })}
            options={PROJECT_STATUS}
          />
        </label>
        <button type="button" className="abtn abtn--ghost" onClick={() => setEditing(true)}>
          Edit project
        </button>
        <ConfirmButton
          label="Delete"
          question={`Delete "${project.name}"? Its plot record, drawings, estimate, material and labour logs, stages, bills and payments all go with it.`}
          onConfirm={removeProject}
        />
      </PageHead>

      <div className="atabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            className={`atab${tab === t.key ? ' is-active' : ''}`}
            onClick={() => goto(t.key)}
          >
            <Icon name={t.icon} size={16} />
            {t.label}
            {tabCount[t.key] > 0 && <span className="atab__count">{tabCount[t.key]}</span>}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <Overview
          project={project}
          customer={customer}
          costs={costs}
          drawings={drawings}
          designPct={designPct}
          approved={approved}
          onGoto={goto}
        />
      )}
      {tab === 'plot' && <PlotPanel projectId={id} />}
      {tab === 'drawings' && <DrawingPanel projectId={id} />}
      {tab === 'estimate' && <EstimatePanel projectId={id} spent={costs.spent} />}
      {tab === 'materials' && <MaterialPanel projectId={id} />}
      {tab === 'labour' && <LabourPanel projectId={id} />}
      {tab === 'process' && <ProcessPanel project={project} />}
      {tab === 'works' && <WorkSheetPanel project={project} />}
      {tab === 'billing' && (
        <BillingPanel project={project} customer={customer} estimated={costs.estimated} />
      )}

      <ProjectFormModal
        open={editing}
        project={project}
        customers={customers}
        onClose={() => setEditing(false)}
      />
    </>
  )
}

/* ------------------------------------------------------------ overview */
function Overview({ project, customer, costs, drawings, designPct, approved, onGoto }) {
  const days = useMemo(() => {
    if (!project.startDate || !project.completionDate) return null
    const start = new Date(project.startDate)
    const end = new Date(project.completionDate)
    const today = new Date()
    const total = Math.max(1, (end - start) / 86400000)
    const done = Math.min(total, Math.max(0, (today - start) / 86400000))
    return { pct: Math.round((done / total) * 100), left: Math.round((end - today) / 86400000) }
  }, [project.startDate, project.completionDate])

  return (
    <div className="astack">
      <div className="astats">
        <Stat
          icon="ruler"
          label="Plot area"
          value={project.plotArea ? `${project.plotArea} sq ft` : '—'}
          sub={project.plotLength && project.plotWidth ? `${project.plotLength} × ${project.plotWidth} ft` : null}
        />
        <Stat
          icon="layers"
          label="Built-up area"
          value={project.builtUpArea ? `${project.builtUpArea} sq ft` : '—'}
          sub={`${project.floors} floor${project.floors === '1' ? '' : 's'}`}
        />
        <Stat
          icon="check"
          label="Site progress"
          value={`${costs.physical}%`}
          sub={costs.stageCount ? `${costs.stagesDone} of ${costs.stageCount} stages done` : 'no stages set'}
          tone="green"
        />
        <Stat
          icon="doc"
          label="Drawings approved"
          value={`${approved} / ${drawings.length}`}
          sub={`${designPct}% of the set`}
          tone="amber"
        />
      </div>

      {/* ------------------------------------------------ money at a glance */}
      <Card
        title="Construction progress"
        action={
          <button type="button" className="abtn abtn--ghost abtn--sm" onClick={() => onGoto('process')}>
            Open process
          </button>
        }
      >
        <ProgressBars
          rows={progressRows({
            activities: costs.activities,
            rccWorks: costs.rccWorks,
            workItems: costs.workItems,
          })}
          emptyHint="Set up the Construction Process tab, then measure the work in the Work Measurement tab."
        />
      </Card>

      <Card
        title="Cost position"
        action={
          <button type="button" className="abtn abtn--ghost abtn--sm" onClick={() => onGoto('estimate')}>
            Open estimate
          </button>
        }
      >
        {costs.estimated === 0 && costs.spent === 0 ? (
          <EmptyState
            icon="rupee"
            title="No costing yet"
            text="Add the bill of quantities to set an estimated value, then log materials and labour against it."
            action={
              <button type="button" className="abtn abtn--primary" onClick={() => onGoto('estimate')}>
                Build the estimate
              </button>
            }
          />
        ) : (
          <>
            <div className="acost">
              <div>
                <span>Estimated</span>
                <strong>{inr(costs.estimated)}</strong>
              </div>
              <div>
                <span>Material</span>
                <strong>{inr(costs.materialCost)}</strong>
              </div>
              <div>
                <span>Labour</span>
                <strong>{inr(costs.labourCost)}</strong>
              </div>
              <div>
                <span>Spent</span>
                <strong className={costs.overBudget ? 'aneg' : ''}>{inr(costs.spent)}</strong>
              </div>
              <div>
                <span>{costs.margin >= 0 ? 'Margin' : 'Over budget'}</span>
                <strong className={costs.margin >= 0 ? 'apos' : 'aneg'}>{inr(Math.abs(costs.margin))}</strong>
              </div>
            </div>

            <div className="aschedule" style={{ marginTop: 16 }}>
              <div>
                <span className="amuted">Spend against estimate</span>
                <strong>{costs.burnPct}%</strong>
              </div>
              <Progress value={Math.min(100, costs.burnPct)} tone={costs.overBudget ? 'red' : 'amber'} />
            </div>

            <div className="aschedule" style={{ marginTop: 14 }}>
              <div>
                <span className="amuted">
                  Billed {inr(costs.billed)} · received {inr(costs.received)}
                  {costs.outstanding > 0 && ` · ${inr(costs.outstanding)} outstanding`}
                </span>
                <strong>{costs.billed ? Math.round((costs.received / costs.billed) * 100) : 0}%</strong>
              </div>
              <Progress value={costs.billed ? (costs.received / costs.billed) * 100 : 0} tone="green" />
            </div>
          </>
        )}
      </Card>

      <div className="agrid agrid--sidebar">
        <div className="astack">
          <Card title="Project details">
            <dl className="adl adl--2">
              <dt>Construction type</dt>
              <dd>{project.constructionType}</dd>
              <dt>Status</dt>
              <dd>
                <StatusPill value={project.status} tone={PROJECT_STATUS_TONE[project.status]} />
              </dd>
              <dt>Start date</dt>
              <dd>{shortDate(project.startDate)}</dd>
              <dt>Expected completion</dt>
              <dd>{shortDate(project.completionDate)}</dd>
              <dt>Number of floors</dt>
              <dd>{project.floors}</dd>
              <dt>Created</dt>
              <dd>{shortDate(project.createdAt)}</dd>
              <dt>Site address</dt>
              <dd className="adl__wide">{project.siteAddress}</dd>
            </dl>
          </Card>

          {days && (
            <Card title="Schedule">
              <div className="aschedule">
                <div>
                  <span className="amuted">Time elapsed</span>
                  <strong>{days.pct}%</strong>
                </div>
                <Progress value={Math.min(100, days.pct)} tone={days.left < 0 ? 'red' : 'amber'} />
                <p className="amuted" style={{ margin: '10px 0 0' }}>
                  {days.left >= 0
                    ? `${days.left} days remaining against the contract date of ${shortDate(project.completionDate)}.`
                    : `${Math.abs(days.left)} days past the contract date of ${shortDate(project.completionDate)}.`}
                  {costs.stageCount > 0 &&
                    ` Site work stands at ${costs.physical}% — ${
                      costs.physical >= days.pct ? 'ahead of' : 'behind'
                    } the elapsed time.`}
                </p>
              </div>
            </Card>
          )}
        </div>

        <div className="astack">
          <Card title="Customer">
            {customer ? (
              <>
                <Link to={`/admin/customers/${customer.id}`} className="alink alink--strong">
                  {customer.name}
                </Link>
                <dl className="adl" style={{ marginTop: 12 }}>
                  <dt>Mobile</dt>
                  <dd>
                    <a className="alink" href={`tel:${customer.mobile.replace(/\s/g, '')}`}>
                      {customer.mobile}
                    </a>
                  </dd>
                  <dt>Email</dt>
                  <dd>{customer.email || '—'}</dd>
                  <dt>City</dt>
                  <dd>{customer.city || '—'}</dd>
                </dl>
              </>
            ) : (
              <p className="amuted" style={{ margin: 0 }}>
                No customer linked. Edit the project to attach an owner.
              </p>
            )}
          </Card>

          <Card title="Jump to">
            <div className="alinks">
              {TABS.filter((t) => t.key !== 'overview').map((t) => (
                <button key={t.key} type="button" className="abtn abtn--ghost" onClick={() => onGoto(t.key)}>
                  <Icon name={t.icon} size={16} />
                  {t.label}
                </button>
              ))}
            </div>
          </Card>

          {project.notes && (
            <Card title="Notes">
              <p className="anote">{project.notes}</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
