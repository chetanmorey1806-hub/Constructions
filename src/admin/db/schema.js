/**
 * Entity shapes, enums and validators for the construction management modules.
 * Everything is plain JSON so it round-trips through localStorage unchanged.
 */

export const newId = () =>
  globalThis.crypto?.randomUUID?.() ??
  `id-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`

export const nowISO = () => new Date().toISOString()

/* ----------------------------------------------------------------- enums */
export const CONSTRUCTION_TYPES = ['Residential', 'Commercial', 'Renovation']

export const PROJECT_STATUS = [
  'Enquiry',
  'Planning',
  'Approved',
  'In Progress',
  'On Hold',
  'Completed',
]

/** Colour key used by StatusPill. */
export const PROJECT_STATUS_TONE = {
  Enquiry: 'grey',
  Planning: 'blue',
  Approved: 'violet',
  'In Progress': 'amber',
  'On Hold': 'red',
  Completed: 'green',
}

export const DIRECTIONS = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West']

/** Module 4 — the twelve drawing types the office issues per project. */
export const DRAWING_TYPES = [
  'Floor Plan',
  '2D Plan',
  '3D Design',
  'Elevation',
  'Structural Drawing',
  'Electrical Plan',
  'Plumbing Plan',
  'Kitchen Plan',
  'Bathroom Plan',
  'Room Layout',
  'Staircase Design',
  'Parking Plan',
]

export const DRAWING_STATUS = ['Pending', 'In Progress', 'For Review', 'Approved', 'Revision Needed']

export const DRAWING_STATUS_TONE = {
  Pending: 'grey',
  'In Progress': 'blue',
  'For Review': 'amber',
  Approved: 'green',
  'Revision Needed': 'red',
}

export const PAYMENT_MODES = ['Cash', 'Cheque', 'NEFT / RTGS', 'UPI', 'Bank Transfer', 'Other']

export const CUSTOMER_DOC_TYPES = ['Aadhaar', 'PAN', 'Agreement', 'Identity Proof', 'Address Proof', 'Other']

export const LAND_DOC_TYPES = ['7/12 Extract', 'Sale Deed', 'Property Card', 'NA Order', 'Layout Approval', 'Tax Receipt', 'Other']

/* ------------------------------------------------------------ factories */
export const blankCustomer = () => ({
  id: newId(),
  name: '',
  mobile: '',
  altMobile: '',
  email: '',
  address: '',
  city: '',
  aadhaar: '',
  pan: '',
  notes: '',
  createdAt: nowISO(),
})

export const blankProject = (customerId = '') => ({
  id: newId(),
  customerId,
  name: '',
  siteAddress: '',
  plotArea: '',
  plotLength: '',
  plotWidth: '',
  builtUpArea: '',
  floors: '1',
  constructionType: 'Residential',
  startDate: '',
  completionDate: '',
  status: 'Enquiry',
  notes: '',
  createdAt: nowISO(),
})

/** Module 3 — one plot record per project. */
export const blankPlot = (projectId = '') => ({
  id: newId(),
  projectId,
  surveyNumber: '',
  plotArea: '',
  front: '',
  back: '',
  left: '',
  right: '',
  roadWidth: '',
  direction: 'North',
  locationText: '',
  latitude: '',
  longitude: '',
  notes: '',
  updatedAt: nowISO(),
})

export const blankDrawing = (projectId = '', type = DRAWING_TYPES[0]) => ({
  id: newId(),
  projectId,
  type,
  title: '',
  sheetNumber: '',
  revision: 'R0',
  scale: 'NTS',
  drawnBy: '',
  checkedBy: '',
  drawingDate: '',
  status: 'Pending',
  notes: '',
  fileId: '',
  fileName: '',
  fileType: '',
  fileSize: 0,
  createdAt: nowISO(),
})

export const blankPayment = (customerId = '', projectId = '') => ({
  id: newId(),
  customerId,
  projectId,
  date: new Date().toISOString().slice(0, 10),
  amount: '',
  mode: 'UPI',
  reference: '',
  towards: '',
  notes: '',
  createdAt: nowISO(),
})

export const blankDocument = (ownerType, ownerId, category) => ({
  id: newId(),
  ownerType, // 'customer' | 'plot'
  ownerId,
  category,
  title: '',
  fileId: '',
  fileName: '',
  fileType: '',
  fileSize: 0,
  uploadedAt: nowISO(),
})

/* ------------------------------------------ modules 5–9: enums & factories */

/** Units used on a bill of quantities. */
export const UNITS = [
  'Sq ft',
  'Cu ft',
  'Rft',
  'Nos',
  'Kg',
  'Bag',
  'Brass',
  'Ton',
  'Litre',
  'Day',
  'Lump sum',
]

/** Module 5 — the trade headings an item-rate estimate is grouped under. */
export const WORK_CATEGORIES = [
  'Excavation & Earthwork',
  'Foundation & Footing',
  'RCC & Structure',
  'Masonry',
  'Plaster',
  'Waterproofing',
  'Flooring & Tiling',
  'Doors & Windows',
  'Plumbing & Sanitary',
  'Electrical',
  'Painting',
  'Fabrication',
  'Interior & Finishing',
  'External & Site Work',
  'Other',
]

/** Module 6 — common site materials. */
export const MATERIALS = [
  'Cement',
  'Steel / TMT bars',
  'Sand',
  'Aggregate / Kapchi',
  'Bricks',
  'AAC blocks',
  'Ready-mix concrete',
  'Tiles / Marble',
  'Paint & putty',
  'Plumbing fittings',
  'Electrical fittings',
  'Wood / Ply',
  'Glass & aluminium',
  'Hardware',
  'Other',
]

/** Module 7 — labour categories, with the local trade name where it helps. */
export const TRADES = [
  'Mason (kadiya)',
  'Helper (mazdoor)',
  'Bar bender',
  'Carpenter',
  'Plumber',
  'Electrician',
  'Painter',
  'Tiler',
  'Fabricator',
  'Machine operator',
  'Supervisor',
  'Other',
]

/** Module 8 — the default stage list offered when a project has none. */
export const STAGE_TEMPLATE = [
  'Site clearing & layout',
  'Excavation',
  'Footing',
  'Plinth beam',
  'Column casting',
  'Slab casting',
  'Brickwork',
  'Plaster',
  'Plumbing & electrical',
  'Flooring & tiling',
  'Doors & windows',
  'Painting',
  'External & site work',
  'Handover',
]

export const STAGE_STATUS = ['Not started', 'In progress', 'Done', 'On hold']
export const STAGE_STATUS_TONE = {
  'Not started': 'grey',
  'In progress': 'amber',
  Done: 'green',
  'On hold': 'red',
}

/** Module 9 — running bill states. */
export const BILL_STATUS = ['Draft', 'Sent', 'Partly paid', 'Paid', 'Cancelled']
export const BILL_STATUS_TONE = {
  Draft: 'grey',
  Sent: 'blue',
  'Partly paid': 'amber',
  Paid: 'green',
  Cancelled: 'red',
}

export const blankEstimateItem = (projectId = '') => ({
  id: newId(),
  projectId,
  category: WORK_CATEGORIES[0],
  description: '',
  unit: 'Sq ft',
  quantity: '',
  rate: '',
  notes: '',
  createdAt: nowISO(),
})

export const blankMaterial = (projectId = '') => ({
  id: newId(),
  projectId,
  date: new Date().toISOString().slice(0, 10),
  material: MATERIALS[0],
  supplier: '',
  quantity: '',
  unit: 'Bag',
  rate: '',
  billNumber: '',
  notes: '',
  createdAt: nowISO(),
})

export const blankLabour = (projectId = '') => ({
  id: newId(),
  projectId,
  date: new Date().toISOString().slice(0, 10),
  trade: TRADES[0],
  contractor: '',
  workers: '',
  days: '1',
  rate: '',
  notes: '',
  createdAt: nowISO(),
})

export const blankStage = (projectId = '', name = '', order = 0) => ({
  id: newId(),
  projectId,
  name,
  order,
  plannedStart: '',
  plannedEnd: '',
  actualStart: '',
  actualEnd: '',
  pct: 0,
  status: 'Not started',
  remarks: '',
  createdAt: nowISO(),
})

export const blankBill = (projectId = '', customerId = '') => ({
  id: newId(),
  projectId,
  customerId,
  billNumber: '',
  date: new Date().toISOString().slice(0, 10),
  dueDate: '',
  title: '',
  amount: '',
  status: 'Draft',
  notes: '',
  createdAt: nowISO(),
})

/* --------------------------------------------------------- money maths */
export const n = (v) => {
  const x = Number(String(v ?? '').replace(/,/g, ''))
  return Number.isFinite(x) ? x : 0
}

/** Line total for any quantity × rate row. */
export const lineTotal = (row) => n(row.quantity ?? row.workers) * n(row.rate) * n(row.days || 1)

export const estimateAmount = (row) => n(row.quantity) * n(row.rate)
export const materialAmount = (row) => n(row.quantity) * n(row.rate)
export const labourAmount = (row) => n(row.workers) * n(row.days) * n(row.rate)

export const sumBy = (rows, fn) => rows.reduce((t, r) => t + fn(r), 0)

/* ----------------------------------------------------------- validation */
const req = (v) => String(v ?? '').trim().length > 0
const num = (v) => v === '' || v == null || (!Number.isNaN(Number(v)) && Number(v) >= 0)

export function validateCustomer(c) {
  const e = {}
  if (!req(c.name)) e.name = 'Owner name is required'
  if (!/^[0-9+\s-]{10,15}$/.test(String(c.mobile).trim())) e.mobile = 'Enter a valid 10-digit mobile number'
  if (req(c.email) && !/^\S+@\S+\.\S+$/.test(c.email.trim())) e.email = 'Enter a valid email address'
  if (req(c.aadhaar) && !/^\d{12}$/.test(c.aadhaar.replace(/\s/g, '')))
    e.aadhaar = 'Aadhaar must be 12 digits'
  if (req(c.pan) && !/^[A-Z]{5}\d{4}[A-Z]$/.test(c.pan.toUpperCase().trim()))
    e.pan = 'PAN format should be ABCDE1234F'
  return e
}

export function validateProject(p) {
  const e = {}
  if (!req(p.customerId)) e.customerId = 'Select the customer this project belongs to'
  if (!req(p.name)) e.name = 'Project name is required'
  if (!req(p.siteAddress)) e.siteAddress = 'Site address is required'
  if (!num(p.plotArea)) e.plotArea = 'Plot area must be a number'
  if (!num(p.builtUpArea)) e.builtUpArea = 'Built-up area must be a number'
  if (!req(p.floors) || Number(p.floors) < 0) e.floors = 'Enter the number of floors'
  if (!CONSTRUCTION_TYPES.includes(p.constructionType)) e.constructionType = 'Choose a construction type'
  if (req(p.startDate) && req(p.completionDate) && p.completionDate < p.startDate)
    e.completionDate = 'Completion date cannot be before the start date'
  return e
}

export function validatePlot(p) {
  const e = {}
  for (const k of ['plotArea', 'front', 'back', 'left', 'right', 'roadWidth'])
    if (!num(p[k])) e[k] = 'Must be a number'
  if (req(p.latitude) && Math.abs(Number(p.latitude)) > 90) e.latitude = 'Latitude must be between -90 and 90'
  if (req(p.longitude) && Math.abs(Number(p.longitude)) > 180) e.longitude = 'Longitude must be between -180 and 180'
  return e
}

export function validateDrawing(d) {
  const e = {}
  if (!DRAWING_TYPES.includes(d.type)) e.type = 'Choose a drawing type'
  if (!req(d.title)) e.title = 'Give the drawing a title'
  if (!req(d.revision)) e.revision = 'Revision is required (e.g. R0)'
  return e
}

export function validatePayment(p) {
  const e = {}
  if (!req(p.date)) e.date = 'Date is required'
  if (!req(p.amount) || Number(p.amount) <= 0) e.amount = 'Enter an amount greater than zero'
  if (!PAYMENT_MODES.includes(p.mode)) e.mode = 'Choose a payment mode'
  return e
}

export function validateEstimateItem(r) {
  const e = {}
  if (!WORK_CATEGORIES.includes(r.category)) e.category = 'Choose a category'
  if (!req(r.description)) e.description = 'Describe the item of work'
  if (!UNITS.includes(r.unit)) e.unit = 'Choose a unit'
  if (!req(r.quantity) || n(r.quantity) <= 0) e.quantity = 'Quantity must be greater than zero'
  if (!req(r.rate) || n(r.rate) <= 0) e.rate = 'Rate must be greater than zero'
  return e
}

export function validateMaterial(r) {
  const e = {}
  if (!req(r.date)) e.date = 'Purchase date is required'
  if (!req(r.material)) e.material = 'Choose a material'
  if (!req(r.quantity) || n(r.quantity) <= 0) e.quantity = 'Quantity must be greater than zero'
  if (!req(r.rate) || n(r.rate) <= 0) e.rate = 'Rate must be greater than zero'
  return e
}

export function validateLabour(r) {
  const e = {}
  if (!req(r.date)) e.date = 'Date is required'
  if (!TRADES.includes(r.trade)) e.trade = 'Choose a trade'
  if (!req(r.workers) || n(r.workers) <= 0) e.workers = 'Enter the number of workers'
  if (!req(r.days) || n(r.days) <= 0) e.days = 'Enter the number of days'
  if (!req(r.rate) || n(r.rate) <= 0) e.rate = 'Enter the day rate'
  return e
}

export function validateStage(r) {
  const e = {}
  if (!req(r.name)) e.name = 'Stage name is required'
  const pct = n(r.pct)
  if (pct < 0 || pct > 100) e.pct = 'Progress must be between 0 and 100'
  if (req(r.plannedStart) && req(r.plannedEnd) && r.plannedEnd < r.plannedStart)
    e.plannedEnd = 'Planned end cannot be before the start'
  if (req(r.actualStart) && req(r.actualEnd) && r.actualEnd < r.actualStart)
    e.actualEnd = 'Actual end cannot be before the start'
  return e
}

export function validateBill(r) {
  const e = {}
  if (!req(r.billNumber)) e.billNumber = 'Bill number is required'
  if (!req(r.date)) e.date = 'Bill date is required'
  if (!req(r.title)) e.title = 'Say what the bill is for'
  if (!req(r.amount) || n(r.amount) <= 0) e.amount = 'Amount must be greater than zero'
  if (req(r.dueDate) && r.dueDate < r.date) e.dueDate = 'Due date cannot be before the bill date'
  return e
}

/* ------------------------------------------------------------- helpers */
export const inr = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(
    Number(n) || 0
  )

export const shortDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'

export const fileSize = (bytes) => {
  if (!bytes) return '—'
  const units = ['B', 'KB', 'MB', 'GB']
  let i = 0
  let n = bytes
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024
    i++
  }
  return `${n.toFixed(n >= 10 || i === 0 ? 0 : 1)} ${units[i]}`
}

/** Aadhaar is shown masked by default — see the security note in the README. */
export const maskAadhaar = (v) => {
  const digits = String(v || '').replace(/\D/g, '')
  return digits.length === 12 ? `XXXX XXXX ${digits.slice(8)}` : v || '—'
}

export const plotAreaFromDims = (l, w) => {
  const a = Number(l) * Number(w)
  return Number.isFinite(a) && a > 0 ? Math.round(a) : ''
}
