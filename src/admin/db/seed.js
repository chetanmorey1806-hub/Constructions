/**
 * One-time demo data so the modules are not empty on first load.
 * Runs only if nothing has been stored yet, and can be re-run from Settings.
 */
import * as store from './storage.js'
import { newId, nowISO } from './schema.js'
import {
  CONSTRUCTION_STAGES,
  RCC_ELEMENTS,
  blankActivity,
  blankRccWork,
  blankWorkItem,
  floorNames,
} from './works.js'

const iso = (d) => new Date(d).toISOString()

export function seedDatabase({ force = false } = {}) {
  if (!force && store.all('customers').length) return false

  const customers = [
    {
      id: 'cust-rajanikanth',
      name: 'Mr. Rajanikanth',
      mobile: '+91 98250 44120',
      altMobile: '',
      email: 'rajanikanth@example.com',
      address: '18, Sneh Nagar, Ring Road',
      city: 'Indore',
      aadhaar: '',
      pan: 'ABCDE1234F',
      notes: 'Referred by Shreeji Developers. Prefers site updates on WhatsApp.',
      createdAt: iso('2024-03-11'),
    },
    {
      id: 'cust-deepak-patwa',
      name: 'Mr. Deepak Patwa',
      mobile: '+91 96870 21188',
      altMobile: '+91 73100 55210',
      email: 'deepak.patwa@example.com',
      address: '402, Silver Heights, AB Road',
      city: 'Indore',
      aadhaar: '',
      pan: '',
      notes: 'Elevation finalised Oct-2017. Wants stone cladding on the front face.',
      createdAt: iso('2023-08-02'),
    },
    {
      id: 'cust-hetal-desai',
      name: 'Mrs. Hetal Desai',
      mobile: '+91 90990 71234',
      altMobile: '',
      email: '',
      address: 'Athwa Gate',
      city: 'Surat',
      aadhaar: '',
      pan: '',
      notes: 'Renovation of a 35-year-old house. Family staying next door during work.',
      createdAt: iso('2024-11-19'),
    },
  ]

  const projects = [
    {
      id: 'proj-rajanikanth-residence',
      customerId: 'cust-rajanikanth',
      name: 'Proposed Residential Building — Rajanikanth',
      siteAddress: 'Plot 41, Sneh Nagar Extension, Ring Road, Indore 452001',
      plotArea: '2340',
      plotLength: '60',
      plotWidth: '39',
      builtUpArea: '4100',
      floors: '2',
      constructionType: 'Residential',
      startDate: '2024-07-15',
      completionDate: '2026-01-30',
      status: 'In Progress',
      notes: 'G+1 with 4 covered car parks at ground level. Lift shaft in the core.',
      createdAt: iso('2024-06-25'),
    },
    {
      id: 'proj-patwa-bungalow',
      customerId: 'cust-deepak-patwa',
      name: 'Patwa Bungalow',
      siteAddress: 'Plot 9, Silver Estate, Bypass Road, Indore',
      plotArea: '3000',
      plotLength: '60',
      plotWidth: '50',
      builtUpArea: '5200',
      floors: '2',
      constructionType: 'Residential',
      startDate: '2023-11-01',
      completionDate: '2025-04-30',
      status: 'Completed',
      notes: 'Mumty above first floor. Elevation approved 10-Oct-2017 revision.',
      createdAt: iso('2023-09-14'),
    },
    {
      id: 'proj-desai-renovation',
      customerId: 'cust-hetal-desai',
      name: 'Desai House Renovation',
      siteAddress: '14, Athwa Lines, Surat 395001',
      plotArea: '1600',
      plotLength: '50',
      plotWidth: '32',
      builtUpArea: '2400',
      floors: '2',
      constructionType: 'Renovation',
      startDate: '2025-01-06',
      completionDate: '2025-10-15',
      status: 'Approved',
      notes: 'Column jacketing and a new slab over the first floor.',
      createdAt: iso('2024-11-20'),
    },
  ]

  const plots = [
    {
      id: newId(),
      projectId: 'proj-rajanikanth-residence',
      surveyNumber: 'Gat No. 214/2B',
      plotArea: '2340',
      front: '39',
      back: '39',
      left: '60',
      right: '60',
      roadWidth: '30',
      direction: 'East',
      locationText: 'Ring Road, opposite Sneh Nagar garden',
      latitude: '22.7196',
      longitude: '75.8577',
      notes: 'Road on the front (east) face only. Main gate and side gate both on the front.',
      updatedAt: nowISO(),
    },
    {
      id: newId(),
      projectId: 'proj-patwa-bungalow',
      surveyNumber: 'Survey No. 88/1',
      plotArea: '3000',
      front: '50',
      back: '50',
      left: '60',
      right: '60',
      roadWidth: '40',
      direction: 'North',
      locationText: 'Silver Estate, Bypass Road',
      latitude: '',
      longitude: '',
      notes: '',
      updatedAt: nowISO(),
    },
  ]

  /* Sheet numbers and revisions mirror the title blocks on the issued drawings. */
  const drawings = [
    {
      projectId: 'proj-rajanikanth-residence',
      type: 'Floor Plan',
      title: 'GF & FF Column Plan',
      sheetNumber: 'S-04',
      revision: 'R2',
      scale: 'NTS',
      drawnBy: 'Rahul Jain',
      checkedBy: 'Husain',
      drawingDate: '2018-06-25',
      status: 'Approved',
      notes: 'Ground floor and first floor plans with column positions marked.',
    },
    {
      projectId: 'proj-rajanikanth-residence',
      type: 'Structural Drawing',
      title: 'Footing & Column Schedule',
      sheetNumber: 'S-05',
      revision: 'R1',
      scale: '1:50',
      drawnBy: 'Rahul Jain',
      checkedBy: 'Husain',
      drawingDate: '2018-07-04',
      status: 'Approved',
      notes: 'Designed for allowable bearing pressure of 0.95 tons/sft. M20 concrete, Fe-415 steel.',
    },
    {
      projectId: 'proj-rajanikanth-residence',
      type: 'Parking Plan',
      title: 'Ground Floor Porch & Parking Layout',
      sheetNumber: 'A-07',
      revision: 'R0',
      scale: 'NTS',
      drawnBy: 'Rahul Jain',
      checkedBy: '',
      drawingDate: '2018-07-11',
      status: 'For Review',
      notes: '4 car parks in the 20\'-5" × 31\'-0" porch.',
    },
    {
      projectId: 'proj-rajanikanth-residence',
      type: 'Electrical Plan',
      title: 'GF Electrical Layout',
      sheetNumber: 'E-01',
      revision: 'R0',
      scale: 'NTS',
      drawnBy: '',
      checkedBy: '',
      drawingDate: '',
      status: 'Pending',
      notes: '',
    },
    {
      projectId: 'proj-rajanikanth-residence',
      type: 'Plumbing Plan',
      title: 'GF & FF Plumbing Layout',
      sheetNumber: 'P-01',
      revision: 'R0',
      scale: 'NTS',
      drawnBy: '',
      checkedBy: '',
      drawingDate: '',
      status: 'In Progress',
      notes: 'Waiting on the toilet fixture schedule from the client.',
    },
    {
      projectId: 'proj-patwa-bungalow',
      type: 'Elevation',
      title: '2D Elevation — Front Face',
      sheetNumber: 'A-04',
      revision: 'R3',
      scale: 'NTS',
      drawnBy: 'Aasha Agrawal',
      checkedBy: 'Husain',
      drawingDate: '2017-10-10',
      status: 'Approved',
      notes: 'Mumty, first floor and ground floor slab levels marked against plinth and road level.',
    },
    {
      projectId: 'proj-patwa-bungalow',
      type: '3D Design',
      title: 'Front Elevation Render',
      sheetNumber: 'A-05',
      revision: 'R1',
      scale: 'NTS',
      drawnBy: 'Aasha Agrawal',
      checkedBy: '',
      drawingDate: '2017-11-02',
      status: 'Approved',
      notes: '',
    },
    {
      projectId: 'proj-patwa-bungalow',
      type: 'Staircase Design',
      title: 'Staircase Section & Tread Detail',
      sheetNumber: 'S-11',
      revision: 'R1',
      scale: '1:25',
      drawnBy: 'Rahul Jain',
      checkedBy: 'Husain',
      drawingDate: '2018-01-18',
      status: 'Approved',
      notes: '',
    },
    {
      projectId: 'proj-desai-renovation',
      type: 'Room Layout',
      title: 'Revised Internal Layout',
      sheetNumber: 'A-02',
      revision: 'R1',
      scale: '1:100',
      drawnBy: 'Priya Doshi',
      checkedBy: '',
      drawingDate: '2024-12-12',
      status: 'Revision Needed',
      notes: 'Client wants the kitchen moved to the north-east corner.',
    },
    {
      projectId: 'proj-desai-renovation',
      type: 'Structural Drawing',
      title: 'Column Jacketing Details',
      sheetNumber: 'S-01',
      revision: 'R0',
      scale: '1:20',
      drawnBy: 'Ankit Shah',
      checkedBy: 'Husain',
      drawingDate: '2024-12-28',
      status: 'For Review',
      notes: '14 columns to be jacketed before the new slab is cast.',
    },
  ].map((d) => ({
    id: newId(),
    fileId: '',
    fileName: '',
    fileType: '',
    fileSize: 0,
    createdAt: nowISO(),
    ...d,
  }))

  const payments = [
    {
      customerId: 'cust-rajanikanth',
      projectId: 'proj-rajanikanth-residence',
      date: '2024-07-10',
      amount: '500000',
      mode: 'NEFT / RTGS',
      reference: 'NEFT/2024/8812',
      towards: 'Booking advance',
    },
    {
      customerId: 'cust-rajanikanth',
      projectId: 'proj-rajanikanth-residence',
      date: '2024-09-22',
      amount: '1250000',
      mode: 'Bank Transfer',
      reference: 'TXN-99120',
      towards: 'Footing & plinth stage',
    },
    {
      customerId: 'cust-rajanikanth',
      projectId: 'proj-rajanikanth-residence',
      date: '2025-02-14',
      amount: '1800000',
      mode: 'Cheque',
      reference: 'CHQ 445120',
      towards: 'Ground floor slab',
    },
    {
      customerId: 'cust-deepak-patwa',
      projectId: 'proj-patwa-bungalow',
      date: '2023-11-05',
      amount: '900000',
      mode: 'NEFT / RTGS',
      reference: 'NEFT/2023/2201',
      towards: 'Booking advance',
    },
    {
      customerId: 'cust-deepak-patwa',
      projectId: 'proj-patwa-bungalow',
      date: '2025-04-28',
      amount: '1450000',
      mode: 'Bank Transfer',
      reference: 'TXN-11902',
      towards: 'Final settlement on handover',
    },
    {
      customerId: 'cust-hetal-desai',
      projectId: 'proj-desai-renovation',
      date: '2025-01-08',
      amount: '300000',
      mode: 'UPI',
      reference: 'UPI/4471209',
      towards: 'Advance against demolition',
    },
  ].map((p) => ({ id: newId(), notes: '', createdAt: nowISO(), ...p }))

  const RJ = 'proj-rajanikanth-residence'

  /* ------------------------------------------------- item-rate estimate (BOQ) */
  const estimateItems = [
    ['Excavation & Earthwork', 'Excavation in ordinary soil up to 1.5 m depth', 'Cu ft', 4200, 42],
    ['Foundation & Footing', 'PCC 1:4:8 bed below footings', 'Cu ft', 620, 165],
    ['Foundation & Footing', 'RCC M20 isolated footings with reinforcement', 'Cu ft', 980, 340],
    ['RCC & Structure', 'RCC M20 columns, ground to terrace', 'Cu ft', 1450, 385],
    ['RCC & Structure', 'RCC M20 beams and slabs, 2 levels', 'Cu ft', 3100, 360],
    ['RCC & Structure', 'Steel reinforcement Fe-415, cut bent and placed', 'Kg', 24500, 78],
    ['Masonry', 'AAC block masonry 200 mm external walls', 'Sq ft', 6800, 92],
    ['Masonry', 'AAC block masonry 100 mm internal walls', 'Sq ft', 4100, 74],
    ['Plaster', 'Internal cement plaster 12 mm, double coat', 'Sq ft', 14200, 28],
    ['Plaster', 'External cement plaster 20 mm sand faced', 'Sq ft', 7600, 34],
    ['Waterproofing', 'Terrace waterproofing with brickbat coba', 'Sq ft', 2350, 96],
    ['Flooring & Tiling', 'Vitrified tile flooring 800×800 laid and grouted', 'Sq ft', 4100, 118],
    ['Flooring & Tiling', 'Bathroom dado and anti-skid flooring', 'Sq ft', 980, 132],
    ['Plumbing & Sanitary', 'Concealed CPVC plumbing, 6 toilets', 'Nos', 6, 42000],
    ['Electrical', 'Concealed wiring with ISI cable, points and DBs', 'Nos', 186, 1450],
    ['Painting', 'Interior putty, primer and two coats emulsion', 'Sq ft', 14200, 34],
    ['Painting', 'Exterior weather coat, two coats', 'Sq ft', 7600, 42],
    ['Fabrication', 'MS main gate and window grills', 'Kg', 1250, 128],
    ['External & Site Work', 'Compound wall with plaster and coping', 'Rft', 210, 1350],
    ['External & Site Work', 'Paver block driveway and parking', 'Sq ft', 1400, 88],
  ].map(([category, description, unit, quantity, rate], i) => ({
    id: newId(),
    projectId: RJ,
    category,
    description,
    unit,
    quantity: String(quantity),
    rate: String(rate),
    notes: '',
    createdAt: iso(`2024-06-${String(20 + (i % 8)).padStart(2, '0')}`),
  }))

  /* ------------------------------------------ module 6: material purchases */
  const materials = [
    ['2024-08-02', 'Cement', 'Shree Cement Agency', 900, 'Bag', 372, 'INV-2241'],
    ['2024-08-14', 'Steel / TMT bars', 'Kamdhenu Steel Traders', 9800, 'Kg', 62, 'INV-8891'],
    ['2024-08-21', 'Sand', 'Narmada Sand Suppliers', 22, 'Brass', 5400, 'INV-118'],
    ['2024-09-05', 'Aggregate / Kapchi', 'Balaji Crushers', 18, 'Brass', 4200, 'INV-552'],
    ['2024-10-11', 'Cement', 'Shree Cement Agency', 640, 'Bag', 378, 'INV-2410'],
    ['2024-11-18', 'AAC blocks', 'Magicrete Distributors', 2400, 'Nos', 78, 'INV-7712'],
    ['2025-01-09', 'Steel / TMT bars', 'Kamdhenu Steel Traders', 6200, 'Kg', 64, 'INV-9120'],
    ['2025-02-20', 'Tiles / Marble', 'Sunrise Ceramics', 3900, 'Sq ft', 64, 'INV-3341'],
    ['2025-03-14', 'Plumbing fittings', 'Astral Pipes Dealer', 1, 'Lump sum', 186000, 'INV-771'],
    ['2025-04-02', 'Electrical fittings', 'Polycab Distributors', 1, 'Lump sum', 214000, 'INV-4419'],
    ['2025-05-19', 'Paint & putty', 'Asian Paints Dealer', 620, 'Litre', 298, 'INV-6620'],
  ].map(([date, material, supplier, quantity, unit, rate, billNumber]) => ({
    id: newId(),
    projectId: RJ,
    date,
    material,
    supplier,
    quantity: String(quantity),
    unit,
    rate: String(rate),
    billNumber,
    notes: '',
    createdAt: nowISO(),
  }))

  /* ------------------------------------------------- module 7: labour log */
  const labour = [
    ['2024-08-05', 'Mason (kadiya)', 'Ramesh Contractor', 8, 26, 780],
    ['2024-08-05', 'Helper (mazdoor)', 'Ramesh Contractor', 14, 26, 520],
    ['2024-09-02', 'Bar bender', 'Sohan Steel Works', 6, 24, 860],
    ['2024-10-01', 'Mason (kadiya)', 'Ramesh Contractor', 10, 25, 780],
    ['2024-10-01', 'Helper (mazdoor)', 'Ramesh Contractor', 18, 25, 520],
    ['2024-12-02', 'Mason (kadiya)', 'Ramesh Contractor', 12, 26, 800],
    ['2025-01-06', 'Plumber', 'Jayesh Plumbing', 4, 22, 900],
    ['2025-02-03', 'Electrician', 'Vinod Electricals', 4, 24, 950],
    ['2025-03-03', 'Tiler', 'Mahesh Tiling', 6, 28, 880],
    ['2025-05-05', 'Painter', 'Kishore Painters', 8, 30, 720],
    ['2025-06-02', 'Supervisor', 'In-house', 1, 300, 1400],
  ].map(([date, trade, contractor, workers, days, rate]) => ({
    id: newId(),
    projectId: RJ,
    date,
    trade,
    contractor,
    workers: String(workers),
    days: String(days),
    rate: String(rate),
    notes: '',
    createdAt: nowISO(),
  }))

  /* ---------------------------- module 5: construction process (activities) */
  const DONE_UPTO = { site: 'all', foundation: 'all', plinth: 'all', rcc: 4 }
  const activities = []
  CONSTRUCTION_STAGES.forEach((stage, si) =>
    stage.activities.forEach((name, ai) => {
      const cut = DONE_UPTO[stage.key]
      const status = cut === 'all' ? 'Done' : ai < cut ? 'Done' : ai === cut ? 'In progress' : 'Not started'
      activities.push({
        ...blankActivity(RJ, stage.key, name, si * 100 + ai),
        status,
        startDate: status === 'Not started' ? '' : `2024-${String(8 + si).padStart(2, '0')}-05`,
        endDate: status === 'Done' ? `2024-${String(8 + si).padStart(2, '0')}-24` : '',
      })
    })
  )

  /* Floor-wise RCC: ground floor cast, first floor part-way. */
  const rccWorks = []
  floorNames(2).forEach((floor, fi) =>
    RCC_ELEMENTS.forEach((el, ei) => {
      const done = fi === 0 || ei === 0
      rccWorks.push({
        ...blankRccWork(RJ, floor, el, fi * 10 + ei),
        status: done ? 'Done' : ei === 1 ? 'In progress' : 'Not started',
        castDate: done ? (fi === 0 ? '2024-11-18' : '2025-01-26') : '',
        concreteCuFt: done ? String(320 + ei * 140) : '',
        steelKg: done ? String(2900 + ei * 800) : '',
      })
    })
  )

  /* ------------------------------- modules 6-13: measured work sheets */
  const workRows = [
    ['brickwork', 'Brick Work', 'Living room north wall', 'Ground Floor', { material: 'Brick', thickness: '9', length: '20', height: '10', doorCount: '1', doorW: '3', doorH: '7', winCount: '1', winW: '4', winH: '4' }, '150', '45', 'Done'],
    ['brickwork', 'External Wall', 'Front elevation', 'Ground Floor', { material: 'AAC Block', thickness: '8', length: '39', height: '10', doorCount: '1', doorW: '4', doorH: '7', winCount: '3', winW: '4', winH: '4' }, '165', '48', 'Done'],
    ['brickwork', 'Internal Wall', 'Bedroom partitions', 'First Floor', { material: 'AAC Block', thickness: '4', length: '46', height: '10', doorCount: '4', doorW: '3', doorH: '7', winCount: '0', winW: '', winH: '' }, '120', '40', 'In progress'],
    ['plaster', 'Internal', 'Ground floor walls', 'Ground Floor', { length: '210', height: '10', deductions: '180' }, '28', '14', 'Done'],
    ['plaster', 'External', 'All elevations', '', { length: '198', height: '20', deductions: '260' }, '34', '18', 'In progress'],
    ['plaster', 'Ceiling', 'Ground floor slab soffit', 'Ground Floor', { length: '39', height: '30', deductions: '0' }, '30', '16', 'Done'],
    ['flooring', 'Floor Tiles', 'Living / Dining', 'Ground Floor', { length: '23', width: '13', tileSize: '800 × 800', wastage: '5' }, '118', '32', 'Not started'],
    ['flooring', 'Bathroom Tiles', 'Toilet 1', 'Ground Floor', { length: '8', width: '5', tileSize: '300 × 300', wastage: '8' }, '132', '38', 'Not started'],
    ['flooring', 'Parking Tiles', 'Porch', 'Ground Floor', { length: '31', width: '20', tileSize: '600 × 600', wastage: '6' }, '88', '26', 'Not started'],
    ['doors', 'Main Door', 'Entrance', 'Ground Floor', { count: '1', width: '4', height: '8', material: 'Teak wood' }, '48000', '2500', 'Not started'],
    ['doors', 'Internal Door', 'Bedrooms', '', { count: '6', width: '3', height: '7', material: 'Flush door' }, '9500', '900', 'Not started'],
    ['doors', 'UPVC Window', 'All bedrooms', '', { count: '8', width: '4', height: '4', material: 'UPVC sliding' }, '11500', '1200', 'Not started'],
    ['electrical', 'Light Point', 'Bedroom 1', 'First Floor', { count: '2', wireLength: '24', material: 'Polycab 1.5 sq mm' }, '850', '250', 'In progress'],
    ['electrical', 'Fan Point', 'Bedroom 1', 'First Floor', { count: '1', wireLength: '14', material: 'Polycab 1.5 sq mm' }, '950', '300', 'In progress'],
    ['electrical', 'Socket (5A)', 'Bedroom 1', 'First Floor', { count: '3', wireLength: '22', material: 'Polycab 2.5 sq mm' }, '700', '220', 'In progress'],
    ['electrical', 'AC Point', 'Bedroom 1', 'First Floor', { count: '1', wireLength: '18', material: 'Polycab 4 sq mm' }, '2400', '600', 'Not started'],
    ['electrical', 'DB / Distribution Board', 'Lobby', 'Ground Floor', { count: '1', wireLength: '0', material: 'Havells 12-way' }, '9500', '1800', 'Done'],
    ['plumbing', 'Water Pipeline', 'Ground floor risers', 'Ground Floor', { measureBy: 'Running feet', count: '', length: '180', pipeSize: '1 inch CPVC' }, '145', '55', 'Done'],
    ['plumbing', 'Sanitary Fittings', 'Toilet 1', 'Ground Floor', { measureBy: 'Nos', count: '6', length: '', pipeSize: '' }, '4200', '600', 'Not started'],
    ['plumbing', 'Underground Tank', 'Rear yard', '', { measureBy: 'Nos', count: '1', length: '', pipeSize: '' }, '185000', '0', 'Done'],
    ['waterproofing', 'Terrace', 'Terrace slab', '', { length: '39', width: '60', chemical: 'Brickbat coba + Dr. Fixit LW+', coverage: '12', warranty: '7' }, '96', '30', 'Not started'],
    ['waterproofing', 'Bathroom', 'All 6 toilets', '', { length: '48', width: '5', chemical: 'Dr. Fixit Pidiproof LW+', coverage: '10', warranty: '5' }, '84', '26', 'In progress'],
    ['painting', 'Putty', 'Internal walls', '', { surface: 'Internal', length: '210', height: '10', deductions: '180', brand: 'Birla White', colour: '' }, '18', '8', 'Not started'],
    ['painting', 'Second Coat', 'Internal walls', '', { surface: 'Internal', length: '210', height: '10', deductions: '180', brand: 'Asian Paints Royale', colour: 'Ivory' }, '22', '10', 'Not started'],
    ['painting', 'Waterproof Paint', 'External elevation', '', { surface: 'External', length: '198', height: '20', deductions: '260', brand: 'Apex Ultima', colour: 'Grey / White' }, '32', '14', 'Not started'],
  ].map(([sheet, type, location, floor, extra, rate, labourRate, status]) => ({
    ...blankWorkItem(RJ, sheet),
    type,
    location,
    floor,
    ...extra,
    rate,
    labourRate,
    status,
  }))

  /* -------------------------------------------- module 9: running bills */
  const bills = [
    ['RA-01', '2024-07-10', 'Booking advance', 500000, 'Paid', '2024-07-20'],
    ['RA-02', '2024-09-20', 'Footing & plinth stage', 1250000, 'Paid', '2024-10-05'],
    ['RA-03', '2025-02-10', 'Ground floor slab', 1800000, 'Paid', '2025-02-25'],
    ['RA-04', '2025-05-28', 'Brickwork & first floor slab', 2100000, 'Partly paid', '2025-06-15'],
    ['RA-05', '2025-08-12', 'Plaster & internal services', 1650000, 'Sent', '2025-08-30'],
  ].map(([billNumber, date, title, amount, status, dueDate]) => ({
    id: newId(),
    projectId: RJ,
    customerId: 'cust-rajanikanth',
    billNumber,
    date,
    dueDate,
    title,
    amount: String(amount),
    status,
    notes: '',
    createdAt: nowISO(),
  }))

  store.write('customers', customers)
  store.write('projects', projects)
  store.write('plots', plots)
  store.write('drawings', drawings)
  store.write('payments', payments)
  store.write('documents', [])
  store.write('estimateItems', estimateItems)
  store.write('materials', materials)
  store.write('labour', labour)
  store.write('activities', activities)
  store.write('rccWorks', rccWorks)
  store.write('workItems', workRows)
  store.write('bills', bills)
  store.flag.set('seeded', nowISO())
  return true
}
