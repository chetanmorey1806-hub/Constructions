/**
 * Modules 5–13 — the construction process and the work categories under it.
 *
 * Module 5 is a stage → activity checklist, with the RCC stage additionally
 * tracked floor by floor (Ground Floor → Columns / Beams / Slab).
 * Modules 6–13 all share one "work sheet" shape: measured rows that derive a
 * quantity, a cost and a material consumption from the dimensions entered.
 */
import { n, newId, nowISO } from './schema.js'

/* ------------------------------------------------------------- floors */
const ORDINAL = [
  'Ground', 'First', 'Second', 'Third', 'Fourth', 'Fifth',
  'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth',
]
export const floorNames = (count) =>
  Array.from({ length: Math.max(1, Math.min(20, Number(count) || 1)) }, (_, i) =>
    `${ORDINAL[i] ?? `${i}th`} Floor`
  )

/* -------------------------------------------- module 5: process stages */
export const CONSTRUCTION_STAGES = [
  {
    key: 'site',
    name: 'Site Preparation',
    icon: 'road',
    activities: ['Site Cleaning', 'Land Leveling', 'Marking / Layout', 'Soil Testing', 'Excavation Planning'],
  },
  {
    key: 'foundation',
    name: 'Foundation',
    icon: 'structure',
    activities: [
      'Excavation',
      'PCC',
      'Footing',
      'Reinforcement',
      'Column Starter',
      'Footing Concrete',
      'Foundation Wall',
      'Backfilling',
      'Foundation Inspection',
    ],
  },
  {
    key: 'plinth',
    name: 'Plinth',
    icon: 'brick',
    activities: ['Plinth Beam', 'Filling', 'Soil / Murrum Filling', 'Compaction', 'Damp Proof Course', 'Plinth Level'],
  },
  {
    key: 'rcc',
    name: 'RCC Structure',
    icon: 'layers',
    floorwise: true,
    activities: ['Column', 'Beam', 'Slab', 'Reinforcement', 'Shuttering', 'Concrete', 'Curing'],
  },
]

export const RCC_ELEMENTS = ['Columns', 'Beams', 'Slab']

export const WORK_STATUS = ['Not started', 'In progress', 'Done', 'On hold']
export const WORK_STATUS_TONE = {
  'Not started': 'grey',
  'In progress': 'amber',
  Done: 'green',
  'On hold': 'red',
}
/** How much a row counts towards a progress bar. */
export const STATUS_WEIGHT = { 'Not started': 0, 'In progress': 0.5, Done: 1, 'On hold': 0.25 }

export const blankActivity = (projectId, stageKey, name, order = 0) => ({
  id: newId(),
  projectId,
  stageKey,
  name,
  order,
  status: 'Not started',
  startDate: '',
  endDate: '',
  remarks: '',
  createdAt: nowISO(),
})

export const blankRccWork = (projectId, floor, element, order = 0) => ({
  id: newId(),
  projectId,
  floor,
  element,
  order,
  status: 'Not started',
  castDate: '',
  concreteCuFt: '',
  steelKg: '',
  remarks: '',
  createdAt: nowISO(),
})

/* ------------------------------------------- modules 6–13: work sheets */

/** Rule-of-thumb consumption factors. Verify against your own mix designs. */
export const FACTORS = {
  brick: { unitsPerCuFt: 13.5, unitLabel: 'bricks', cementPerCuFt: 0.12, sandPerCuFt: 0.45 },
  aac: { unitsPerCuFt: 1.2, unitLabel: 'blocks', cementPerCuFt: 0.07, sandPerCuFt: 0.25 },
  plaster: {
    Internal: { mm: 12, mix: '1:6', cementPerSqFt: 0.017, sandPerSqFt: 0.09 },
    External: { mm: 20, mix: '1:4', cementPerSqFt: 0.037, sandPerSqFt: 0.13 },
    Ceiling: { mm: 6, mix: '1:4', cementPerSqFt: 0.011, sandPerSqFt: 0.04 },
    Bathroom: { mm: 12, mix: '1:4', cementPerSqFt: 0.024, sandPerSqFt: 0.08 },
    Waterproof: { mm: 20, mix: '1:3', cementPerSqFt: 0.045, sandPerSqFt: 0.12 },
  },
  paintLitresPerSqFt: { Primer: 0.008, Putty: 0.012, 'First Coat': 0.007, 'Second Coat': 0.006, Texture: 0.015, 'Waterproof Paint': 0.01 },
}

export const TILE_SIZES = [
  '300 × 300', '450 × 300', '600 × 600', '800 × 800', '1000 × 1000',
  '1200 × 600', '600 × 1200', '1200 × 1800', '2 × 2 ft', '4 × 2 ft',
]

/** Area of one tile in sq ft, from a "600 × 600" (mm) or "2 × 2 ft" label. */
export function tileAreaSqFt(size) {
  if (!size) return 0
  const ft = /ft/i.test(size)
  const [a, b] = size.replace(/ft/i, '').split(/[×x]/).map((s) => parseFloat(s.trim()))
  if (!a || !b) return 0
  return ft ? a * b : (a / 304.8) * (b / 304.8)
}

const sqft = (a, b) => n(a) * n(b)

/**
 * One config per work category. `quantity` derives the measured amount,
 * `consumption` returns the material take-off shown in the summary.
 */
export const WORK_SHEETS = [
  {
    key: 'brickwork',
    module: 6,
    name: 'Brick / Block Work',
    short: 'Brick & Block',
    icon: 'brick',
    unit: 'Sq ft',
    types: ['Brick Work', 'AAC Block Work', 'Internal Wall', 'External Wall', 'Partition Wall'],
    fields: [
      { id: 'material', label: 'Material', type: 'select', options: ['Brick', 'AAC Block'] },
      { id: 'thickness', label: 'Wall thickness (in)', type: 'num', placeholder: '9' },
      { id: 'length', label: 'Wall length (ft)', type: 'num', placeholder: '20', required: true },
      { id: 'height', label: 'Wall height (ft)', type: 'num', placeholder: '10', required: true },
      { id: 'doorCount', label: 'Door openings', type: 'num', placeholder: '1' },
      { id: 'doorW', label: 'Door width (ft)', type: 'num', placeholder: '3' },
      { id: 'doorH', label: 'Door height (ft)', type: 'num', placeholder: '7' },
      { id: 'winCount', label: 'Window openings', type: 'num', placeholder: '2' },
      { id: 'winW', label: 'Window width (ft)', type: 'num', placeholder: '4' },
      { id: 'winH', label: 'Window height (ft)', type: 'num', placeholder: '4' },
    ],
    gross: (r) => sqft(r.length, r.height),
    deduction: (r) => n(r.doorCount) * sqft(r.doorW, r.doorH) + n(r.winCount) * sqft(r.winW, r.winH),
    quantity(r) {
      return Math.max(0, this.gross(r) - this.deduction(r))
    },
    consumption(r) {
      const vol = this.quantity(r) * (n(r.thickness) / 12)
      const f = r.material === 'AAC Block' ? FACTORS.aac : FACTORS.brick
      return [
        { label: f.unitLabel, value: Math.ceil(vol * f.unitsPerCuFt), unit: 'nos' },
        { label: 'Cement', value: +(vol * f.cementPerCuFt).toFixed(1), unit: 'bags' },
        { label: 'Sand', value: +(vol * f.sandPerCuFt).toFixed(1), unit: 'cu ft' },
      ]
    },
  },
  {
    key: 'plaster',
    module: 7,
    name: 'Plastering',
    short: 'Plaster',
    icon: 'renovate',
    unit: 'Sq ft',
    types: ['Internal', 'External', 'Ceiling', 'Bathroom', 'Waterproof'],
    fields: [
      { id: 'length', label: 'Length (ft)', type: 'num', placeholder: '20', required: true },
      { id: 'height', label: 'Height (ft)', type: 'num', placeholder: '10', required: true },
      { id: 'deductions', label: 'Deductions (sq ft)', type: 'num', placeholder: '0', hint: 'Openings not plastered' },
    ],
    quantity: (r) => Math.max(0, sqft(r.length, r.height) - n(r.deductions)),
    consumption(r) {
      const f = FACTORS.plaster[r.type] || FACTORS.plaster.Internal
      const a = this.quantity(r)
      return [
        { label: `Cement (${f.mix})`, value: +(a * f.cementPerSqFt).toFixed(1), unit: 'bags' },
        { label: 'Sand', value: +(a * f.sandPerSqFt).toFixed(1), unit: 'cu ft' },
        { label: 'Thickness', value: f.mm, unit: 'mm' },
      ]
    },
  },
  {
    key: 'flooring',
    module: 8,
    name: 'Flooring & Tiling',
    short: 'Flooring',
    icon: 'tile',
    unit: 'Sq ft',
    types: ['Floor Tiles', 'Wall Tiles', 'Bathroom Tiles', 'Kitchen Tiles', 'Parking Tiles', 'Staircase Tiles', 'Marble', 'Granite'],
    fields: [
      { id: 'length', label: 'Room length (ft)', type: 'num', placeholder: '12', required: true },
      { id: 'width', label: 'Room width (ft)', type: 'num', placeholder: '10', required: true },
      { id: 'tileSize', label: 'Tile size (mm)', type: 'select', options: TILE_SIZES },
      { id: 'wastage', label: 'Wastage %', type: 'num', placeholder: '5' },
    ],
    quantity: (r) => sqft(r.length, r.width),
    consumption(r) {
      const area = this.quantity(r)
      const withWaste = area * (1 + n(r.wastage) / 100)
      const one = tileAreaSqFt(r.tileSize)
      return [
        { label: 'Tiles', value: one ? Math.ceil(withWaste / one) : 0, unit: 'nos' },
        { label: 'With wastage', value: Math.ceil(withWaste), unit: 'sq ft' },
        { label: 'Adhesive / cement', value: +(area * 0.035).toFixed(1), unit: 'bags' },
      ]
    },
  },
  {
    key: 'doors',
    module: 9,
    name: 'Doors & Windows',
    short: 'Doors & Windows',
    icon: 'interior',
    unit: 'Nos',
    types: ['Main Door', 'Internal Door', 'Bathroom Door', 'Window', 'Ventilator', 'Aluminium Window', 'UPVC Window', 'Glass Work', 'Door Hardware'],
    fields: [
      { id: 'count', label: 'Quantity (nos)', type: 'num', placeholder: '1', required: true },
      { id: 'width', label: 'Width (ft)', type: 'num', placeholder: '3' },
      { id: 'height', label: 'Height (ft)', type: 'num', placeholder: '7' },
      { id: 'material', label: 'Material / make', type: 'text', placeholder: 'Teak / Flush / UPVC' },
    ],
    quantity: (r) => n(r.count),
    consumption(r) {
      const area = n(r.count) * sqft(r.width, r.height)
      return [{ label: 'Total shutter area', value: +area.toFixed(1), unit: 'sq ft' }]
    },
  },
  {
    key: 'electrical',
    module: 10,
    name: 'Electrical Work',
    short: 'Electrical',
    icon: 'bolt',
    unit: 'Nos',
    roomwise: true,
    types: ['Light Point', 'Fan Point', 'Socket (5A)', 'Socket (15A)', 'AC Point', 'Geyser Point', 'Switch Board', 'DB / Distribution Board', 'MCB', 'Wiring', 'Earthing', 'Meter Connection'],
    fields: [
      { id: 'count', label: 'Quantity (nos)', type: 'num', placeholder: '2', required: true },
      { id: 'wireLength', label: 'Wire used (m)', type: 'num', placeholder: '30' },
      { id: 'material', label: 'Make / spec', type: 'text', placeholder: 'Polycab 1.5 sq mm' },
    ],
    quantity: (r) => n(r.count),
    consumption: (r) => [{ label: 'Wire', value: +n(r.wireLength).toFixed(0), unit: 'm' }],
  },
  {
    key: 'plumbing',
    module: 11,
    name: 'Plumbing Work',
    short: 'Plumbing',
    icon: 'plumb',
    unit: 'Nos / Rft',
    types: ['Water Pipeline', 'Drainage Pipeline', 'Bathroom Plumbing', 'Kitchen Plumbing', 'Water Tank', 'Underground Tank', 'Pump', 'CP Fittings', 'Sanitary Fittings', 'Sewerage', 'Rainwater Drainage'],
    fields: [
      { id: 'measureBy', label: 'Measured by', type: 'select', options: ['Nos', 'Running feet'] },
      { id: 'count', label: 'Quantity (nos)', type: 'num', placeholder: '1' },
      { id: 'length', label: 'Pipe length (rft)', type: 'num', placeholder: '40' },
      { id: 'pipeSize', label: 'Pipe size', type: 'text', placeholder: '1 inch CPVC' },
    ],
    quantity: (r) => (r.measureBy === 'Running feet' ? n(r.length) : n(r.count)),
    consumption: (r) =>
      r.measureBy === 'Running feet'
        ? [{ label: 'Pipe', value: +n(r.length).toFixed(0), unit: 'rft' }]
        : [{ label: 'Fittings', value: n(r.count), unit: 'nos' }],
  },
  {
    key: 'waterproofing',
    module: 12,
    name: 'Waterproofing',
    short: 'Waterproofing',
    icon: 'shield',
    unit: 'Sq ft',
    types: ['Foundation', 'Bathroom', 'Terrace', 'Balcony', 'Water Tank'],
    fields: [
      { id: 'length', label: 'Length (ft)', type: 'num', placeholder: '30', required: true },
      { id: 'width', label: 'Width (ft)', type: 'num', placeholder: '25', required: true },
      { id: 'chemical', label: 'Chemical used', type: 'text', placeholder: 'Dr. Fixit LW+ / brickbat coba' },
      { id: 'coverage', label: 'Coverage (sq ft per kg)', type: 'num', placeholder: '12' },
      { id: 'warranty', label: 'Warranty (years)', type: 'num', placeholder: '5' },
    ],
    quantity: (r) => sqft(r.length, r.width),
    consumption(r) {
      const cov = n(r.coverage)
      return [
        { label: 'Chemical', value: cov ? +(this.quantity(r) / cov).toFixed(1) : 0, unit: 'kg' },
        { label: 'Warranty', value: n(r.warranty), unit: 'years' },
      ]
    },
  },
  {
    key: 'painting',
    module: 13,
    name: 'Painting',
    short: 'Painting',
    icon: 'paint',
    unit: 'Sq ft',
    types: ['Primer', 'Putty', 'First Coat', 'Second Coat', 'Texture', 'Waterproof Paint'],
    fields: [
      { id: 'surface', label: 'Surface', type: 'select', options: ['Internal', 'External', 'Ceiling'] },
      { id: 'length', label: 'Length (ft)', type: 'num', placeholder: '20', required: true },
      { id: 'height', label: 'Height (ft)', type: 'num', placeholder: '10', required: true },
      { id: 'deductions', label: 'Deductions (sq ft)', type: 'num', placeholder: '0' },
      { id: 'brand', label: 'Paint brand', type: 'text', placeholder: 'Asian Paints Apex' },
      { id: 'colour', label: 'Colour', type: 'text', placeholder: 'Ivory' },
    ],
    quantity: (r) => Math.max(0, sqft(r.length, r.height) - n(r.deductions)),
    consumption(r) {
      const per = FACTORS.paintLitresPerSqFt[r.type] ?? 0.007
      return [{ label: 'Paint / putty', value: +(this.quantity(r) * per).toFixed(1), unit: 'litre / kg' }]
    },
  },
]

export const sheetByKey = (key) => WORK_SHEETS.find((s) => s.key === key)

export const blankWorkItem = (projectId, sheetKey) => {
  const cfg = sheetByKey(sheetKey)
  const row = {
    id: newId(),
    projectId,
    sheet: sheetKey,
    type: cfg?.types?.[0] ?? '',
    location: '',
    floor: '',
    rate: '',
    labourRate: '',
    status: 'Not started',
    remarks: '',
    createdAt: nowISO(),
  }
  cfg?.fields.forEach((f) => {
    row[f.id] = f.type === 'select' ? f.options[0] : ''
  })
  return row
}

/* -------------------------------------------------------- work maths */
export const workQuantity = (row) => {
  const cfg = sheetByKey(row.sheet)
  return cfg ? Number(cfg.quantity(row)) || 0 : 0
}
export const workMaterial = (row) => workQuantity(row) * n(row.rate)
export const workLabour = (row) => workQuantity(row) * n(row.labourRate)
export const workTotal = (row) => workMaterial(row) + workLabour(row)
export const workConsumption = (row) => {
  const cfg = sheetByKey(row.sheet)
  return cfg?.consumption ? cfg.consumption(row) : []
}

/**
 * Weighted completion for a set of rows — a 200 sq ft wall counts more than a
 * 20 sq ft one. Falls back to a plain row count when nothing is measured.
 */
export function completionPct(rows, weightOf = workQuantity) {
  if (!rows.length) return 0
  const weights = rows.map((r) => Math.max(weightOf(r), 0))
  const total = weights.reduce((a, b) => a + b, 0)
  if (total <= 0) {
    return Math.round((rows.reduce((t, r) => t + (STATUS_WEIGHT[r.status] ?? 0), 0) / rows.length) * 100)
  }
  const done = rows.reduce((t, r, i) => t + weights[i] * (STATUS_WEIGHT[r.status] ?? 0), 0)
  return Math.round((done / total) * 100)
}
