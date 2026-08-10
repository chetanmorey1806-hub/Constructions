import { useMemo } from 'react'
import { useCollection } from './hooks.js'
import { estimateAmount, labourAmount, materialAmount, n, sumBy } from './schema.js'
import { completionPct, workQuantity, workTotal } from './works.js'

/**
 * Rolls modules 5–9 into the numbers a contractor actually looks at:
 * what was quoted, what has been spent, what has been billed and what came in.
 *
 * Pass a projectId for one site, or nothing for the whole book.
 */
export function useCosts(projectId) {
  const mine = (r) => !projectId || r.projectId === projectId

  const estimate = useCollection('estimateItems', { filter: mine })
  const materials = useCollection('materials', { filter: mine })
  const labour = useCollection('labour', { filter: mine })
  const bills = useCollection('bills', { filter: mine })
  const payments = useCollection('payments', { filter: mine })
  const activities = useCollection('activities', { filter: mine })
  const rccWorks = useCollection('rccWorks', { filter: mine })
  const workItems = useCollection('workItems', { filter: mine })

  return useMemo(() => {
    const estimated = sumBy(estimate, estimateAmount)
    const materialCost = sumBy(materials, materialAmount)
    const labourCost = sumBy(labour, labourAmount)
    const spent = materialCost + labourCost
    const billed = sumBy(
      bills.filter((b) => b.status !== 'Cancelled' && b.status !== 'Draft'),
      (b) => n(b.amount)
    )
    const received = sumBy(payments, (p) => n(p.amount))

    // Physical progress blends the process checklist with the measured work.
    const processRows = [...activities, ...rccWorks]
    const processPct = completionPct(processRows, () => 1)
    const worksPct = completionPct(workItems, workQuantity)
    const parts = [processRows.length ? processPct : null, workItems.length ? worksPct : null].filter(
      (v) => v !== null
    )
    const physical = parts.length ? Math.round(parts.reduce((a, b) => a + b, 0) / parts.length) : 0
    const done = processRows.filter((s) => s.status === 'Done').length + workItems.filter((w) => w.status === 'Done').length
    /* Value of everything measured in modules 6-13 (not the same as money spent). */
    const measured = sumBy(workItems, workTotal)

    return {
      estimate,
      materials,
      labour,
      bills,
      payments,
      activities,
      rccWorks,
      workItems,

      estimated,
      materialCost,
      labourCost,
      spent,
      billed,
      received,

      /** Left to invoice against the estimate. */
      unbilled: Math.max(0, estimated - billed),
      /** Invoiced but not yet in the bank. */
      outstanding: Math.max(0, billed - received),
      /** Estimate minus what the work has cost so far. */
      margin: estimated - spent,
      marginPct: estimated ? Math.round(((estimated - spent) / estimated) * 100) : 0,
      /** How much of the estimate the spend has eaten. */
      burnPct: estimated ? Math.min(999, Math.round((spent / estimated) * 100)) : 0,
      overBudget: estimated > 0 && spent > estimated,

      measured,
      stagesDone: done,
      stageCount: processRows.length + workItems.length,
      processPct,
      worksPct,
      physical,
    }
  }, [estimate, materials, labour, bills, payments, activities, rccWorks, workItems])
}
