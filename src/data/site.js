/**
 * All site content lives here.
 *
 * Text the visitor reads is written as L('English', 'हिन्दी', 'मराठी') and
 * resolved at render time by `tr()` from src/i18n/LanguageContext.jsx.
 * Plain strings (names, numbers, image paths) are used as-is in all languages.
 */
const L = (en, hi, mr) => ({ en, hi, mr })

export const company = {
  name: L('Ghar Kam', 'घर काम', 'घर काम'),
  tagline: L(
    'All Types of Construction Work',
    'हर तरह का निर्माण कार्य',
    'प्रत्येक प्रकारचे बांधकाम'
  ),
  strapline: L(
    'From a house to a multi-storey building — every kind of construction',
    'घर से लेकर बड़ी इमारत तक — हर तरह का निर्माण कार्य',
    'घरापासून मोठ्या इमारतीपर्यंत — प्रत्येक प्रकारचे बांधकाम'
  ),
  phone: '+91 98250 12345',
  altPhone: '+91 96870 54321',
  email: 'work@gharkam.in',
  address: L(
    'Shop 14, Shreeji Complex, Ring Road, Surat, Gujarat 395002',
    'दुकान 14, श्रीजी कॉम्प्लेक्स, रिंग रोड, सूरत, गुजरात 395002',
    'दुकान 14, श्रीजी कॉम्प्लेक्स, रिंग रोड, सुरत, गुजरात 395002'
  ),
  hours: L(
    'Mon – Sat · 9:00 AM – 8:00 PM',
    'सोम – शनि · सुबह 9 – रात 8',
    'सोम – शनि · सकाळी 9 – रात्री 8'
  ),
  gst: '24ABCDE1234F1Z5',
  since: 2009,
}

/** wa.me deep link, optionally pre-filled with an enquiry message. */
export const waLink = (message) => {
  const number = company.phone.replace(/\D/g, '')
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`
}

export const stats = [
  { num: '15+', label: L('Years on site', 'साल का अनुभव', 'वर्षांचा अनुभव') },
  { num: '480+', label: L('Projects handed over', 'सौंपे गए प्रोजेक्ट', 'सुपूर्द केलेले प्रकल्प') },
  { num: '120+', label: L('Skilled karigars', 'कुशल कारीगर', 'कुशल कारागीर') },
  { num: '9', label: L('Cities covered', 'शहरों में काम', 'शहरांमध्ये काम') },
]

/* Numbers that describe finished work, shown in the "Work delivered" band. */
export const delivered = [
  {
    num: '18.4 lakh',
    label: L(
      'Sq ft built and handed over',
      'वर्ग फुट बनाकर सौंपा',
      'चौ. फूट बांधून सुपूर्द केले'
    ),
    icon: 'ruler',
  },
  {
    num: '96%',
    label: L(
      'Sites finished on or before date',
      'समय पर पूरी हुई साइटें',
      'वेळेवर पूर्ण झालेल्या साइट'
    ),
    icon: 'clock',
  },
  {
    num: '340+',
    label: L(
      'Homes where families now live',
      'घर जिनमें परिवार रहते हैं',
      'घरे जिथे कुटुंबे राहतात'
    ),
    icon: 'home',
  },
  {
    num: '62',
    label: L(
      'Multi-storey buildings completed',
      'बड़ी इमारतें पूरी कीं',
      'मोठ्या इमारती पूर्ण केल्या'
    ),
    icon: 'building',
  },
  {
    num: '0',
    label: L(
      'Structural claims in 15 years',
      '15 साल में ढांचे की शिकायत',
      '15 वर्षांत स्ट्रक्चरची तक्रार'
    ),
    icon: 'shield',
  },
  {
    num: '₹210 cr',
    label: L('Value of work executed', 'किए गए काम की कीमत', 'केलेल्या कामाची किंमत'),
    icon: 'badge',
  },
]

/* Hero carousel slides. */
export const heroSlides = [
  {
    image: '/images/site-survey.jpg',
    title: L(
      'All types of construction work',
      'हर तरह का निर्माण कार्य',
      'प्रत्येक प्रकारचे बांधकाम'
    ),
    highlight: L('All types of', 'हर तरह का', 'प्रत्येक प्रकारचे'),
    text: L(
      'From a single room to a G+7 tower. Footing, RCC, masonry, plaster, plumbing, electrical, tiling, painting, interiors and fabrication — one contractor till the keys are handed over.',
      'एक कमरे से लेकर G+7 टावर तक। फूटिंग, आरसीसी, चिनाई, प्लास्टर, प्लंबिंग, बिजली, टाइल्स, रंग, इंटीरियर और फैब्रिकेशन — चाबी सौंपने तक एक ही ठेकेदार।',
      'एका खोलीपासून G+7 टॉवरपर्यंत. फूटिंग, आरसीसी, बांधकाम, प्लास्टर, प्लंबिंग, वीज, टाइल्स, रंग, इंटिरियर आणि फॅब्रिकेशन — चावी सुपूर्द होईपर्यंत एकच कंत्राटदार.'
    ),
    tag: L('Turnkey contractor', 'टर्नकी ठेकेदार', 'टर्नकी कंत्राटदार'),
  },
  {
    image: '/images/tower-cranes.jpg',
    title: L(
      'Multi-storey buildings, start to finish',
      'बड़ी इमारतें, शुरू से आखिर तक',
      'मोठ्या इमारती, सुरुवातीपासून शेवटपर्यंत'
    ),
    highlight: L('Multi-storey buildings', 'बड़ी इमारतें', 'मोठ्या इमारती'),
    text: L(
      'Apartments, showrooms and commercial floors. 62 buildings completed with slab cycles maintained right through the monsoon.',
      'फ्लैट, शोरूम और कमर्शियल फ्लोर। बारिश में भी स्लैब साइकिल बनाए रखते हुए 62 इमारतें पूरी कीं।',
      'फ्लॅट, शोरूम आणि व्यावसायिक मजले. पावसाळ्यातही स्लॅब सायकल टिकवून 62 इमारती पूर्ण केल्या.'
    ),
    tag: L('62 buildings delivered', '62 इमारतें पूरी', '62 इमारती पूर्ण'),
  },
  {
    image: '/images/villa-dusk.jpg',
    title: L(
      'Homes built the way you imagined',
      'जैसा आपने सोचा, वैसा ही घर',
      'तुम्ही कल्पिले तसेच घर'
    ),
    highlight: L('Homes built', 'वैसा ही घर', 'तसेच घर'),
    text: L(
      'Bungalows, row houses and farmhouses on a fixed written rate, with the interior finishing done by the same team that cast the slab.',
      'बंगले, रो-हाउस और फार्महाउस तय लिखित रेट पर। स्लैब डालने वाली वही टीम इंटीरियर भी पूरा करती है।',
      'बंगले, रो-हाउस आणि फार्महाउस ठरलेल्या लेखी दरात. स्लॅब टाकणारी तीच टीम इंटिरियरही पूर्ण करते.'
    ),
    tag: L('340+ homes handed over', '340+ घर सौंपे', '340+ घरे सुपूर्द'),
  },
  {
    image: '/images/rcc-columns.jpg',
    title: L(
      'RCC work that the drawing actually asked for',
      'नक्शे के हिसाब से ही आरसीसी काम',
      'नकाशाप्रमाणेच आरसीसी काम'
    ),
    highlight: L('RCC work', 'आरसीसी काम', 'आरसीसी काम'),
    text: L(
      'Bar bending schedule followed, cover blocks in place, cube tests on every pour, and curing logged. Zero structural claims in fifteen years.',
      'बार बेंडिंग शेड्यूल के मुताबिक सरिया, कवर ब्लॉक, हर ढलाई का क्यूब टेस्ट और क्योरिंग का रिकॉर्ड। पंद्रह साल में एक भी ढांचे की शिकायत नहीं।',
      'बार बेंडिंग शेड्यूलनुसार सळ्या, कव्हर ब्लॉक, प्रत्येक ओतकामाची क्यूब टेस्ट आणि क्युरिंगची नोंद. पंधरा वर्षांत एकही स्ट्रक्चरची तक्रार नाही.'
    ),
    tag: L('Zero structural claims', 'एक भी शिकायत नहीं', 'एकही तक्रार नाही'),
  },
  {
    image: '/images/living-room.jpg',
    title: L(
      'Finished, cleaned and ready to move in',
      'पूरा, साफ और रहने को तैयार',
      'पूर्ण, स्वच्छ आणि राहण्यास तयार'
    ),
    highlight: L('Ready to move in', 'रहने को तैयार', 'राहण्यास तयार'),
    text: L(
      'False ceiling, modular kitchen, wardrobes, painting and deep cleaning — the snag list is closed before we ask for the final payment.',
      'फॉल्स सीलिंग, मॉड्यूलर किचन, अलमारी, रंग और सफाई — आखिरी पेमेंट मांगने से पहले सारी कमियां ठीक कर देते हैं।',
      'फॉल्स सीलिंग, मॉड्युलर किचन, कपाटे, रंग आणि स्वच्छता — शेवटचे पेमेंट मागण्यापूर्वी सर्व त्रुटी दुरुस्त करतो.'
    ),
    tag: L('1 year free service', '1 साल मुफ्त सर्विस', '1 वर्ष मोफत सेवा'),
  },
]

export const heroScope = [
  L(
    'Site visit, measurement and soil check — free',
    'साइट विजिट, नाप और मिट्टी की जांच — मुफ्त',
    'साइट भेट, माप आणि मातीची तपासणी — मोफत'
  ),
  L(
    'Architectural + structural drawings',
    'आर्किटेक्चरल और स्ट्रक्चरल नक्शे',
    'आर्किटेक्चरल आणि स्ट्रक्चरल नकाशे'
  ),
  L(
    'Item-wise written estimate, rate locked',
    'आइटम के हिसाब से लिखित अनुमान, रेट फिक्स',
    'आयटमनुसार लेखी अंदाज, दर निश्चित'
  ),
  L(
    'Turnkey or labour-only contract',
    'टर्नकी या सिर्फ मजदूरी का ठेका',
    'टर्नकी किंवा फक्त मजुरीचा करार'
  ),
  L(
    'Site engineer on the job, weekly photo updates',
    'साइट पर इंजीनियर, हफ्ते में फोटो अपडेट',
    'साइटवर इंजिनिअर, आठवड्याला फोटो अपडेट'
  ),
  L(
    '1 year free service after handover',
    'सौंपने के बाद 1 साल मुफ्त सर्विस',
    'सुपूर्द केल्यानंतर 1 वर्ष मोफत सेवा'
  ),
]

/* ------------------------------------------------------------------ services */
export const services = [
  {
    id: 'residential',
    icon: 'home',
    image: '/images/house-modern.jpg',
    title: L('Residential Construction', 'घर निर्माण', 'घर बांधकाम'),
    blurb: L(
      'Turnkey homes built from the footing up — bungalows, row houses, duplexes and floor-wise additions on an existing slab.',
      'फूटिंग से शुरू करके पूरा घर — बंगला, रो-हाउस, डुप्लेक्स और पुराने स्लैब पर नई मंजिल।',
      'फूटिंगपासून सुरू करून संपूर्ण घर — बंगला, रो-हाउस, डुप्लेक्स आणि जुन्या स्लॅबवर नवीन मजला.'
    ),
    items: [
      L('New house construction', 'नए घर का निर्माण', 'नवीन घराचे बांधकाम'),
      L('Bungalow & villa', 'बंगला और विला', 'बंगला आणि व्हिला'),
      L('Row house / duplex', 'रो-हाउस / डुप्लेक्स', 'रो-हाउस / डुप्लेक्स'),
      L('Extra floor on old slab', 'पुराने स्लैब पर नई मंजिल', 'जुन्या स्लॅबवर नवीन मजला'),
      L('Farmhouse', 'फार्महाउस', 'फार्महाउस'),
      L('Labour-only contract', 'सिर्फ मजदूरी का ठेका', 'फक्त मजुरीचा करार'),
      L('Material + labour contract', 'मटेरियल सहित ठेका', 'मटेरियलसह करार'),
    ],
  },
  {
    id: 'commercial',
    icon: 'building',
    image: '/images/commercial-glass.jpg',
    title: L('Buildings & Commercial', 'इमारत और कमर्शियल', 'इमारत आणि व्यावसायिक'),
    blurb: L(
      'Multi-storey apartments, shops, showrooms and offices — planned, scheduled and delivered with proper site supervision.',
      'फ्लैट, दुकान, शोरूम और ऑफिस — योजना, शेड्यूल और पूरी देखरेख के साथ।',
      'फ्लॅट, दुकाने, शोरूम आणि कार्यालये — नियोजन, वेळापत्रक आणि पूर्ण देखरेखीसह.'
    ),
    items: [
      L('Apartment / multi-storey', 'फ्लैट / बहुमंजिला', 'फ्लॅट / बहुमजली'),
      L('Shops & showrooms', 'दुकान और शोरूम', 'दुकाने आणि शोरूम'),
      L('Office & commercial floor', 'ऑफिस और कमर्शियल फ्लोर', 'कार्यालय आणि व्यावसायिक मजला'),
      L('School & hospital block', 'स्कूल और अस्पताल ब्लॉक', 'शाळा आणि रुग्णालय ब्लॉक'),
      L('Hotel & banquet', 'होटल और बैंक्वेट', 'हॉटेल आणि बँक्वेट'),
      L('Parking & basement', 'पार्किंग और बेसमेंट', 'पार्किंग आणि बेसमेंट'),
    ],
  },
  {
    id: 'rcc',
    icon: 'structure',
    image: '/images/rebar-site.jpg',
    title: L('RCC & Structure Work', 'आरसीसी और ढांचा', 'आरसीसी आणि स्ट्रक्चर'),
    blurb: L(
      'Footing, columns, beams and slabs cast to drawing — with bar bending schedule, cover blocks and proper curing.',
      'नक्शे के मुताबिक फूटिंग, कॉलम, बीम और स्लैब — बार बेंडिंग शेड्यूल, कवर ब्लॉक और पूरी क्योरिंग के साथ।',
      'नकाशाप्रमाणे फूटिंग, कॉलम, बीम आणि स्लॅब — बार बेंडिंग शेड्यूल, कव्हर ब्लॉक आणि पूर्ण क्युरिंगसह.'
    ),
    items: [
      L('Excavation & footing', 'खुदाई और फूटिंग', 'खोदकाम आणि फूटिंग'),
      L('Column & beam casting', 'कॉलम और बीम', 'कॉलम आणि बीम'),
      L('RCC slab work', 'आरसीसी स्लैब', 'आरसीसी स्लॅब'),
      L('Steel bar bending & binding', 'सरिया मोड़ना और बांधना', 'सळ्या वाकवणे आणि बांधणे'),
      L('Centering & shuttering', 'सेंटरिंग और शटरिंग', 'सेंटरिंग आणि शटरिंग'),
      L('Concrete mix & curing', 'कंक्रीट और क्योरिंग', 'काँक्रीट आणि क्युरिंग'),
      L('Retaining wall', 'रिटेनिंग वॉल', 'रिटेनिंग वॉल'),
    ],
  },
  {
    id: 'masonry',
    icon: 'brick',
    image: '/images/frame-scaffold.jpg',
    title: L('Masonry & Plaster', 'चिनाई और प्लास्टर', 'बांधकाम आणि प्लास्टर'),
    blurb: L(
      'Brick and block work with straight lines and level courses, followed by inside–outside plaster ready for finishing.',
      'सीधी लाइन और लेवल में ईंट-ब्लॉक की चिनाई, फिर अंदर-बाहर प्लास्टर।',
      'सरळ रेषेत आणि लेव्हलमध्ये वीट-ब्लॉकचे बांधकाम, नंतर आत-बाहेर प्लास्टर.'
    ),
    items: [
      L('Brick wall / block work', 'ईंट / ब्लॉक की दीवार', 'वीट / ब्लॉकची भिंत'),
      L('Internal plaster', 'अंदर का प्लास्टर', 'आतील प्लास्टर'),
      L('External plaster', 'बाहर का प्लास्टर', 'बाहेरील प्लास्टर'),
      L('Boundary & compound wall', 'कंपाउंड वॉल', 'कंपाऊंड वॉल'),
      L('Chajja & parapet', 'छज्जा और पैरापेट', 'छज्जा आणि पॅरापेट'),
      L('Lintel work', 'लिंटल का काम', 'लिंटेलचे काम'),
    ],
  },
  {
    id: 'renovation',
    icon: 'renovate',
    image: '/images/renovation-strip.jpg',
    title: L('Renovation & Repair', 'रिनोवेशन और मरम्मत', 'नूतनीकरण आणि दुरुस्ती'),
    blurb: L(
      'Old house made new — kitchen and bathroom rebuilds, layout changes, crack repair and structural strengthening.',
      'पुराना घर नए जैसा — रसोई और बाथरूम नए सिरे से, लेआउट बदलना, दरार की मरम्मत और ढांचा मजबूत करना।',
      'जुने घर नव्यासारखे — स्वयंपाकघर आणि स्नानगृह नव्याने, लेआउट बदलणे, भेगांची दुरुस्ती आणि स्ट्रक्चर मजबूत करणे.'
    ),
    items: [
      L('Full house renovation', 'पूरे घर का रिनोवेशन', 'संपूर्ण घराचे नूतनीकरण'),
      L('Kitchen remodelling', 'रसोई नए सिरे से', 'स्वयंपाकघर नव्याने'),
      L('Bathroom rebuild', 'बाथरूम नए सिरे से', 'स्नानगृह नव्याने'),
      L('Wall breaking & shifting', 'दीवार तोड़ना और हटाना', 'भिंत तोडणे आणि हलवणे'),
      L('Crack & seepage repair', 'दरार और सीलन की मरम्मत', 'भेगा आणि गळतीची दुरुस्ती'),
      L('Structure strengthening', 'ढांचा मजबूत करना', 'स्ट्रक्चर मजबूत करणे'),
      L('Demolition & debris removal', 'तोड़फोड़ और मलबा हटाना', 'तोडकाम आणि राडारोडा हटवणे'),
    ],
  },
  {
    id: 'interior',
    icon: 'interior',
    image: '/images/interior-lounge.jpg',
    title: L('Interior & Finishing', 'इंटीरियर और फिनिशिंग', 'इंटिरियर आणि फिनिशिंग'),
    blurb: L(
      'The finishing trades that decide how the place actually feels — ceilings, woodwork, wardrobes and modular kitchens.',
      'जगह कैसी लगेगी यह तय करने वाला काम — सीलिंग, लकड़ी का काम, अलमारी और मॉड्यूलर किचन।',
      'जागा कशी दिसेल हे ठरवणारे काम — सीलिंग, लाकूडकाम, कपाटे आणि मॉड्युलर किचन.'
    ),
    items: [
      L('False ceiling & POP', 'फॉल्स सीलिंग और POP', 'फॉल्स सीलिंग आणि POP'),
      L('Modular kitchen', 'मॉड्यूलर किचन', 'मॉड्युलर किचन'),
      L('Wardrobe & storage', 'अलमारी और स्टोरेज', 'कपाटे आणि स्टोरेज'),
      L('Carpentry & furniture', 'बढ़ईगीरी और फर्नीचर', 'सुतारकाम आणि फर्निचर'),
      L('Wall panelling', 'वॉल पैनलिंग', 'वॉल पॅनेलिंग'),
      L('Glass & aluminium partition', 'कांच और एल्युमिनियम पार्टीशन', 'काच आणि अ‍ॅल्युमिनियम पार्टिशन'),
    ],
  },
  {
    id: 'flooring',
    icon: 'tile',
    image: '/images/bathroom.jpg',
    title: L('Tiling & Flooring', 'टाइल्स और फ्लोरिंग', 'टाइल्स आणि फ्लोअरिंग'),
    blurb: L(
      'Level, gap-consistent floors laid in vitrified, marble, granite or kota — plus dado, skirting and staircase cladding.',
      'लेवल में और बराबर गैप के साथ विट्रीफाइड, मार्बल, ग्रेनाइट या कोटा — साथ में डेडो, स्कर्टिंग और सीढ़ी का काम।',
      'लेव्हलमध्ये आणि समान अंतरासह व्हिट्रिफाइड, संगमरवर, ग्रॅनाइट किंवा कोटा — सोबत डॅडो, स्कर्टिंग आणि जिन्याचे काम.'
    ),
    items: [
      L('Vitrified & ceramic tiles', 'विट्रीफाइड और सेरामिक टाइल्स', 'व्हिट्रिफाइड आणि सिरॅमिक टाइल्स'),
      L('Marble & granite', 'मार्बल और ग्रेनाइट', 'संगमरवर आणि ग्रॅनाइट'),
      L('Kota & natural stone', 'कोटा और प्राकृतिक पत्थर', 'कोटा आणि नैसर्गिक दगड'),
      L('Bathroom dado', 'बाथरूम डेडो', 'स्नानगृह डॅडो'),
      L('Skirting & staircase', 'स्कर्टिंग और सीढ़ी', 'स्कर्टिंग आणि जिना'),
      L('Outdoor & parking tiles', 'बाहर और पार्किंग की टाइल्स', 'बाहेरील आणि पार्किंग टाइल्स'),
    ],
  },
  {
    id: 'painting',
    icon: 'paint',
    image: '/images/painting-exterior.jpg',
    title: L('Painting & Waterproofing', 'रंग और वॉटरप्रूफिंग', 'रंग आणि वॉटरप्रूफिंग'),
    blurb: L(
      'Putty, primer and two coats done properly — with terrace, bathroom and wall waterproofing that survives the monsoon.',
      'पुट्टी, प्राइमर और दो कोट ठीक से — साथ में छत, बाथरूम और दीवार की वॉटरप्रूफिंग जो बारिश झेल सके।',
      'पुट्टी, प्रायमर आणि दोन कोट व्यवस्थित — सोबत गच्ची, स्नानगृह आणि भिंतीचे वॉटरप्रूफिंग जे पाऊस सहन करेल.'
    ),
    items: [
      L('Interior painting', 'अंदर का रंग', 'आतील रंग'),
      L('Exterior weather coat', 'बाहर का वेदर कोट', 'बाहेरील वेदर कोट'),
      L('Putty & primer', 'पुट्टी और प्राइमर', 'पुट्टी आणि प्रायमर'),
      L('Texture & stencil', 'टेक्सचर और स्टेंसिल', 'टेक्सचर आणि स्टेन्सिल'),
      L('Terrace waterproofing', 'छत की वॉटरप्रूफिंग', 'गच्चीचे वॉटरप्रूफिंग'),
      L('Bathroom & tank waterproofing', 'बाथरूम और टंकी की वॉटरप्रूफिंग', 'स्नानगृह आणि टाकीचे वॉटरप्रूफिंग'),
    ],
  },
  {
    id: 'plumbing',
    icon: 'plumb',
    image: '/images/plumbing-pipes.jpg',
    title: L('Plumbing & Sanitary', 'प्लंबिंग और सेनेटरी', 'प्लंबिंग आणि सॅनिटरी'),
    blurb: L(
      'Concealed lines, drainage and fittings installed to a plan so leaks do not show up two years later.',
      'प्लान के मुताबिक कंसील्ड लाइन, ड्रेनेज और फिटिंग — ताकि दो साल बाद लीकेज न निकले।',
      'प्लॅननुसार कन्सील्ड लाइन, ड्रेनेज आणि फिटिंग — जेणेकरून दोन वर्षांनी गळती निघू नये.'
    ),
    items: [
      L('Concealed plumbing', 'कंसील्ड प्लंबिंग', 'कन्सील्ड प्लंबिंग'),
      L('Drainage & sewer line', 'ड्रेनेज और सीवर लाइन', 'ड्रेनेज आणि सांडपाणी लाइन'),
      L('Overhead & underground tank', 'ऊपर और नीचे की टंकी', 'वरची आणि खालची टाकी'),
      L('Sanitary fitting', 'सेनेटरी फिटिंग', 'सॅनिटरी फिटिंग'),
      L('Borewell & pump', 'बोरवेल और पंप', 'बोअरवेल आणि पंप'),
      L('Rainwater harvesting', 'बारिश के पानी का संग्रह', 'पावसाच्या पाण्याचा साठा'),
    ],
  },
  {
    id: 'electrical',
    icon: 'bolt',
    image: '/images/electrician.jpg',
    title: L('Electrical Work', 'बिजली का काम', 'विजेचे काम'),
    blurb: L(
      'ISI wiring in concealed conduit, correctly loaded DBs and earthing — tested point by point before handover.',
      'कंसील्ड कंड्यूट में ISI वायरिंग, सही लोड का DB और अर्थिंग — सौंपने से पहले हर पॉइंट की जांच।',
      'कन्सील्ड कंड्यूटमध्ये ISI वायरिंग, योग्य लोडचे DB आणि अर्थिंग — सुपूर्द करण्यापूर्वी प्रत्येक पॉइंटची तपासणी.'
    ),
    items: [
      L('Concealed wiring', 'कंसील्ड वायरिंग', 'कन्सील्ड वायरिंग'),
      L('DB & MCB panel', 'DB और MCB पैनल', 'DB आणि MCB पॅनेल'),
      L('Earthing', 'अर्थिंग', 'अर्थिंग'),
      L('Light & fan points', 'लाइट और पंखे के पॉइंट', 'लाइट आणि पंख्याचे पॉइंट'),
      L('Inverter & solar wiring', 'इन्वर्टर और सोलर वायरिंग', 'इन्व्हर्टर आणि सोलर वायरिंग'),
      L('CCTV & network cabling', 'CCTV और नेटवर्क केबलिंग', 'CCTV आणि नेटवर्क केबलिंग'),
    ],
  },
  {
    id: 'fabrication',
    icon: 'weld',
    image: '/images/welding.jpg',
    title: L('Fabrication & Steel', 'फैब्रिकेशन और स्टील', 'फॅब्रिकेशन आणि स्टील'),
    blurb: L(
      'Gates, grills, railings and shed structures fabricated on site or in the workshop, primed and finished.',
      'गेट, ग्रिल, रेलिंग और शेड का ढांचा — साइट पर या वर्कशॉप में बनाकर, प्राइमर-रंग के साथ।',
      'गेट, ग्रिल, रेलिंग आणि शेडचे स्ट्रक्चर — साइटवर किंवा वर्कशॉपमध्ये बनवून, प्रायमर-रंगासह.'
    ),
    items: [
      L('MS gate & grill', 'MS गेट और ग्रिल', 'MS गेट आणि ग्रिल'),
      L('SS railing', 'SS रेलिंग', 'SS रेलिंग'),
      L('Staircase railing', 'सीढ़ी की रेलिंग', 'जिन्याची रेलिंग'),
      L('Industrial shed', 'औद्योगिक शेड', 'औद्योगिक शेड'),
      L('Warehouse structure', 'गोदाम का ढांचा', 'गोदामाचे स्ट्रक्चर'),
      L('Solar & tank mounting', 'सोलर और टंकी माउंटिंग', 'सोलर आणि टाकी माउंटिंग'),
    ],
  },
  {
    id: 'sitework',
    icon: 'road',
    image: '/images/excavation-aerial.jpg',
    title: L('Site & External Work', 'साइट और बाहरी काम', 'साइट आणि बाहेरील काम'),
    blurb: L(
      'Everything outside the building line — levelling, paving, drainage and the landscaping that finishes a plot.',
      'इमारत के बाहर का सब कुछ — लेवलिंग, पेविंग, ड्रेनेज और बगीचे का काम।',
      'इमारतीबाहेरचे सर्व काही — लेव्हलिंग, पेव्हिंग, ड्रेनेज आणि बागेचे काम.'
    ),
    items: [
      L('Land levelling & JCB work', 'जमीन लेवलिंग और JCB काम', 'जमीन लेव्हलिंग आणि JCB काम'),
      L('Internal road & paving', 'अंदर की सड़क और पेविंग', 'आतील रस्ता आणि पेव्हिंग'),
      L('Paver block', 'पेवर ब्लॉक', 'पेव्हर ब्लॉक'),
      L('Storm water drain', 'बारिश के पानी की नाली', 'पावसाच्या पाण्याची गटार'),
      L('Septic tank', 'सेप्टिक टैंक', 'सेप्टिक टँक'),
      L('Garden & landscaping', 'बगीचा और लैंडस्केपिंग', 'बाग आणि लँडस्केपिंग'),
    ],
  },
]

/* ------------------------------------------------------------------ projects */
export const categories = {
  Building: L('Building', 'इमारत', 'इमारत'),
  Residential: L('Residential', 'रिहायशी', 'निवासी'),
  Commercial: L('Commercial', 'कमर्शियल', 'व्यावसायिक'),
  Industrial: L('Industrial', 'औद्योगिक', 'औद्योगिक'),
  Renovation: L('Renovation', 'रिनोवेशन', 'नूतनीकरण'),
}

export const projects = [
  {
    slug: 'shreeji-heights',
    title: L('Shreeji Heights', 'श्रीजी हाइट्स', 'श्रीजी हाइट्स'),
    category: 'Building',
    icon: 'building',
    badge: 'Completed',
    cover: '/images/tower-cranes.jpg',
    gallery: [
      '/images/tower-cranes.jpg',
      '/images/rcc-columns.jpg',
      '/images/frame-scaffold.jpg',
      '/images/living-bright.jpg',
    ],
    location: L('Adajan, Surat', 'अडाजण, सूरत', 'अडाजण, सुरत'),
    year: '2024',
    scope: L(
      'G+7 residential tower — 42 flats',
      'G+7 रिहायशी टावर — 42 फ्लैट',
      'G+7 निवासी टॉवर — 42 फ्लॅट'
    ),
    note: L(
      'RCC frame, brickwork, plaster, plumbing and painting handed over in 19 months.',
      'आरसीसी फ्रेम, चिनाई, प्लास्टर, प्लंबिंग और रंग — 19 महीने में सौंपा।',
      'आरसीसी फ्रेम, बांधकाम, प्लास्टर, प्लंबिंग आणि रंग — 19 महिन्यांत सुपूर्द.'
    ),
    client: L('Shreeji Developers', 'श्रीजी डेवलपर्स', 'श्रीजी डेव्हलपर्स'),
    area: '68,000 sq ft',
    duration: L('19 months', '19 महीने', '19 महिने'),
    value: '₹14.2 cr',
    team: L('64 workers at peak', 'अधिकतम 64 कारीगर', 'कमाल 64 कारागीर'),
    contract: L('Item-rate contract', 'आइटम रेट ठेका', 'आयटम रेट करार'),
    challenge: L(
      'The plot sat on soft soil next to an existing occupied building, so the raft had to be redesigned and the excavation shored before a single column could be cast. Two monsoons fell inside the schedule.',
      'प्लॉट नरम मिट्टी पर था और बगल में लोगों की रहने वाली इमारत थी, इसलिए राफ्ट दोबारा डिजाइन करना पड़ा और खुदाई को सहारा देना पड़ा। शेड्यूल में दो बरसातें आईं।',
      'प्लॉट मऊ मातीवर होता आणि शेजारी लोक राहत असलेली इमारत होती, त्यामुळे राफ्ट पुन्हा डिझाइन करावा लागला आणि खोदकामाला आधार द्यावा लागला. वेळापत्रकात दोन पावसाळे आले.'
    ),
    outcome: L(
      'Handed over 3 weeks ahead of the contract date. All 42 flats had plumbing pressure-tested and electrical point-tested before possession; the developer gave us the next tower on the same plot.',
      'ठेके की तारीख से 3 हफ्ते पहले सौंपा। कब्जे से पहले 42 फ्लैटों में प्लंबिंग का प्रेशर टेस्ट और हर बिजली पॉइंट की जांच हुई। डेवलपर ने उसी प्लॉट का अगला टावर हमें दिया।',
      'कराराच्या तारखेच्या 3 आठवडे आधी सुपूर्द केले. ताबा देण्यापूर्वी 42 फ्लॅटमध्ये प्लंबिंगची प्रेशर टेस्ट आणि प्रत्येक विजेच्या पॉइंटची तपासणी झाली. डेव्हलपरने त्याच प्लॉटवरचा पुढचा टॉवर आम्हाला दिला.'
    ),
    workDone: [
      L(
        'Raft foundation on treated soft soil',
        'नरम मिट्टी पर राफ्ट फाउंडेशन',
        'मऊ मातीवर राफ्ट फाउंडेशन'
      ),
      L(
        'RCC frame — 8 slabs, 340 columns',
        'आरसीसी फ्रेम — 8 स्लैब, 340 कॉलम',
        'आरसीसी फ्रेम — 8 स्लॅब, 340 कॉलम'
      ),
      L('AAC block masonry, 42 flats', 'AAC ब्लॉक चिनाई, 42 फ्लैट', 'AAC ब्लॉक बांधकाम, 42 फ्लॅट'),
      L('Internal and external plaster', 'अंदर-बाहर प्लास्टर', 'आत-बाहेर प्लास्टर'),
      L(
        'Concealed plumbing + 2 underground tanks',
        'कंसील्ड प्लंबिंग + 2 अंडरग्राउंड टंकी',
        'कन्सील्ड प्लंबिंग + 2 भूमिगत टाक्या'
      ),
      L('Concealed wiring with 42 DBs', '42 DB के साथ कंसील्ड वायरिंग', '42 DB सह कन्सील्ड वायरिंग'),
      L(
        'Vitrified flooring — 68,000 sq ft',
        'विट्रीफाइड फ्लोरिंग — 68,000 वर्ग फुट',
        'व्हिट्रिफाइड फ्लोअरिंग — 68,000 चौ. फूट'
      ),
      L(
        'Elevation, weather coat and lift lobbies',
        'एलिवेशन, वेदर कोट और लिफ्ट लॉबी',
        'एलिव्हेशन, वेदर कोट आणि लिफ्ट लॉबी'
      ),
    ],
    stages: [
      {
        name: L('Excavation & foundation', 'खुदाई और फाउंडेशन', 'खोदकाम आणि फाउंडेशन'),
        pct: 100,
      },
      { name: L('RCC structure', 'आरसीसी ढांचा', 'आरसीसी स्ट्रक्चर'), pct: 100 },
      { name: L('Masonry & plaster', 'चिनाई और प्लास्टर', 'बांधकाम आणि प्लास्टर'), pct: 100 },
      {
        name: L(
          'Services (plumbing, electrical)',
          'सर्विस (प्लंबिंग, बिजली)',
          'सेवा (प्लंबिंग, वीज)'
        ),
        pct: 100,
      },
      { name: L('Finishing & handover', 'फिनिशिंग और सौंपना', 'फिनिशिंग आणि सुपूर्दगी'), pct: 100 },
    ],
  },
  {
    slug: 'patel-bungalow',
    title: L('Patel Bungalow', 'पटेल बंगला', 'पटेल बंगला'),
    category: 'Residential',
    icon: 'home',
    badge: 'Completed',
    cover: '/images/house-dusk.jpg',
    gallery: [
      '/images/house-dusk.jpg',
      '/images/kitchen-modular.jpg',
      '/images/living-bright.jpg',
      '/images/bathroom.jpg',
    ],
    location: L('Vesu, Surat', 'वेसू, सूरत', 'वेसू, सुरत'),
    year: '2025',
    scope: L(
      '4 BHK bungalow — 3,200 sq ft',
      '4 BHK बंगला — 3,200 वर्ग फुट',
      '4 BHK बंगला — 3,200 चौ. फूट'
    ),
    note: L(
      'Turnkey with material, including modular kitchen and full interior finishing.',
      'मटेरियल सहित टर्नकी — मॉड्यूलर किचन और पूरा इंटीरियर शामिल।',
      'मटेरियलसह टर्नकी — मॉड्युलर किचन आणि संपूर्ण इंटिरियरसह.'
    ),
    client: L(
      'Rajesh Patel (private owner)',
      'राजेश पटेल (निजी मालिक)',
      'राजेश पटेल (खाजगी मालक)'
    ),
    area: '3,200 sq ft',
    duration: L('14 months', '14 महीने', '14 महिने'),
    value: '₹1.85 cr',
    team: L('22 workers at peak', 'अधिकतम 22 कारीगर', 'कमाल 22 कारागीर'),
    contract: L(
      'Turnkey (material + labour)',
      'टर्नकी (मटेरियल + मजदूरी)',
      'टर्नकी (मटेरियल + मजुरी)'
    ),
    challenge: L(
      'The owner wanted a double-height living room without a visible beam, and the kitchen shifted twice after the walls were already up.',
      'मालिक को बीम दिखे बिना डबल-हाइट लिविंग रूम चाहिए था, और दीवारें बनने के बाद रसोई दो बार बदलनी पड़ी।',
      'मालकाला बीम न दिसणारा डबल-हाइट लिव्हिंग रूम हवा होता, आणि भिंती बांधल्यानंतर स्वयंपाकघर दोनदा हलवावे लागले.'
    ),
    outcome: L(
      'The beam was hidden inside a designed drop ceiling and the kitchen was re-run without breaking the slab. Handed over in 14 months against a 15-month contract, with every material bill shared.',
      'डिजाइन किए ड्रॉप सीलिंग में बीम छिपा दिया और स्लैब तोड़े बिना रसोई दोबारा बिछाई। 15 महीने के ठेके के मुकाबले 14 महीने में सौंपा, हर मटेरियल का बिल दिखाकर।',
      'डिझाइन केलेल्या ड्रॉप सीलिंगमध्ये बीम लपवला आणि स्लॅब न तोडता स्वयंपाकघर पुन्हा मांडले. 15 महिन्यांच्या करारापेक्षा 14 महिन्यांत सुपूर्द केले, प्रत्येक मटेरियलचे बिल दाखवून.'
    ),
    workDone: [
      L(
        'Footing, plinth and 2 RCC slabs',
        'फूटिंग, प्लिंथ और 2 आरसीसी स्लैब',
        'फूटिंग, प्लिंथ आणि 2 आरसीसी स्लॅब'
      ),
      L(
        'Brickwork and double-coat plaster',
        'ईंट का काम और दो कोट प्लास्टर',
        'वीटकाम आणि दोन कोट प्लास्टर'
      ),
      L(
        'Concealed plumbing, 4 bathrooms',
        'कंसील्ड प्लंबिंग, 4 बाथरूम',
        'कन्सील्ड प्लंबिंग, 4 स्नानगृहे'
      ),
      L(
        'Wiring, DB, inverter and CCTV points',
        'वायरिंग, DB, इन्वर्टर और CCTV पॉइंट',
        'वायरिंग, DB, इन्व्हर्टर आणि CCTV पॉइंट'
      ),
      L(
        'Italian marble flooring in living areas',
        'लिविंग एरिया में इटैलियन मार्बल',
        'लिव्हिंग एरियात इटालियन संगमरवर'
      ),
      L('Modular kitchen and 6 wardrobes', 'मॉड्यूलर किचन और 6 अलमारी', 'मॉड्युलर किचन आणि 6 कपाटे'),
      L(
        'False ceiling, POP and full painting',
        'फॉल्स सीलिंग, POP और पूरा रंग',
        'फॉल्स सीलिंग, POP आणि संपूर्ण रंग'
      ),
      L(
        'Compound wall, gate and paver parking',
        'कंपाउंड वॉल, गेट और पेवर पार्किंग',
        'कंपाऊंड वॉल, गेट आणि पेव्हर पार्किंग'
      ),
    ],
    stages: [
      { name: L('Foundation & plinth', 'फाउंडेशन और प्लिंथ', 'फाउंडेशन आणि प्लिंथ'), pct: 100 },
      { name: L('RCC & masonry', 'आरसीसी और चिनाई', 'आरसीसी आणि बांधकाम'), pct: 100 },
      { name: L('Services & plaster', 'सर्विस और प्लास्टर', 'सेवा आणि प्लास्टर'), pct: 100 },
      { name: L('Interior & finishing', 'इंटीरियर और फिनिशिंग', 'इंटिरियर आणि फिनिशिंग'), pct: 100 },
      {
        name: L('External & handover', 'बाहरी काम और सौंपना', 'बाहेरील काम आणि सुपूर्दगी'),
        pct: 100,
      },
    ],
  },
  {
    slug: 'krishna-arcade',
    title: L('Krishna Arcade', 'कृष्णा आर्केड', 'कृष्णा आर्केड'),
    category: 'Commercial',
    icon: 'shop',
    badge: 'Completed',
    cover: '/images/commercial-glass.jpg',
    gallery: [
      '/images/commercial-glass.jpg',
      '/images/commercial-hall.jpg',
      '/images/commercial-cafe.jpg',
      '/images/rebar-site.jpg',
    ],
    location: L('Ring Road, Surat', 'रिंग रोड, सूरत', 'रिंग रोड, सुरत'),
    year: '2025',
    scope: L(
      '18 shops + 2 office floors',
      '18 दुकानें + 2 ऑफिस फ्लोर',
      '18 दुकाने + 2 कार्यालय मजले'
    ),
    note: L(
      'Structure, elevation, flooring and external glazing under one contract.',
      'ढांचा, एलिवेशन, फ्लोरिंग और बाहरी ग्लेजिंग एक ही ठेके में।',
      'स्ट्रक्चर, एलिव्हेशन, फ्लोअरिंग आणि बाहेरील ग्लेझिंग एकाच करारात.'
    ),
    client: L('Krishna Estate LLP', 'कृष्णा एस्टेट LLP', 'कृष्णा इस्टेट LLP'),
    area: '41,500 sq ft',
    duration: L('16 months', '16 महीने', '16 महिने'),
    value: '₹9.6 cr',
    team: L('48 workers at peak', 'अधिकतम 48 कारीगर', 'कमाल 48 कारागीर'),
    contract: L('Item-rate contract', 'आइटम रेट ठेका', 'आयटम रेट करार'),
    challenge: L(
      'A commercial road frontage meant no daytime material unloading and a column grid that had to leave every shop front clear.',
      'कमर्शियल रोड पर होने से दिन में मटेरियल नहीं उतार सकते थे, और हर दुकान का आगे का हिस्सा खुला रहे ऐसा कॉलम ग्रिड करना पड़ा।',
      'व्यावसायिक रस्त्यावर असल्याने दिवसा मटेरियल उतरवता येत नव्हते, आणि प्रत्येक दुकानाचा पुढील भाग मोकळा राहील असा कॉलम ग्रिड करावा लागला.'
    ),
    outcome: L(
      'Material moved on a night schedule for 11 months. Transfer girders kept all 18 shop fronts column-free; 14 of the 18 shops were sold before completion.',
      '11 महीने रात में मटेरियल पहुंचाया। ट्रांसफर गर्डर से 18 की 18 दुकानों का अगला हिस्सा कॉलम-मुक्त रखा; पूरा होने से पहले 18 में से 14 दुकानें बिक गईं।',
      '11 महिने रात्री मटेरियल पोहोचवले. ट्रान्सफर गर्डरने 18 पैकी 18 दुकानांचा पुढील भाग कॉलम-मुक्त ठेवला; पूर्ण होण्यापूर्वी 18 पैकी 14 दुकाने विकली गेली.'
    ),
    workDone: [
      L('Piled foundation, 96 piles', 'पाइल फाउंडेशन, 96 पाइल', 'पाइल फाउंडेशन, 96 पाइल'),
      L(
        'RCC frame with transfer girders',
        'ट्रांसफर गर्डर के साथ आरसीसी फ्रेम',
        'ट्रान्सफर गर्डरसह आरसीसी फ्रेम'
      ),
      L('Basement parking and ramp', 'बेसमेंट पार्किंग और रैंप', 'बेसमेंट पार्किंग आणि रॅम्प'),
      L('Block masonry and plaster', 'ब्लॉक चिनाई और प्लास्टर', 'ब्लॉक बांधकाम आणि प्लास्टर'),
      L(
        'Structural glazing on front elevation',
        'सामने के हिस्से में स्ट्रक्चरल ग्लेजिंग',
        'पुढील भागात स्ट्रक्चरल ग्लेझिंग'
      ),
      L('Kota and vitrified flooring', 'कोटा और विट्रीफाइड फ्लोरिंग', 'कोटा आणि व्हिट्रिफाइड फ्लोअरिंग'),
      L('Fire line, sump and pump room', 'फायर लाइन, सम्प और पंप रूम', 'फायर लाइन, सम्प आणि पंप रूम'),
      L(
        'Signage frames and external lighting',
        'साइनबोर्ड फ्रेम और बाहरी लाइटिंग',
        'साइनबोर्ड फ्रेम आणि बाहेरील लाइटिंग'
      ),
    ],
    stages: [
      { name: L('Piling & foundation', 'पाइलिंग और फाउंडेशन', 'पाइलिंग आणि फाउंडेशन'), pct: 100 },
      { name: L('RCC structure', 'आरसीसी ढांचा', 'आरसीसी स्ट्रक्चर'), pct: 100 },
      { name: L('Masonry & plaster', 'चिनाई और प्लास्टर', 'बांधकाम आणि प्लास्टर'), pct: 100 },
      { name: L('Glazing & flooring', 'ग्लेजिंग और फ्लोरिंग', 'ग्लेझिंग आणि फ्लोअरिंग'), pct: 100 },
      { name: L('Services & handover', 'सर्विस और सौंपना', 'सेवा आणि सुपूर्दगी'), pct: 100 },
    ],
  },
  {
    slug: 'sunrise-row-houses',
    title: L('Sunrise Row Houses', 'सनराइज रो हाउस', 'सनराइज रो हाउस'),
    category: 'Residential',
    icon: 'home',
    badge: 'Ongoing',
    cover: '/images/house-white.jpg',
    gallery: [
      '/images/house-white.jpg',
      '/images/frame-scaffold.jpg',
      '/images/excavation-aerial.jpg',
      '/images/rcc-columns.jpg',
    ],
    location: L('Kamrej', 'कामरेज', 'कामरेज'),
    year: '2026',
    scope: L('12 row houses — phase 1', '12 रो हाउस — फेज 1', '12 रो हाउस — टप्पा 1'),
    note: L(
      'Footing to slab done; masonry and finishing in progress.',
      'फूटिंग से स्लैब तक पूरा; चिनाई और फिनिशिंग चल रही है।',
      'फूटिंगपासून स्लॅबपर्यंत पूर्ण; बांधकाम आणि फिनिशिंग सुरू आहे.'
    ),
    client: L('Sunrise Infra', 'सनराइज इंफ्रा', 'सनराइज इन्फ्रा'),
    area: '21,600 sq ft',
    duration: L('11 months (7 done)', '11 महीने (7 पूरे)', '11 महिने (7 पूर्ण)'),
    value: '₹4.4 cr',
    team: L('31 workers on site', 'साइट पर 31 कारीगर', 'साइटवर 31 कारागीर'),
    contract: L(
      'Turnkey (material + labour)',
      'टर्नकी (मटेरियल + मजदूरी)',
      'टर्नकी (मटेरियल + मजुरी)'
    ),
    challenge: L(
      'Twelve identical units built in parallel rather than one after another, so every trade has to move as one line across all twelve.',
      'बारह एक जैसे यूनिट एक के बाद एक नहीं बल्कि साथ-साथ बन रहे हैं, इसलिए हर टीम को बारहों में एक लाइन में आगे बढ़ना पड़ता है।',
      'बारा सारखी युनिट एकामागून एक नव्हे तर एकत्र बांधली जात आहेत, त्यामुळे प्रत्येक टीमला बाराही ठिकाणी एका रेषेत पुढे जावे लागते.'
    ),
    outcome: L(
      'All 12 slabs cast within 9 weeks of each other. Currently on schedule for a September handover; units 1–4 are already at plaster stage.',
      'बारहों स्लैब 9 हफ्तों के अंदर पड़ गए। सितंबर की सौंपाई के लिए काम समय पर चल रहा है; यूनिट 1–4 प्लास्टर तक पहुंच गए हैं।',
      'बाराही स्लॅब 9 आठवड्यांच्या आत टाकले. सप्टेंबरच्या सुपूर्दगीसाठी काम वेळेवर सुरू आहे; युनिट 1–4 प्लास्टरपर्यंत पोहोचली आहेत.'
    ),
    workDone: [
      L(
        'Land levelling and plot marking',
        'जमीन लेवलिंग और प्लॉट मार्किंग',
        'जमीन लेव्हलिंग आणि प्लॉट मार्किंग'
      ),
      L(
        'Footing and plinth — all 12 units',
        'फूटिंग और प्लिंथ — बारहों यूनिट',
        'फूटिंग आणि प्लिंथ — बाराही युनिट'
      ),
      L(
        'RCC columns and 12 slabs cast',
        'आरसीसी कॉलम और 12 स्लैब',
        'आरसीसी कॉलम आणि 12 स्लॅब'
      ),
      L('Brickwork — units 1 to 8', 'ईंट का काम — यूनिट 1 से 8', 'वीटकाम — युनिट 1 ते 8'),
      L(
        'Internal plaster — units 1 to 4',
        'अंदर का प्लास्टर — यूनिट 1 से 4',
        'आतील प्लास्टर — युनिट 1 ते 4'
      ),
      L(
        'Internal road and drainage line',
        'अंदर की सड़क और ड्रेनेज लाइन',
        'आतील रस्ता आणि ड्रेनेज लाइन'
      ),
    ],
    stages: [
      { name: L('Site & foundation', 'साइट और फाउंडेशन', 'साइट आणि फाउंडेशन'), pct: 100 },
      { name: L('RCC structure', 'आरसीसी ढांचा', 'आरसीसी स्ट्रक्चर'), pct: 100 },
      { name: L('Masonry', 'चिनाई', 'बांधकाम'), pct: 67 },
      { name: L('Plaster & services', 'प्लास्टर और सर्विस', 'प्लास्टर आणि सेवा'), pct: 33 },
      { name: L('Finishing & handover', 'फिनिशिंग और सौंपना', 'फिनिशिंग आणि सुपूर्दगी'), pct: 0 },
    ],
  },
  {
    slug: 'ambika-industrial-shed',
    title: L('Ambika Industrial Shed', 'अंबिका इंडस्ट्रियल शेड', 'अंबिका इंडस्ट्रियल शेड'),
    category: 'Industrial',
    icon: 'shed',
    badge: 'Completed',
    cover: '/images/welding.jpg',
    gallery: [
      '/images/welding.jpg',
      '/images/commercial-hall.jpg',
      '/images/excavator.jpg',
      '/images/carpentry.jpg',
    ],
    location: L('Sachin GIDC', 'सचिन GIDC', 'सचिन GIDC'),
    year: '2024',
    scope: L(
      '22,000 sq ft warehouse',
      '22,000 वर्ग फुट गोदाम',
      '22,000 चौ. फूट गोदाम'
    ),
    note: L(
      'Steel fabrication, roofing sheets, flooring and boundary wall.',
      'स्टील फैब्रिकेशन, चादरें, फ्लोरिंग और कंपाउंड वॉल।',
      'स्टील फॅब्रिकेशन, पत्रे, फ्लोअरिंग आणि कंपाऊंड वॉल.'
    ),
    client: L(
      'Ambika Textiles Pvt Ltd',
      'अंबिका टेक्सटाइल्स प्रा. लि.',
      'अंबिका टेक्सटाइल्स प्रा. लि.'
    ),
    area: '22,000 sq ft',
    duration: L('7 months', '7 महीने', '7 महिने'),
    value: '₹3.1 cr',
    team: L('27 workers at peak', 'अधिकतम 27 कारीगर', 'कमाल 27 कारागीर'),
    contract: L(
      'Turnkey (material + labour)',
      'टर्नकी (मटेरियल + मजदूरी)',
      'टर्नकी (मटेरियल + मजुरी)'
    ),
    challenge: L(
      'The client needed a clear 24-metre span with no internal columns so the looms could be laid out in continuous rows.',
      'ग्राहक को अंदर कॉलम के बिना 24 मीटर का खुला स्पैन चाहिए था ताकि लूम लगातार लाइन में लगाए जा सकें।',
      'ग्राहकाला आत कॉलम नसलेला 24 मीटरचा मोकळा स्पॅन हवा होता जेणेकरून लूम सलग रांगेत मांडता येतील.'
    ),
    outcome: L(
      'Pre-engineered steel trusses fabricated in our workshop and erected in 16 days. The shed was handed over 3 weeks early and the client added a second phase.',
      'हमारी वर्कशॉप में बने स्टील ट्रस 16 दिन में खड़े किए। शेड 3 हफ्ते पहले सौंपा और ग्राहक ने दूसरा फेज भी दिया।',
      'आमच्या वर्कशॉपमध्ये बनवलेले स्टील ट्रस 16 दिवसांत उभे केले. शेड 3 आठवडे आधी सुपूर्द केले आणि ग्राहकाने दुसरा टप्पाही दिला.'
    ),
    workDone: [
      L('Site levelling and 1.2 m filling', 'साइट लेवलिंग और 1.2 मी. भराई', 'साइट लेव्हलिंग आणि 1.2 मी. भराव'),
      L(
        'Isolated footings for 34 steel columns',
        '34 स्टील कॉलम के लिए फूटिंग',
        '34 स्टील कॉलमसाठी फूटिंग'
      ),
      L(
        '24 m clear-span steel trusses',
        '24 मी. खुले स्पैन के स्टील ट्रस',
        '24 मी. मोकळ्या स्पॅनचे स्टील ट्रस'
      ),
      L(
        'Colour-coated roofing and side cladding',
        'कलर-कोटेड चादरें और साइड क्लैडिंग',
        'कलर-कोटेड पत्रे आणि साइड क्लॅडिंग'
      ),
      L(
        'VDF industrial flooring, 22,000 sq ft',
        'VDF औद्योगिक फ्लोरिंग, 22,000 वर्ग फुट',
        'VDF औद्योगिक फ्लोअरिंग, 22,000 चौ. फूट'
      ),
      L('Office block, 1,400 sq ft', 'ऑफिस ब्लॉक, 1,400 वर्ग फुट', 'कार्यालय ब्लॉक, 1,400 चौ. फूट'),
      L(
        'Compound wall, gate and paver yard',
        'कंपाउंड वॉल, गेट और पेवर यार्ड',
        'कंपाऊंड वॉल, गेट आणि पेव्हर यार्ड'
      ),
      L('LT panel, lighting and earthing', 'LT पैनल, लाइटिंग और अर्थिंग', 'LT पॅनेल, लाइटिंग आणि अर्थिंग'),
    ],
    stages: [
      { name: L('Site work & footings', 'साइट काम और फूटिंग', 'साइट काम आणि फूटिंग'), pct: 100 },
      { name: L('Steel fabrication', 'स्टील फैब्रिकेशन', 'स्टील फॅब्रिकेशन'), pct: 100 },
      { name: L('Erection & roofing', 'खड़ा करना और छत', 'उभारणी आणि छत'), pct: 100 },
      {
        name: L('Flooring & office block', 'फ्लोरिंग और ऑफिस ब्लॉक', 'फ्लोअरिंग आणि कार्यालय ब्लॉक'),
        pct: 100,
      },
      { name: L('Services & handover', 'सर्विस और सौंपना', 'सेवा आणि सुपूर्दगी'), pct: 100 },
    ],
  },
  {
    slug: 'mehta-house-renovation',
    title: L('Mehta House Renovation', 'मेहता हाउस रिनोवेशन', 'मेहता हाउस नूतनीकरण'),
    category: 'Renovation',
    icon: 'renovate',
    badge: 'Completed',
    cover: '/images/renovation-strip.jpg',
    gallery: [
      '/images/renovation-strip.jpg',
      '/images/interior-warm.jpg',
      '/images/kitchen-modular.jpg',
      '/images/paint-roller.jpg',
    ],
    location: L('Athwa, Surat', 'अठवा, सूरत', 'अठवा, सुरत'),
    year: '2025',
    scope: L(
      '35-year-old house rebuilt',
      '35 साल पुराना घर नए सिरे से',
      '35 वर्षे जुने घर नव्याने'
    ),
    note: L(
      'Column strengthening, new slab for one floor, complete interior redo.',
      'कॉलम मजबूत करना, एक मंजिल का नया स्लैब, पूरा इंटीरियर नए सिरे से।',
      'कॉलम मजबूत करणे, एका मजल्याचा नवीन स्लॅब, संपूर्ण इंटिरियर नव्याने.'
    ),
    client: L('Hetal Desai (private owner)', 'हेतल देसाई (निजी मालिक)', 'हेतल देसाई (खाजगी मालक)'),
    area: '2,400 sq ft',
    duration: L('9 months', '9 महीने', '9 महिने'),
    value: '₹86 lakh',
    team: L('18 workers at peak', 'अधिकतम 18 कारीगर', 'कमाल 18 कारागीर'),
    contract: L(
      'Turnkey (material + labour)',
      'टर्नकी (मटेरियल + मजदूरी)',
      'टर्नकी (मटेरियल + मजुरी)'
    ),
    challenge: L(
      'A 35-year-old structure with cracked columns and years of terrace leakage — and the family living next door throughout the work.',
      '35 साल पुराना ढांचा, दरार वाले कॉलम और सालों से छत में लीकेज — और पूरे काम के दौरान परिवार बगल में ही रहता था।',
      '35 वर्षे जुने स्ट्रक्चर, भेगा पडलेले कॉलम आणि वर्षानुवर्षे गच्चीत गळती — आणि संपूर्ण कामादरम्यान कुटुंब शेजारीच राहत होते.'
    ),
    outcome: L(
      'Columns jacketed, a new slab cast over the first floor, and the terrace treated. Two monsoons later there is still no seepage anywhere in the house.',
      'कॉलम पर जैकेटिंग, पहली मंजिल पर नया स्लैब और छत का ट्रीटमेंट। दो बरसात बाद भी घर में कहीं सीलन नहीं है।',
      'कॉलमवर जॅकेटिंग, पहिल्या मजल्यावर नवीन स्लॅब आणि गच्चीचे ट्रीटमेंट. दोन पावसाळ्यांनंतरही घरात कुठेही ओलावा नाही.'
    ),
    workDone: [
      L(
        'Structural survey and load testing',
        'स्ट्रक्चरल सर्वे और लोड टेस्ट',
        'स्ट्रक्चरल सर्व्हे आणि लोड टेस्ट'
      ),
      L('Column jacketing — 14 columns', 'कॉलम जैकेटिंग — 14 कॉलम', 'कॉलम जॅकेटिंग — 14 कॉलम'),
      L(
        'New RCC slab over first floor',
        'पहली मंजिल पर नया आरसीसी स्लैब',
        'पहिल्या मजल्यावर नवीन आरसीसी स्लॅब'
      ),
      L(
        'Internal walls shifted, new layout',
        'अंदर की दीवारें हटाईं, नया लेआउट',
        'आतील भिंती हलवल्या, नवीन लेआउट'
      ),
      L(
        'Terrace and bathroom waterproofing',
        'छत और बाथरूम की वॉटरप्रूफिंग',
        'गच्ची आणि स्नानगृहाचे वॉटरप्रूफिंग'
      ),
      L('All new plumbing and wiring', 'नई प्लंबिंग और वायरिंग', 'नवीन प्लंबिंग आणि वायरिंग'),
      L(
        'New flooring, kitchen and wardrobes',
        'नई फ्लोरिंग, रसोई और अलमारी',
        'नवीन फ्लोअरिंग, स्वयंपाकघर आणि कपाटे'
      ),
      L(
        'Full interior and exterior painting',
        'अंदर-बाहर पूरा रंग',
        'आत-बाहेर संपूर्ण रंग'
      ),
    ],
    stages: [
      { name: L('Survey & demolition', 'सर्वे और तोड़फोड़', 'सर्व्हे आणि तोडकाम'), pct: 100 },
      {
        name: L('Strengthening & new RCC', 'मजबूती और नया आरसीसी', 'मजबुतीकरण आणि नवीन आरसीसी'),
        pct: 100,
      },
      {
        name: L('Waterproofing & services', 'वॉटरप्रूफिंग और सर्विस', 'वॉटरप्रूफिंग आणि सेवा'),
        pct: 100,
      },
      { name: L('Interior & finishing', 'इंटीरियर और फिनिशिंग', 'इंटिरियर आणि फिनिशिंग'), pct: 100 },
      {
        name: L('Snag list & handover', 'कमियां ठीक करना और सौंपना', 'त्रुटी दुरुस्ती आणि सुपूर्दगी'),
        pct: 100,
      },
    ],
  },
  {
    slug: 'gokul-complex-waterproofing',
    title: L(
      'Gokul Complex Waterproofing',
      'गोकुल कॉम्प्लेक्स वॉटरप्रूफिंग',
      'गोकुळ कॉम्प्लेक्स वॉटरप्रूफिंग'
    ),
    category: 'Renovation',
    icon: 'paint',
    badge: 'Ongoing',
    cover: '/images/painting-exterior.jpg',
    gallery: [
      '/images/painting-exterior.jpg',
      '/images/paint-roller.jpg',
      '/images/frame-scaffold.jpg',
      '/images/worker-portrait.jpg',
    ],
    location: L('Katargam, Surat', 'कतारगाम, सूरत', 'कतारगाम, सुरत'),
    year: '2026',
    scope: L(
      '3 towers — terrace + external',
      '3 टावर — छत और बाहरी काम',
      '3 टॉवर — गच्ची आणि बाहेरील काम'
    ),
    note: L(
      'Terrace treatment, crack filling and weather-coat painting.',
      'छत का ट्रीटमेंट, दरार भरना और वेदर कोट रंग।',
      'गच्चीचे ट्रीटमेंट, भेगा भरणे आणि वेदर कोट रंग.'
    ),
    client: L('Gokul Residency Society', 'गोकुल रेजीडेंसी सोसाइटी', 'गोकुळ रेसिडेन्सी सोसायटी'),
    area: '1.1 lakh sq ft',
    duration: L('5 months (3 done)', '5 महीने (3 पूरे)', '5 महिने (3 पूर्ण)'),
    value: '₹1.35 cr',
    team: L('24 workers on site', 'साइट पर 24 कारीगर', 'साइटवर 24 कारागीर'),
    contract: L('Item-rate contract', 'आइटम रेट ठेका', 'आयटम रेट करार'),
    challenge: L(
      'All three towers are fully occupied, so no scaffolding could block entrances and every flat had to keep water supply through the tank work.',
      'तीनों टावरों में लोग रहते हैं, इसलिए दरवाजे बंद न हों ऐसी स्कैफोल्डिंग करनी पड़ी और टंकी के काम के दौरान हर फ्लैट में पानी चालू रखना पड़ा।',
      'तिन्ही टॉवरमध्ये लोक राहतात, त्यामुळे प्रवेशद्वार अडणार नाही अशी स्कॅफोल्डिंग करावी लागली आणि टाकीच्या कामादरम्यान प्रत्येक फ्लॅटमध्ये पाणी चालू ठेवावे लागले.'
    ),
    outcome: L(
      'Work is running tower by tower on rope access instead of full scaffolding. Tower A and B are complete and have already been through one heavy spell with no reported leakage.',
      'पूरी स्कैफोल्डिंग की जगह रस्सी से टावर दर टावर काम चल रहा है। टावर A और B पूरे हो गए हैं और एक तेज बारिश के बाद भी कोई लीकेज की शिकायत नहीं आई।',
      'संपूर्ण स्कॅफोल्डिंगऐवजी दोरीने टॉवरनुसार काम सुरू आहे. टॉवर A आणि B पूर्ण झाले असून एका जोरदार पावसानंतरही गळतीची तक्रार आलेली नाही.'
    ),
    workDone: [
      L('Crack survey of all 3 towers', 'तीनों टावरों का दरार सर्वे', 'तिन्ही टॉवरचा भेगा सर्व्हे'),
      L(
        'Terrace treatment — Tower A & B',
        'छत का ट्रीटमेंट — टावर A और B',
        'गच्चीचे ट्रीटमेंट — टॉवर A आणि B'
      ),
      L(
        'External crack filling and putty',
        'बाहर की दरार भरना और पुट्टी',
        'बाहेरील भेगा भरणे आणि पुट्टी'
      ),
      L(
        'Weather-coat painting — Tower A & B',
        'वेदर कोट रंग — टावर A और B',
        'वेदर कोट रंग — टॉवर A आणि B'
      ),
      L(
        'Overhead tank cleaning and coating',
        'ऊपर की टंकी की सफाई और कोटिंग',
        'वरच्या टाकीची स्वच्छता आणि कोटिंग'
      ),
      L(
        'Rainwater downtake pipe replacement',
        'बारिश के पानी की पाइप बदलना',
        'पावसाच्या पाण्याची पाइप बदलणे'
      ),
    ],
    stages: [
      { name: L('Survey & scaffolding', 'सर्वे और स्कैफोल्डिंग', 'सर्व्हे आणि स्कॅफोल्डिंग'), pct: 100 },
      { name: L('Terrace waterproofing', 'छत की वॉटरप्रूफिंग', 'गच्चीचे वॉटरप्रूफिंग'), pct: 100 },
      { name: L('Crack filling & putty', 'दरार भरना और पुट्टी', 'भेगा भरणे आणि पुट्टी'), pct: 78 },
      { name: L('Weather-coat painting', 'वेदर कोट रंग', 'वेदर कोट रंग'), pct: 62 },
      { name: L('Tanks & handover', 'टंकी और सौंपना', 'टाक्या आणि सुपूर्दगी'), pct: 20 },
    ],
  },
  {
    slug: 'radhe-farmhouse',
    title: L('Radhe Farmhouse', 'राधे फार्महाउस', 'राधे फार्महाउस'),
    category: 'Residential',
    icon: 'home',
    badge: 'Completed',
    cover: '/images/villa-modern.jpg',
    gallery: [
      '/images/villa-modern.jpg',
      '/images/villa-pool.jpg',
      '/images/interior-lounge.jpg',
      '/images/excavator.jpg',
    ],
    location: L('Bardoli Road', 'बारडोली रोड', 'बारडोली रोड'),
    year: '2023',
    scope: L(
      'Farmhouse with pool & landscaping',
      'स्विमिंग पूल और बगीचे के साथ फार्महाउस',
      'स्विमिंग पूल आणि बागेसह फार्महाउस'
    ),
    note: L(
      'Structure, stone cladding, paver blocks and garden work.',
      'ढांचा, पत्थर की क्लैडिंग, पेवर ब्लॉक और बगीचे का काम।',
      'स्ट्रक्चर, दगडी क्लॅडिंग, पेव्हर ब्लॉक आणि बागेचे काम.'
    ),
    client: L('Radhe Farms', 'राधे फार्म्स', 'राधे फार्म्स'),
    area: '4,800 sq ft + 1 acre plot',
    duration: L('13 months', '13 महीने', '13 महिने'),
    value: '₹2.4 cr',
    team: L('26 workers at peak', 'अधिकतम 26 कारीगर', 'कमाल 26 कारागीर'),
    contract: L(
      'Turnkey (material + labour)',
      'टर्नकी (मटेरियल + मजदूरी)',
      'टर्नकी (मटेरियल + मजुरी)'
    ),
    challenge: L(
      'A one-acre plot 22 km outside the city with no water line, no power connection and a 1.5 m level difference across the site.',
      'शहर से 22 किमी दूर एक एकड़ का प्लॉट — न पानी की लाइन, न बिजली का कनेक्शन और साइट में 1.5 मीटर का लेवल फर्क।',
      'शहरापासून 22 किमी दूर एक एकरचा प्लॉट — पाण्याची लाइन नाही, विजेचे कनेक्शन नाही आणि साइटमध्ये 1.5 मीटरचा लेव्हल फरक.'
    ),
    outcome: L(
      'A borewell and DG set were arranged in week one so work never stopped. The plot was terraced into two levels and the farmhouse was handed over ready to occupy, garden included.',
      'पहले ही हफ्ते बोरवेल और DG सेट लगाया ताकि काम न रुके। प्लॉट को दो लेवल में बांटा और बगीचे सहित फार्महाउस रहने लायक सौंपा।',
      'पहिल्याच आठवड्यात बोअरवेल आणि DG सेट बसवला जेणेकरून काम थांबू नये. प्लॉट दोन लेव्हलमध्ये विभागला आणि बागेसह फार्महाउस राहण्यायोग्य सुपूर्द केले.'
    ),
    workDone: [
      L('Borewell, sump and DG connection', 'बोरवेल, सम्प और DG कनेक्शन', 'बोअरवेल, सम्प आणि DG कनेक्शन'),
      L('Site terracing across 1 acre', 'एक एकड़ में लेवलिंग और टेरेसिंग', 'एक एकरात लेव्हलिंग आणि टेरेसिंग'),
      L(
        'RCC structure — ground + 1',
        'आरसीसी ढांचा — ग्राउंड + 1',
        'आरसीसी स्ट्रक्चर — ग्राउंड + 1'
      ),
      L(
        'Natural stone cladding on elevation',
        'एलिवेशन पर प्राकृतिक पत्थर की क्लैडिंग',
        'एलिव्हेशनवर नैसर्गिक दगडी क्लॅडिंग'
      ),
      L(
        'Swimming pool with filtration room',
        'फिल्ट्रेशन रूम के साथ स्विमिंग पूल',
        'फिल्ट्रेशन रूमसह स्विमिंग पूल'
      ),
      L(
        'Paver block driveway, 6,000 sq ft',
        'पेवर ब्लॉक ड्राइववे, 6,000 वर्ग फुट',
        'पेव्हर ब्लॉक ड्राइव्हवे, 6,000 चौ. फूट'
      ),
      L(
        'Landscaping, lawn and drip irrigation',
        'लैंडस्केपिंग, लॉन और ड्रिप सिंचाई',
        'लँडस्केपिंग, लॉन आणि ठिबक सिंचन'
      ),
      L(
        'Boundary wall, 420 running feet',
        'कंपाउंड वॉल, 420 रनिंग फुट',
        'कंपाऊंड वॉल, 420 रनिंग फूट'
      ),
    ],
    stages: [
      { name: L('Site development', 'साइट डेवलपमेंट', 'साइट डेव्हलपमेंट'), pct: 100 },
      { name: L('RCC & masonry', 'आरसीसी और चिनाई', 'आरसीसी आणि बांधकाम'), pct: 100 },
      { name: L('Pool & external work', 'पूल और बाहरी काम', 'पूल आणि बाहेरील काम'), pct: 100 },
      { name: L('Interior & finishing', 'इंटीरियर और फिनिशिंग', 'इंटिरियर आणि फिनिशिंग'), pct: 100 },
      {
        name: L('Landscaping & handover', 'लैंडस्केपिंग और सौंपना', 'लँडस्केपिंग आणि सुपूर्दगी'),
        pct: 100,
      },
    ],
  },
]

/* ------------------------------------------------------------------- process */
export const process = [
  {
    image: '/images/consult-drawing.jpg',
    title: L('Site visit & measurement', 'साइट विजिट और नाप', 'साइट भेट आणि माप'),
    text: L(
      'We come to the plot, take measurements, check soil and access, and understand exactly what you want built.',
      'हम प्लॉट पर आते हैं, नाप लेते हैं, मिट्टी और रास्ता देखते हैं और समझते हैं कि आपको क्या बनवाना है।',
      'आम्ही प्लॉटवर येतो, माप घेतो, माती आणि रस्ता तपासतो आणि तुम्हाला काय बांधायचे आहे ते नेमके समजून घेतो.'
    ),
  },
  {
    image: '/images/drawing-plan.jpg',
    title: L('Drawing & estimate', 'नक्शा और अनुमान', 'नकाशा आणि अंदाज'),
    text: L(
      'You get a plan, a material specification and an item-wise rate sheet — no hidden lines added later.',
      'आपको नक्शा, मटेरियल का ब्योरा और आइटम के हिसाब से रेट लिस्ट मिलती है — बाद में कोई छिपी लाइन नहीं जुड़ती।',
      'तुम्हाला नकाशा, मटेरियलचा तपशील आणि आयटमनुसार दरपत्रक मिळते — नंतर कोणतीही लपवलेली ओळ जोडली जात नाही.'
    ),
  },
  {
    image: '/images/site-survey.jpg',
    title: L('Agreement & schedule', 'अनुबंध और शेड्यूल', 'करार आणि वेळापत्रक'),
    text: L(
      'Written contract with stage-wise payment and a dated schedule for each milestone from footing to handover.',
      'चरणवार पेमेंट और फूटिंग से सौंपने तक की तारीखों के साथ लिखित अनुबंध।',
      'टप्प्यानुसार पेमेंट आणि फूटिंगपासून सुपूर्दगीपर्यंतच्या तारखांसह लेखी करार.'
    ),
  },
  {
    image: '/images/rebar-site.jpg',
    title: L('Execution & supervision', 'काम और देखरेख', 'काम आणि देखरेख'),
    text: L(
      'A site engineer stays on the job. You get weekly photos, material bills and progress updates on WhatsApp.',
      'साइट पर इंजीनियर रहता है। आपको हर हफ्ते फोटो, मटेरियल के बिल और प्रगति की जानकारी व्हाट्सएप पर मिलती है।',
      'साइटवर इंजिनिअर असतो. तुम्हाला दर आठवड्याला फोटो, मटेरियलची बिले आणि प्रगतीची माहिती व्हॉट्सअ‍ॅपवर मिळते.'
    ),
  },
  {
    image: '/images/worker-portrait.jpg',
    title: L('Quality checks', 'गुणवत्ता जांच', 'गुणवत्ता तपासणी'),
    text: L(
      'Cube tests for concrete, level checks for slabs and plaster, and a pressure test on plumbing before closing walls.',
      'कंक्रीट का क्यूब टेस्ट, स्लैब और प्लास्टर की लेवल जांच, और दीवार बंद करने से पहले प्लंबिंग का प्रेशर टेस्ट।',
      'काँक्रीटची क्यूब टेस्ट, स्लॅब आणि प्लास्टरची लेव्हल तपासणी, आणि भिंत बंद करण्यापूर्वी प्लंबिंगची प्रेशर टेस्ट.'
    ),
  },
  {
    image: '/images/keys-handover.jpg',
    title: L('Handover & warranty', 'सौंपना और वारंटी', 'सुपूर्दगी आणि वॉरंटी'),
    text: L(
      'Snag list cleared, keys handed over, and one year of free service on structure, plumbing and electrical work.',
      'सारी कमियां ठीक करके चाबी सौंपी जाती है, और ढांचे, प्लंबिंग तथा बिजली के काम पर एक साल मुफ्त सर्विस।',
      'सर्व त्रुटी दुरुस्त करून चावी सुपूर्द केली जाते, आणि स्ट्रक्चर, प्लंबिंग व विजेच्या कामावर एक वर्ष मोफत सेवा.'
    ),
  },
]

/* ------------------------------------------------------------------- reasons */
export const reasons = [
  {
    icon: 'shield',
    title: L('Fixed written rates', 'तय लिखित रेट', 'ठरलेले लेखी दर'),
    text: L(
      'Item-wise estimate signed before work starts. No surprise additions once the slab is up.',
      'काम शुरू होने से पहले आइटम के हिसाब से हस्ताक्षरित अनुमान। स्लैब पड़ने के बाद कोई नया खर्च नहीं।',
      'काम सुरू होण्यापूर्वी आयटमनुसार स्वाक्षरी केलेला अंदाज. स्लॅब टाकल्यानंतर कोणताही नवीन खर्च नाही.'
    ),
  },
  {
    icon: 'clock',
    title: L('Delivered on schedule', 'समय पर सौंपाई', 'वेळेवर सुपूर्दगी'),
    text: L(
      'Dated milestone plan with penalty terms in the contract. 9 of 10 sites handed over on time.',
      'अनुबंध में तारीखें और पेनल्टी की शर्त। दस में से नौ साइटें समय पर सौंपी जाती हैं।',
      'करारात तारखा आणि दंडाची अट. दहापैकी नऊ साइट वेळेवर सुपूर्द होतात.'
    ),
  },
  {
    icon: 'badge',
    title: L('ISI-grade material', 'ISI गुणवत्ता का मटेरियल', 'ISI दर्जाचे मटेरियल'),
    text: L(
      'Branded cement, steel and fittings only. Every bill is shared with you, not kept on site.',
      'सिर्फ ब्रांडेड सीमेंट, सरिया और फिटिंग। हर बिल आपको दिखाया जाता है, साइट पर नहीं रखा जाता।',
      'फक्त ब्रँडेड सिमेंट, सळ्या आणि फिटिंग. प्रत्येक बिल तुम्हाला दाखवले जाते, साइटवर ठेवले जात नाही.'
    ),
  },
  {
    icon: 'people',
    title: L('Own trained karigars', 'अपने प्रशिक्षित कारीगर', 'स्वतःचे प्रशिक्षित कारागीर'),
    text: L(
      '120+ masons, bar benders, plumbers and electricians on our own rolls — not floating labour.',
      '120+ राजमिस्त्री, सरिया वाले, प्लंबर और बिजली मिस्त्री हमारे अपने — बाहर की छुटपुट मजदूरी नहीं।',
      '120+ गवंडी, सळई कामगार, प्लंबर आणि इलेक्ट्रिशियन आमचे स्वतःचे — बाहेरची तुरळक मजुरी नाही.'
    ),
  },
  {
    icon: 'doc',
    title: L('Papers in order', 'सारे कागज दुरुस्त', 'सर्व कागदपत्रे व्यवस्थित'),
    text: L(
      'GST invoices, labour insurance and municipal drawing approvals handled by our office.',
      'GST बिल, मजदूरों का बीमा और नगर निगम की नक्शा मंजूरी — सब हमारा ऑफिस संभालता है।',
      'GST बिले, कामगारांचा विमा आणि महापालिकेची नकाशा मंजुरी — सर्व आमचे कार्यालय सांभाळते.'
    ),
  },
  {
    icon: 'tools',
    title: L('1 year free service', '1 साल मुफ्त सर्विस', '1 वर्ष मोफत सेवा'),
    text: L(
      'Any leakage, crack or fitting issue after handover gets fixed by us at no cost.',
      'सौंपने के बाद लीकेज, दरार या फिटिंग की कोई दिक्कत हो तो हम मुफ्त ठीक करते हैं।',
      'सुपूर्द केल्यानंतर गळती, भेगा किंवा फिटिंगची कोणतीही अडचण असल्यास आम्ही मोफत दुरुस्त करतो.'
    ),
  },
]

/* -------------------------------------------------------------- testimonials */
export const testimonials = [
  {
    name: L('Rajesh Patel', 'राजेश पटेल', 'राजेश पटेल'),
    role: L('Bungalow owner, Vesu', 'बंगले के मालिक, वेसू', 'बंगल्याचे मालक, वेसू'),
    initials: 'RP',
    project: 'patel-bungalow',
    text: L(
      'Ghar Kam built our 4 BHK in 14 months exactly as the schedule said. Every cement and steel bill was shown to us. The site engineer picked up the phone every single time.',
      'घर काम ने हमारा 4 BHK शेड्यूल के मुताबिक ठीक 14 महीने में बनाया। सीमेंट और सरिया का हर बिल हमें दिखाया। साइट इंजीनियर ने हर बार फोन उठाया।',
      'घर कामने आमचे 4 BHK वेळापत्रकाप्रमाणे नेमके 14 महिन्यांत बांधले. सिमेंट आणि सळ्यांचे प्रत्येक बिल आम्हाला दाखवले. साइट इंजिनिअरने प्रत्येक वेळी फोन उचलला.'
    ),
  },
  {
    name: L('Nilesh Shah', 'निलेश शाह', 'निलेश शाह'),
    role: L(
      'Developer, Shreeji Heights',
      'डेवलपर, श्रीजी हाइट्स',
      'डेव्हलपर, श्रीजी हाइट्स'
    ),
    initials: 'NS',
    project: 'shreeji-heights',
    text: L(
      'We gave them a G+7 tower and they managed the structure, masonry and finishing without us chasing anyone. Slab cycles were maintained through monsoon as well.',
      'हमने G+7 टावर दिया और उन्होंने ढांचा, चिनाई और फिनिशिंग ऐसे संभाली कि हमें किसी के पीछे नहीं पड़ना पड़ा। बारिश में भी स्लैब साइकिल बनी रही।',
      'आम्ही G+7 टॉवर दिला आणि त्यांनी स्ट्रक्चर, बांधकाम आणि फिनिशिंग अशी सांभाळली की आम्हाला कोणाच्या मागे लागावे लागले नाही. पावसाळ्यातही स्लॅब सायकल टिकून राहिली.'
    ),
  },
  {
    name: L('Hetal Desai', 'हेतल देसाई', 'हेतल देसाई'),
    role: L(
      'Renovation client, Athwa',
      'रिनोवेशन ग्राहक, अठवा',
      'नूतनीकरण ग्राहक, अठवा'
    ),
    initials: 'HD',
    project: 'mehta-house-renovation',
    text: L(
      'Our old house had cracks and terrace leakage for years. They strengthened the columns and did waterproofing — two monsoons later, still not a single drop inside.',
      'हमारे पुराने घर में सालों से दरारें और छत में लीकेज था। उन्होंने कॉलम मजबूत किए और वॉटरप्रूफिंग की — दो बरसात बाद भी अंदर एक बूंद नहीं आई।',
      'आमच्या जुन्या घरात वर्षानुवर्षे भेगा आणि गच्चीत गळती होती. त्यांनी कॉलम मजबूत केले आणि वॉटरप्रूफिंग केले — दोन पावसाळ्यांनंतरही आत एक थेंबही आला नाही.'
    ),
  },
  {
    name: L('Bhavesh Kachhadiya', 'भावेश कछड़िया', 'भावेश कछडिया'),
    role: L(
      'Director, Ambika Textiles',
      'डायरेक्टर, अंबिका टेक्सटाइल्स',
      'संचालक, अंबिका टेक्सटाइल्स'
    ),
    initials: 'BK',
    project: 'ambika-industrial-shed',
    text: L(
      'We needed a 24 metre clear span and they delivered it three weeks early. The loom lines went in without a single column in the way.',
      'हमें 24 मीटर का खुला स्पैन चाहिए था और उन्होंने तीन हफ्ते पहले दे दिया। लूम की लाइन के बीच एक भी कॉलम नहीं आया।',
      'आम्हाला 24 मीटरचा मोकळा स्पॅन हवा होता आणि त्यांनी तो तीन आठवडे आधी दिला. लूमच्या रांगेत एकही कॉलम आला नाही.'
    ),
  },
  {
    name: L('Jayesh Kubavat', 'जयेश कुबावत', 'जयेश कुबावत'),
    role: L(
      'Secretary, Gokul Residency',
      'सेक्रेटरी, गोकुल रेजीडेंसी',
      'सचिव, गोकुळ रेसिडेन्सी'
    ),
    initials: 'JK',
    project: 'gokul-complex-waterproofing',
    text: L(
      'Three occupied towers and they worked on rope access so nobody was blocked in. Two towers done, and the heavy rain last month did not bring a single complaint.',
      'तीनों टावरों में लोग रहते थे और उन्होंने रस्सी से काम किया ताकि किसी को दिक्कत न हो। दो टावर पूरे हुए, और पिछले महीने की तेज बारिश में एक भी शिकायत नहीं आई।',
      'तिन्ही टॉवरमध्ये लोक राहत होते आणि त्यांनी दोरीने काम केले जेणेकरून कोणाला त्रास होऊ नये. दोन टॉवर पूर्ण झाले, आणि गेल्या महिन्याच्या जोरदार पावसात एकही तक्रार आली नाही.'
    ),
  },
]

/* ----------------------------------------------------------------- contracts */
export const contractTypes = [
  {
    icon: 'people',
    title: L('Labour contract', 'सिर्फ मजदूरी का ठेका', 'फक्त मजुरीचा करार'),
    text: L(
      'You buy the material, we bring the manpower, machinery and supervision. Rate is per square foot or per item.',
      'मटेरियल आप लें, आदमी, मशीन और देखरेख हम लाएं। रेट वर्ग फुट या आइटम के हिसाब से।',
      'मटेरियल तुम्ही घ्या, माणसे, मशीन आणि देखरेख आम्ही आणतो. दर चौरस फूट किंवा आयटमनुसार.'
    ),
    points: [
      L('Per sq ft rate', 'वर्ग फुट के हिसाब से रेट', 'चौरस फूटनुसार दर'),
      L('You control material', 'मटेरियल आपके हाथ में', 'मटेरियल तुमच्या हातात'),
      L('Site engineer included', 'साइट इंजीनियर शामिल', 'साइट इंजिनिअर समाविष्ट'),
    ],
  },
  {
    icon: 'home',
    title: L(
      'Turnkey (material + labour)',
      'टर्नकी (मटेरियल + मजदूरी)',
      'टर्नकी (मटेरियल + मजुरी)'
    ),
    text: L(
      'One fixed rate covering everything — cement, steel, sand, fittings, labour and finishing. Most clients choose this.',
      'सब कुछ शामिल एक ही तय रेट — सीमेंट, सरिया, रेत, फिटिंग, मजदूरी और फिनिशिंग। ज्यादातर ग्राहक यही चुनते हैं।',
      'सर्व समाविष्ट असलेला एकच ठरलेला दर — सिमेंट, सळ्या, वाळू, फिटिंग, मजुरी आणि फिनिशिंग. बहुतेक ग्राहक हेच निवडतात.'
    ),
    points: [
      L('Single fixed rate', 'एक ही तय रेट', 'एकच ठरलेला दर'),
      L('All bills shared', 'सारे बिल दिखाए जाते हैं', 'सर्व बिले दाखवली जातात'),
      L('Fastest to finish', 'सबसे तेज', 'सर्वात जलद'),
    ],
  },
  {
    icon: 'doc',
    title: L('Item-rate contract', 'आइटम रेट ठेका', 'आयटम रेट करार'),
    text: L(
      'Suited to builders and large sites. Each item — excavation, RCC, brickwork, plaster — is billed at an agreed unit rate.',
      'बिल्डर और बड़ी साइटों के लिए ठीक। हर आइटम — खुदाई, आरसीसी, ईंट का काम, प्लास्टर — तय यूनिट रेट पर बिल होता है।',
      'बिल्डर आणि मोठ्या साइटसाठी योग्य. प्रत्येक आयटम — खोदकाम, आरसीसी, वीटकाम, प्लास्टर — ठरलेल्या युनिट दराने बिल होते.'
    ),
    points: [
      L('Measured billing', 'नाप के हिसाब से बिल', 'मापानुसार बिल'),
      L('Best for big projects', 'बड़े प्रोजेक्ट के लिए सबसे अच्छा', 'मोठ्या प्रकल्पांसाठी सर्वोत्तम'),
      L('Third-party check welcome', 'बाहरी जांच का स्वागत', 'बाहेरील तपासणीचे स्वागत'),
    ],
  },
]

/* ----------------------------------------------------------------------- faq */
export const faqs = [
  {
    q: L(
      'Do you take both labour-only and full material contracts?',
      'क्या आप सिर्फ मजदूरी और मटेरियल सहित — दोनों तरह के ठेके लेते हैं?',
      'तुम्ही फक्त मजुरी आणि मटेरियलसह — दोन्ही प्रकारचे करार घेता का?'
    ),
    a: L(
      'Yes. You can give us labour rate contract per square foot, or a turnkey contract where we bring material, machinery and manpower. Most clients pick turnkey because the rate stays fixed.',
      'हां। आप वर्ग फुट के हिसाब से सिर्फ मजदूरी का ठेका दे सकते हैं, या टर्नकी ठेका जिसमें मटेरियल, मशीन और आदमी हम लाते हैं। ज्यादातर ग्राहक टर्नकी चुनते हैं क्योंकि रेट फिक्स रहता है।',
      'होय. तुम्ही चौरस फूटनुसार फक्त मजुरीचा करार देऊ शकता, किंवा टर्नकी करार ज्यात मटेरियल, मशीन आणि माणसे आम्ही आणतो. बहुतेक ग्राहक टर्नकी निवडतात कारण दर निश्चित राहतो.'
    ),
  },
  {
    q: L('How is payment taken?', 'पेमेंट कैसे लिया जाता है?', 'पेमेंट कसे घेतले जाते?'),
    a: L(
      'Stage-wise against work completed — footing, plinth, each slab, brickwork, plaster, finishing and handover. Nothing is taken in advance beyond the booking amount.',
      'हुए काम के हिसाब से चरणवार — फूटिंग, प्लिंथ, हर स्लैब, ईंट का काम, प्लास्टर, फिनिशिंग और सौंपाई। बुकिंग रकम के अलावा कुछ भी एडवांस नहीं लिया जाता।',
      'झालेल्या कामानुसार टप्प्याटप्प्याने — फूटिंग, प्लिंथ, प्रत्येक स्लॅब, वीटकाम, प्लास्टर, फिनिशिंग आणि सुपूर्दगी. बुकिंग रकमेशिवाय काहीही आगाऊ घेतले जात नाही.'
    ),
  },
  {
    q: L(
      'Will you handle drawings and municipal approval?',
      'क्या नक्शे और नगर निगम की मंजूरी आप संभालेंगे?',
      'नकाशे आणि महापालिकेची मंजुरी तुम्ही सांभाळाल का?'
    ),
    a: L(
      'Our architect prepares the plan and structural drawing, and our office files the approval with the corporation. You only sign where required.',
      'हमारे आर्किटेक्ट नक्शा और स्ट्रक्चरल ड्रॉइंग बनाते हैं, और हमारा ऑफिस नगर निगम में मंजूरी के लिए फाइल करता है। आपको सिर्फ जहां जरूरी हो वहां हस्ताक्षर करने हैं।',
      'आमचे आर्किटेक्ट नकाशा आणि स्ट्रक्चरल ड्रॉइंग बनवतात, आणि आमचे कार्यालय महापालिकेत मंजुरीसाठी फाइल करते. तुम्हाला फक्त जिथे आवश्यक असेल तिथे स्वाक्षरी करायची आहे.'
    ),
  },
  {
    q: L(
      'What areas do you work in?',
      'आप किन इलाकों में काम करते हैं?',
      'तुम्ही कोणत्या भागात काम करता?'
    ),
    a: L(
      'Surat and surrounding — Kamrej, Bardoli, Navsari, Bharuch, Ankleshwar, Vapi, Valsad, Rajkot and Vadodara. For larger buildings we take sites anywhere in Gujarat.',
      'सूरत और आसपास — कामरेज, बारडोली, नवसारी, भरूच, अंकलेश्वर, वापी, वलसाड, राजकोट और वडोदरा। बड़ी इमारतों के लिए हम पूरे गुजरात में काम लेते हैं।',
      'सुरत आणि आजूबाजूला — कामरेज, बारडोली, नवसारी, भरूच, अंकलेश्वर, वापी, वलसाड, राजकोट आणि वडोदरा. मोठ्या इमारतींसाठी आम्ही संपूर्ण गुजरातमध्ये काम घेतो.'
    ),
  },
  {
    q: L(
      'How long does a normal house take?',
      'सामान्य घर बनने में कितना समय लगता है?',
      'सामान्य घर बांधण्यास किती वेळ लागतो?'
    ),
    a: L(
      'A 1,500–2,000 sq ft ground+1 house takes about 9 to 12 months from footing to handover, depending on finishing level and material availability.',
      '1,500–2,000 वर्ग फुट के ग्राउंड+1 घर में फूटिंग से सौंपाई तक करीब 9 से 12 महीने लगते हैं — फिनिशिंग और मटेरियल की उपलब्धता के हिसाब से।',
      '1,500–2,000 चौ. फूट ग्राउंड+1 घरात फूटिंगपासून सुपूर्दगीपर्यंत सुमारे 9 ते 12 महिने लागतात — फिनिशिंग आणि मटेरियलच्या उपलब्धतेनुसार.'
    ),
  },
]

/* ---------------------------------------------------------------------- team */
export const team = [
  {
    initials: 'MP',
    name: L('Mahesh Patel', 'महेश पटेल', 'महेश पटेल'),
    role: L('Founder & Contractor', 'संस्थापक और ठेकेदार', 'संस्थापक आणि कंत्राटदार'),
    exp: L('28 years on site', '28 साल का साइट अनुभव', '28 वर्षांचा साइट अनुभव'),
  },
  {
    initials: 'AS',
    name: L('Ankit Shah', 'अंकित शाह', 'अंकित शाह'),
    role: L('Structural Engineer', 'स्ट्रक्चरल इंजीनियर', 'स्ट्रक्चरल इंजिनिअर'),
    exp: L('RCC & design', 'आरसीसी और डिजाइन', 'आरसीसी आणि डिझाइन'),
  },
  {
    initials: 'JV',
    name: L('Jignesh Vasava', 'जिग्नेश वसावा', 'जिग्नेश वसावा'),
    role: L('Site Supervisor', 'साइट सुपरवाइजर', 'साइट सुपरवायझर'),
    exp: L('Execution & QC', 'काम और गुणवत्ता', 'काम आणि गुणवत्ता'),
  },
  {
    initials: 'PD',
    name: L('Priya Doshi', 'प्रिया दोशी', 'प्रिया दोशी'),
    role: L('Interior Designer', 'इंटीरियर डिजाइनर', 'इंटिरियर डिझायनर'),
    exp: L('Finishing & interiors', 'फिनिशिंग और इंटीरियर', 'फिनिशिंग आणि इंटिरियर'),
  },
]

export const milestones = [
  {
    year: '2009',
    text: L(
      'Started as a labour contractor with 8 masons in Katargam.',
      'कतारगाम में 8 राजमिस्त्री के साथ मजदूरी ठेकेदार के तौर पर शुरुआत।',
      'कतारगाममध्ये 8 गवंड्यांसह मजुरी कंत्राटदार म्हणून सुरुवात.'
    ),
  },
  {
    year: '2014',
    text: L(
      'First multi-storey building contract — G+4 apartment at Adajan.',
      'पहला बड़ी इमारत का ठेका — अडाजण में G+4 अपार्टमेंट।',
      'पहिला मोठ्या इमारतीचा करार — अडाजणमध्ये G+4 अपार्टमेंट.'
    ),
  },
  {
    year: '2018',
    text: L(
      'In-house plumbing, electrical and interior teams added.',
      'प्लंबिंग, बिजली और इंटीरियर की अपनी टीम जोड़ी गई।',
      'प्लंबिंग, वीज आणि इंटिरियरची स्वतःची टीम जोडली.'
    ),
  },
  {
    year: '2022',
    text: L(
      'Crossed 300 completed sites; opened the Ring Road office.',
      '300 साइटें पूरी हुईं; रिंग रोड पर ऑफिस खुला।',
      '300 साइट पूर्ण झाल्या; रिंग रोडवर कार्यालय उघडले.'
    ),
  },
  {
    year: '2026',
    text: L(
      '480+ projects, 120+ karigars, work across 9 cities in Gujarat.',
      '480+ प्रोजेक्ट, 120+ कारीगर, गुजरात के 9 शहरों में काम।',
      '480+ प्रकल्प, 120+ कारागीर, गुजरातच्या 9 शहरांमध्ये काम.'
    ),
  },
]

export const aboutStory = [
  L(
    'Ghar Kam started in 2009 with eight masons and one cement mixer. What kept the work coming was simple: finish what was promised, on the date it was promised, at the rate that was written down.',
    'घर काम की शुरुआत 2009 में आठ राजमिस्त्री और एक मिक्सर मशीन से हुई। काम मिलता रहा इसकी वजह सीधी थी — जो वादा किया वो, जिस तारीख को किया उस तारीख को, और जो रेट लिखा उसी रेट पर पूरा करना।',
    'घर कामची सुरुवात 2009 मध्ये आठ गवंडी आणि एका मिक्सर मशीनने झाली. काम मिळत राहिले याचे कारण सोपे होते — जे वचन दिले ते, ज्या तारखेला दिले त्या तारखेला, आणि जो दर लिहिला त्याच दराने पूर्ण करणे.'
  ),
  L(
    'Today the same idea runs across 120+ karigars — masons, bar benders, plumbers, electricians, tilers, painters, carpenters and fabricators — all on our own rolls. That means when the slab is cured, the brickwork starts the next morning.',
    'आज वही बात 120+ कारीगरों तक पहुंची है — राजमिस्त्री, सरिया वाले, प्लंबर, बिजली मिस्त्री, टाइल्स वाले, रंग वाले, बढ़ई और फैब्रिकेटर — सब हमारे अपने। मतलब स्लैब की क्योरिंग पूरी होते ही अगली सुबह ईंट का काम शुरू।',
    'आज तीच गोष्ट 120+ कारागिरांपर्यंत पोहोचली आहे — गवंडी, सळई कामगार, प्लंबर, इलेक्ट्रिशियन, टाइल्स कारागीर, रंगारी, सुतार आणि फॅब्रिकेटर — सर्व आमचे स्वतःचे. म्हणजे स्लॅबचे क्युरिंग पूर्ण होताच दुसऱ्या सकाळी वीटकाम सुरू.'
  ),
  L(
    'We work on houses of 800 sq ft and towers of 40 flats with the same paperwork: a signed estimate, a dated milestone plan, shared material bills, and one year of free service after handover.',
    '800 वर्ग फुट का घर हो या 40 फ्लैट का टावर — कागज एक ही तरह के: हस्ताक्षरित अनुमान, तारीखों वाला शेड्यूल, दिखाए गए मटेरियल के बिल, और सौंपने के बाद एक साल मुफ्त सर्विस।',
    '800 चौ. फुटाचे घर असो की 40 फ्लॅटचा टॉवर — कागदपत्रे एकाच प्रकारची: स्वाक्षरी केलेला अंदाज, तारखांसह वेळापत्रक, दाखवलेली मटेरियलची बिले, आणि सुपूर्द केल्यानंतर एक वर्ष मोफत सेवा.'
  ),
]

export const aboutFacts = [
  L(
    'Registered contractor since 2009',
    '2009 से पंजीकृत ठेकेदार',
    '2009 पासून नोंदणीकृत कंत्राटदार'
  ),
  L('GST 24ABCDE1234F1Z5', 'GST 24ABCDE1234F1Z5', 'GST 24ABCDE1234F1Z5'),
  L(
    'Labour insurance for every worker on site',
    'साइट के हर कारीगर का बीमा',
    'साइटवरील प्रत्येक कारागिराचा विमा'
  ),
  L(
    'Architect and structural engineer in-house',
    'अपने आर्किटेक्ट और स्ट्रक्चरल इंजीनियर',
    'स्वतःचे आर्किटेक्ट आणि स्ट्रक्चरल इंजिनिअर'
  ),
  L(
    'Municipal drawing approval handled by our office',
    'नक्शा मंजूरी हमारा ऑफिस संभालता है',
    'नकाशा मंजुरी आमचे कार्यालय सांभाळते'
  ),
  L(
    'Serving Surat and 8 more cities in Gujarat',
    'सूरत और गुजरात के 8 और शहरों में सेवा',
    'सुरत आणि गुजरातच्या आणखी 8 शहरांमध्ये सेवा'
  ),
]

export const budgets = [
  L('Under ₹10 lakh', '₹10 लाख से कम', '₹10 लाखांपेक्षा कमी'),
  L('₹10 – 25 lakh', '₹10 – 25 लाख', '₹10 – 25 लाख'),
  L('₹25 – 50 lakh', '₹25 – 50 लाख', '₹25 – 50 लाख'),
  L('₹50 lakh – 1 crore', '₹50 लाख – 1 करोड़', '₹50 लाख – 1 कोटी'),
  L('Above ₹1 crore', '₹1 करोड़ से ज्यादा', '₹1 कोटीपेक्षा जास्त'),
]
