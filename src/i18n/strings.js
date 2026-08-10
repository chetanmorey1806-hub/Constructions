/**
 * UI chrome strings. Page *content* (services, projects, testimonials…) is
 * multilingual inside src/data/site.js instead — this file only holds labels.
 *
 * Usage:  const { t } = useLang();  t('nav.home')
 * Placeholders:  t('home.work.text', { n: 75 })
 */
export const languages = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिन्दी', short: 'हिं' },
  { code: 'mr', label: 'मराठी', short: 'मरा' },
]

export const strings = {
  /* ------------------------------------------------------------- nav */
  'nav.home': { en: 'Home', hi: 'होम', mr: 'होम' },
  'nav.services': { en: 'Services', hi: 'सेवाएं', mr: 'सेवा' },
  'nav.projects': { en: 'Projects', hi: 'प्रोजेक्ट', mr: 'प्रकल्प' },
  'nav.about': { en: 'About', hi: 'हमारे बारे में', mr: 'आमच्याबद्दल' },
  'nav.contact': { en: 'Contact', hi: 'संपर्क', mr: 'संपर्क' },
  'nav.call': { en: 'Call now', hi: 'अभी कॉल करें', mr: 'आता कॉल करा' },
  'nav.openMenu': { en: 'Open menu', hi: 'मेनू खोलें', mr: 'मेनू उघडा' },
  'nav.closeMenu': { en: 'Close menu', hi: 'मेनू बंद करें', mr: 'मेनू बंद करा' },
  'nav.since': { en: 'Since {y}', hi: '{y} से', mr: '{y} पासून' },
  'lang.label': { en: 'Language', hi: 'भाषा', mr: 'भाषा' },
  'lang.switch': { en: 'Switch language', hi: 'भाषा बदलें', mr: 'भाषा बदला' },

  /* ------------------------------------------------------------ hero */
  'hero.eyebrow': {
    en: 'Contractors since {y}',
    hi: '{y} से ठेकेदार',
    mr: '{y} पासून कंत्राटदार',
  },
  'hero.scope': { en: 'Scope of work', hi: 'काम का विवरण', mr: 'कामाचा तपशील' },
  'hero.cta.estimate': {
    en: 'Get free estimate',
    hi: 'मुफ्त अनुमान लें',
    mr: 'मोफत अंदाज मिळवा',
  },
  'hero.cta.work': { en: 'See all work', hi: 'सभी काम देखें', mr: 'सर्व कामे पाहा' },

  /* --------------------------------------------------------- slider */
  'slider.prev': { en: 'Previous slide', hi: 'पिछली स्लाइड', mr: 'मागील स्लाइड' },
  'slider.next': { en: 'Next slide', hi: 'अगली स्लाइड', mr: 'पुढील स्लाइड' },
  'slider.goto': { en: 'Go to slide {n}', hi: 'स्लाइड {n} पर जाएं', mr: 'स्लाइड {n} वर जा' },
  'slider.pause': { en: 'Pause', hi: 'रोकें', mr: 'थांबवा' },
  'slider.play': { en: 'Play', hi: 'चलाएं', mr: 'चालू करा' },

  /* --------------------------------------------------------- common */
  'common.more': { en: '+{n} more', hi: '+{n} और', mr: '+{n} अधिक' },
  'common.askRate': {
    en: 'Ask rate for this work',
    hi: 'इस काम का रेट पूछें',
    mr: 'या कामाचा दर विचारा',
  },
  'common.viewDetails': {
    en: 'View project details',
    hi: 'प्रोजेक्ट का विवरण देखें',
    mr: 'प्रकल्पाचा तपशील पाहा',
  },
  'common.viewAllServices': {
    en: 'View all {n} service groups',
    hi: 'सभी {n} सेवाएं देखें',
    mr: 'सर्व {n} सेवा पाहा',
  },
  'common.seeAllProjects': {
    en: 'See all projects',
    hi: 'सभी प्रोजेक्ट देखें',
    mr: 'सर्व प्रकल्प पाहा',
  },

  /* ----------------------------------------------------------- home */
  'home.services.eyebrow': {
    en: 'What we build',
    hi: 'हम क्या बनाते हैं',
    mr: 'आम्ही काय बांधतो',
  },
  'home.services.title': {
    en: 'Every kind of construction work',
    hi: 'हर तरह का निर्माण कार्य',
    mr: 'प्रत्येक प्रकारचे बांधकाम',
  },
  'home.services.text': {
    en: 'Twelve trade groups covered in-house, so you never have to line up four different contractors for one site.',
    hi: 'बारह तरह के काम हमारी अपनी टीम करती है — एक साइट के लिए चार अलग ठेकेदार ढूंढ़ने की जरूरत नहीं।',
    mr: 'बारा प्रकारची कामे आमची स्वतःची टीम करते — एका साइटसाठी चार वेगवेगळे कंत्राटदार शोधण्याची गरज नाही.',
  },
  'home.work.eyebrow': { en: 'Full work list', hi: 'पूरी काम सूची', mr: 'संपूर्ण कामांची यादी' },
  'home.work.title': {
    en: 'Name the job — we do it',
    hi: 'काम बताइए — हम कर देंगे',
    mr: 'काम सांगा — आम्ही करून देऊ',
  },
  'home.work.text': {
    en: '{n} individual work types handled by our own karigars, under one contract and one bill.',
    hi: '{n} तरह के काम हमारे अपने कारीगर करते हैं — एक ही ठेके और एक ही बिल में।',
    mr: '{n} प्रकारची कामे आमचे स्वतःचे कारागीर करतात — एकाच करारात आणि एकाच बिलात.',
  },
  'home.done.eyebrow': { en: 'Work delivered', hi: 'पूरा किया गया काम', mr: 'पूर्ण झालेले काम' },
  'home.done.title': {
    en: 'What we have actually finished',
    hi: 'हमने असल में क्या पूरा किया है',
    mr: 'आम्ही प्रत्यक्षात काय पूर्ण केले आहे',
  },
  'home.done.text': {
    en: 'Numbers from the sites we have handed over — measured, billed and signed off by the owners.',
    hi: 'सौंपी गई साइटों के आंकड़े — नापे गए, बिल किए गए और मालिकों से मंजूर।',
    mr: 'सुपूर्द केलेल्या साइटचे आकडे — मोजलेले, बिल केलेले आणि मालकांनी मंजूर केलेले.',
  },
  'home.why.eyebrow': { en: 'Why Ghar Kam', hi: 'घर काम ही क्यों', mr: 'घर काम का' },
  'home.why.title': {
    en: 'Built the way you would build it yourself',
    hi: 'जैसे आप खुद बनाते, वैसा बना',
    mr: 'तुम्ही स्वतः बांधाल तसे बांधलेले',
  },
  'home.why.text': {
    en: 'Fifteen years of sites has taught us that clients want three things — a fixed rate, a fixed date, and someone who answers the phone.',
    hi: 'पंद्रह साल के अनुभव से सीखा है कि ग्राहक को तीन चीजें चाहिए — तय रेट, तय तारीख, और फोन उठाने वाला आदमी।',
    mr: 'पंधरा वर्षांच्या अनुभवातून शिकलो की ग्राहकाला तीन गोष्टी हव्या असतात — ठरलेला दर, ठरलेली तारीख, आणि फोन उचलणारा माणूस.',
  },
  'home.process.eyebrow': { en: 'How it runs', hi: 'काम कैसे चलता है', mr: 'काम कसे चालते' },
  'home.process.title': {
    en: 'From first call to key handover',
    hi: 'पहले फोन से चाबी सौंपने तक',
    mr: 'पहिल्या फोनपासून चावी सुपूर्द करेपर्यंत',
  },
  'home.process.text': {
    en: 'Six stages, each with a date against it in your contract.',
    hi: 'छह चरण, हर एक की तारीख आपके अनुबंध में लिखी होती है।',
    mr: 'सहा टप्पे, प्रत्येकाची तारीख तुमच्या करारात लिहिलेली.',
  },
  'home.projects.eyebrow': { en: 'Recent sites', hi: 'हाल की साइटें', mr: 'अलीकडील साइट' },
  'home.projects.title': {
    en: 'Work we have handed over',
    hi: 'सौंपा जा चुका काम',
    mr: 'सुपूर्द केलेले काम',
  },
  'home.projects.text': {
    en: 'A few of the 480+ sites completed across Surat and south Gujarat.',
    hi: 'सूरत और दक्षिण गुजरात में पूरी की गई 480+ साइटों में से कुछ।',
    mr: 'सुरत आणि दक्षिण गुजरातमध्ये पूर्ण केलेल्या 480+ साइटपैकी काही.',
  },
  'home.testi.eyebrow': { en: 'Client feedback', hi: 'ग्राहक की राय', mr: 'ग्राहकांचा अभिप्राय' },
  'home.testi.title': {
    en: 'What owners say after handover',
    hi: 'चाबी मिलने के बाद मालिक क्या कहते हैं',
    mr: 'चावी मिळाल्यावर मालक काय म्हणतात',
  },

  /* ------------------------------------------------------------ cta */
  'cta.title': {
    en: 'Have a plot, a plan, or just an idea?',
    hi: 'जमीन है, नक्शा है, या सिर्फ एक विचार?',
    mr: 'जमीन आहे, नकाशा आहे, की फक्त एक कल्पना?',
  },
  'cta.text': {
    en: 'Free site visit and a written estimate within 48 hours',
    hi: 'मुफ्त साइट विजिट और 48 घंटे में लिखित अनुमान',
    mr: 'मोफत साइट भेट आणि 48 तासांत लेखी अंदाज',
  },

  /* ------------------------------------------------------- services */
  'services.title': { en: 'Our Services', hi: 'हमारी सेवाएं', mr: 'आमच्या सेवा' },
  'services.banner': {
    en: '{g} trade groups covering {n} types of construction work — all handled in-house, from excavation to the final coat of paint.',
    hi: '{g} विभाग और {n} तरह का निर्माण कार्य — खुदाई से लेकर आखिरी रंग तक सब हमारी टीम करती है।',
    mr: '{g} विभाग आणि {n} प्रकारची बांधकामे — खोदकामापासून शेवटच्या रंगापर्यंत सर्व आमची टीम करते.',
  },
  'services.contract.eyebrow': { en: 'Contract types', hi: 'ठेके के प्रकार', mr: 'कराराचे प्रकार' },
  'services.contract.title': {
    en: 'Three ways to give us the work',
    hi: 'काम देने के तीन तरीके',
    mr: 'काम देण्याचे तीन मार्ग',
  },
  'services.contract.text': {
    en: 'Pick whichever suits your budget and how involved you want to be on site.',
    hi: 'अपने बजट और साइट पर कितना ध्यान देना चाहते हैं, उसके हिसाब से चुनें।',
    mr: 'तुमच्या बजेटनुसार आणि साइटवर किती लक्ष द्यायचे आहे त्यानुसार निवडा.',
  },
  'services.faq.eyebrow': { en: 'Common questions', hi: 'आम सवाल', mr: 'सामान्य प्रश्न' },
  'services.faq.title': {
    en: 'Before you hand over the site',
    hi: 'साइट सौंपने से पहले',
    mr: 'साइट सुपूर्द करण्यापूर्वी',
  },

  /* ------------------------------------------------------- projects */
  'projects.title': { en: 'Our Projects', hi: 'हमारे प्रोजेक्ट', mr: 'आमचे प्रकल्प' },
  'projects.banner': {
    en: 'Houses, towers, shops, sheds and renovations delivered across Surat and south Gujarat. Every site below was executed by our own team.',
    hi: 'सूरत और दक्षिण गुजरात में पूरे किए गए घर, टावर, दुकान, शेड और रिनोवेशन। नीचे की हर साइट हमारी अपनी टीम ने की है।',
    mr: 'सुरत आणि दक्षिण गुजरातमध्ये पूर्ण केलेली घरे, टॉवर, दुकाने, शेड आणि नूतनीकरण. खालील प्रत्येक साइट आमच्या स्वतःच्या टीमने केली आहे.',
  },
  'projects.filter.all': { en: 'All', hi: 'सभी', mr: 'सर्व' },
  'projects.empty': {
    en: 'No projects in this category yet.',
    hi: 'इस श्रेणी में अभी कोई प्रोजेक्ट नहीं है।',
    mr: 'या प्रकारात अजून कोणताही प्रकल्प नाही.',
  },
  'projects.showing': {
    en: 'Showing {n} of {total} projects',
    hi: '{total} में से {n} प्रोजेक्ट दिखाए',
    mr: '{total} पैकी {n} प्रकल्प दाखवले',
  },

  /* -------------------------------------------------- project detail */
  'detail.crumb': { en: 'Projects', hi: 'प्रोजेक्ट', mr: 'प्रकल्प' },
  'detail.back': { en: 'All projects', hi: 'सभी प्रोजेक्ट', mr: 'सर्व प्रकल्प' },
  'detail.facts': { en: 'Project facts', hi: 'प्रोजेक्ट का विवरण', mr: 'प्रकल्पाचा तपशील' },
  'detail.client': { en: 'Client', hi: 'ग्राहक', mr: 'ग्राहक' },
  'detail.location': { en: 'Location', hi: 'जगह', mr: 'ठिकाण' },
  'detail.area': { en: 'Built-up area', hi: 'निर्मित क्षेत्रफल', mr: 'बांधकाम क्षेत्रफळ' },
  'detail.duration': { en: 'Duration', hi: 'अवधि', mr: 'कालावधी' },
  'detail.value': { en: 'Project value', hi: 'प्रोजेक्ट की कीमत', mr: 'प्रकल्पाची किंमत' },
  'detail.handover': { en: 'Handed over', hi: 'सौंपा गया', mr: 'सुपूर्द केले' },
  'detail.team': { en: 'Team on site', hi: 'साइट पर टीम', mr: 'साइटवरील टीम' },
  'detail.contract': { en: 'Contract type', hi: 'ठेके का प्रकार', mr: 'कराराचा प्रकार' },
  'detail.scope': {
    en: 'Work completed on this site',
    hi: 'इस साइट पर पूरा हुआ काम',
    mr: 'या साइटवर पूर्ण झालेले काम',
  },
  'detail.scope.text': {
    en: 'Every item below was executed, measured and billed under the same contract.',
    hi: 'नीचे की हर चीज एक ही अनुबंध के तहत की गई, नापी गई और बिल की गई है।',
    mr: 'खालील प्रत्येक बाब एकाच करारांतर्गत केली, मोजली आणि बिल केली आहे.',
  },
  'detail.progress': { en: 'Stage-wise progress', hi: 'चरणवार प्रगति', mr: 'टप्प्यानुसार प्रगती' },
  'detail.gallery': { en: 'Project gallery', hi: 'प्रोजेक्ट गैलरी', mr: 'प्रकल्प गॅलरी' },
  'detail.challenge': { en: 'The challenge', hi: 'चुनौती', mr: 'आव्हान' },
  'detail.outcome': { en: 'The outcome', hi: 'परिणाम', mr: 'निकाल' },
  'detail.related': { en: 'Other projects', hi: 'दूसरे प्रोजेक्ट', mr: 'इतर प्रकल्प' },
  'detail.notFound': { en: 'Project not found', hi: 'प्रोजेक्ट नहीं मिला', mr: 'प्रकल्प सापडला नाही' },
  'detail.enquire': {
    en: 'Want something like this?',
    hi: 'ऐसा ही कुछ चाहिए?',
    mr: 'असेच काहीतरी हवे आहे?',
  },

  'status.Completed': { en: 'Completed', hi: 'पूर्ण', mr: 'पूर्ण' },
  'status.Ongoing': { en: 'Ongoing', hi: 'चालू', mr: 'सुरू' },

  /* ---------------------------------------------------------- about */
  'about.title': { en: 'About Ghar Kam', hi: 'घर काम के बारे में', mr: 'घर काम विषयी' },
  'about.banner': {
    en: 'A Surat-based construction contractor working since {y}. We take the whole job — structure, finishing and everything in between — so you deal with one team instead of ten.',
    hi: '{y} से काम कर रहा सूरत का निर्माण ठेकेदार। ढांचे से फिनिशिंग तक का पूरा काम हम लेते हैं — आपको दस टीमों से नहीं, एक ही टीम से बात करनी है।',
    mr: '{y} पासून कार्यरत सुरतचा बांधकाम कंत्राटदार. स्ट्रक्चरपासून फिनिशिंगपर्यंतचे संपूर्ण काम आम्ही घेतो — तुम्हाला दहा टीमशी नाही, एकाच टीमशी बोलायचे आहे.',
  },
  'about.who.eyebrow': { en: 'Who we are', hi: 'हम कौन हैं', mr: 'आम्ही कोण आहोत' },
  'about.who.title': {
    en: 'One contractor for the whole site',
    hi: 'पूरी साइट के लिए एक ही ठेकेदार',
    mr: 'संपूर्ण साइटसाठी एकच कंत्राटदार',
  },
  'about.glance': { en: 'At a glance', hi: 'एक नजर में', mr: 'एका दृष्टिक्षेपात' },
  'about.journey.eyebrow': { en: 'Our journey', hi: 'हमारा सफर', mr: 'आमचा प्रवास' },
  'about.journey.title': {
    en: 'Fifteen years, one site at a time',
    hi: 'पंद्रह साल, एक-एक साइट',
    mr: 'पंधरा वर्षे, एक-एक साइट',
  },
  'about.team.eyebrow': { en: 'The team', hi: 'हमारी टीम', mr: 'आमची टीम' },
  'about.team.title': {
    en: 'People who will be on your site',
    hi: 'जो लोग आपकी साइट पर होंगे',
    mr: 'जे लोक तुमच्या साइटवर असतील',
  },
  'about.process.eyebrow': { en: 'How we work', hi: 'हम कैसे काम करते हैं', mr: 'आम्ही कसे काम करतो' },
  'about.process.title': {
    en: 'The same six steps on every site',
    hi: 'हर साइट पर वही छह कदम',
    mr: 'प्रत्येक साइटवर तेच सहा टप्पे',
  },
  'about.testi.eyebrow': { en: 'Feedback', hi: 'प्रतिक्रिया', mr: 'अभिप्राय' },
  'about.testi.title': {
    en: "In our clients' words",
    hi: 'हमारे ग्राहकों के शब्दों में',
    mr: 'आमच्या ग्राहकांच्या शब्दांत',
  },

  /* -------------------------------------------------------- contact */
  'contact.title': { en: 'Contact Us', hi: 'संपर्क करें', mr: 'संपर्क साधा' },
  'contact.banner': {
    en: 'Tell us what you want built. We visit the site, take measurements and send a written estimate within 48 hours — free of cost.',
    hi: 'बताइए आपको क्या बनवाना है। हम साइट पर आएंगे, नाप लेंगे और 48 घंटे में लिखित अनुमान भेजेंगे — बिल्कुल मुफ्त।',
    mr: 'तुम्हाला काय बांधायचे आहे ते सांगा. आम्ही साइटवर येऊ, माप घेऊ आणि 48 तासांत लेखी अंदाज पाठवू — पूर्णपणे मोफत.',
  },
  'contact.form.eyebrow': { en: 'Free estimate', hi: 'मुफ्त अनुमान', mr: 'मोफत अंदाज' },
  'contact.form.title': {
    en: 'Send your enquiry',
    hi: 'अपनी जानकारी भेजें',
    mr: 'तुमची माहिती पाठवा',
  },
  'contact.f.name': { en: 'Your name', hi: 'आपका नाम', mr: 'तुमचे नाव' },
  'contact.f.phone': { en: 'Mobile number', hi: 'मोबाइल नंबर', mr: 'मोबाईल नंबर' },
  'contact.f.email': { en: 'Email (optional)', hi: 'ईमेल (वैकल्पिक)', mr: 'ईमेल (ऐच्छिक)' },
  'contact.f.work': { en: 'Type of work', hi: 'काम का प्रकार', mr: 'कामाचा प्रकार' },
  'contact.f.workSelect': { en: 'Select work', hi: 'काम चुनें', mr: 'काम निवडा' },
  'contact.f.workOther': { en: 'Something else', hi: 'कुछ और', mr: 'इतर काही' },
  'contact.f.location': { en: 'Site location', hi: 'साइट की जगह', mr: 'साइटचे ठिकाण' },
  'contact.f.area': {
    en: 'Built-up area (sq ft)',
    hi: 'निर्मित क्षेत्रफल (वर्ग फुट)',
    mr: 'बांधकाम क्षेत्रफळ (चौ. फूट)',
  },
  'contact.f.budget': { en: 'Approximate budget', hi: 'अनुमानित बजट', mr: 'अंदाजे बजेट' },
  'contact.f.budgetNone': { en: 'Not decided yet', hi: 'अभी तय नहीं', mr: 'अजून ठरलेले नाही' },
  'contact.f.message': {
    en: 'What do you want built?',
    hi: 'आपको क्या बनवाना है?',
    mr: 'तुम्हाला काय बांधायचे आहे?',
  },
  'contact.f.submit': { en: 'Send enquiry', hi: 'जानकारी भेजें', mr: 'माहिती पाठवा' },
  'contact.f.privacy': {
    en: 'We use your details only to call you back about this work. No spam, no sharing.',
    hi: 'आपकी जानकारी सिर्फ इस काम के बारे में आपको फोन करने के लिए इस्तेमाल होगी। कोई स्पैम नहीं, किसी को नहीं दी जाएगी।',
    mr: 'तुमची माहिती फक्त या कामाबद्दल तुम्हाला फोन करण्यासाठी वापरली जाईल. स्पॅम नाही, कोणालाही दिली जाणार नाही.',
  },
  'contact.f.sent': {
    en: 'Thank you — your enquiry has been received. We will call you on the number you gave, usually within one working day.',
    hi: 'धन्यवाद — आपकी जानकारी मिल गई है। आपने दिए नंबर पर हम आमतौर पर एक कार्यदिवस में फोन करेंगे।',
    mr: 'धन्यवाद — तुमची माहिती मिळाली आहे. तुम्ही दिलेल्या नंबरवर आम्ही सहसा एका कामकाजाच्या दिवसात फोन करू.',
  },
  'contact.e.name': {
    en: 'Please enter your name',
    hi: 'कृपया अपना नाम लिखें',
    mr: 'कृपया तुमचे नाव लिहा',
  },
  'contact.e.phone': {
    en: 'Enter a valid phone number (10 digits)',
    hi: 'सही मोबाइल नंबर लिखें (10 अंक)',
    mr: 'योग्य मोबाईल नंबर लिहा (10 अंक)',
  },
  'contact.e.email': {
    en: 'Enter a valid email or leave it blank',
    hi: 'सही ईमेल लिखें या खाली छोड़ें',
    mr: 'योग्य ईमेल लिहा किंवा रिकामे ठेवा',
  },
  'contact.e.work': {
    en: 'Select the type of work',
    hi: 'काम का प्रकार चुनें',
    mr: 'कामाचा प्रकार निवडा',
  },
  'contact.e.location': { en: 'Where is the site?', hi: 'साइट कहां है?', mr: 'साइट कुठे आहे?' },
  'contact.e.message': {
    en: 'Tell us a little more (10+ characters)',
    hi: 'थोड़ा और बताएं (10+ अक्षर)',
    mr: 'थोडे अधिक सांगा (10+ अक्षरे)',
  },
  'contact.info.eyebrow': { en: 'Reach us directly', hi: 'सीधा संपर्क', mr: 'थेट संपर्क' },
  'contact.info.title': {
    en: 'Office & site enquiries',
    hi: 'ऑफिस और साइट पूछताछ',
    mr: 'कार्यालय आणि साइट चौकशी',
  },
  'contact.info.main': { en: 'Main line', hi: 'मुख्य नंबर', mr: 'मुख्य नंबर' },
  'contact.info.site': { en: 'site', hi: 'साइट', mr: 'साइट' },
  'contact.info.mailNote': {
    en: 'Drawings and estimates by email',
    hi: 'नक्शे और अनुमान ईमेल से',
    mr: 'नकाशे आणि अंदाज ईमेलने',
  },
  'contact.info.office': { en: 'Office', hi: 'ऑफिस', mr: 'कार्यालय' },
  'contact.info.hours': { en: 'Working hours', hi: 'काम के घंटे', mr: 'कामाचे तास' },
  'contact.info.sunday': {
    en: 'Sunday by appointment',
    hi: 'रविवार अपॉइंटमेंट से',
    mr: 'रविवारी अपॉइंटमेंटने',
  },
  'contact.areas.title': { en: 'Areas we cover', hi: 'हम जहां काम करते हैं', mr: 'आम्ही जिथे काम करतो' },
  'contact.areas.text': {
    en: 'Surat, Kamrej, Bardoli, Navsari, Bharuch, Ankleshwar, Vapi, Valsad, Rajkot and Vadodara. For buildings above G+4 we take sites anywhere in Gujarat.',
    hi: 'सूरत, कामरेज, बारडोली, नवसारी, भरूच, अंकलेश्वर, वापी, वलसाड, राजकोट और वडोदरा। G+4 से ऊंची इमारतों के लिए हम पूरे गुजरात में काम लेते हैं।',
    mr: 'सुरत, कामरेज, बारडोली, नवसारी, भरूच, अंकलेश्वर, वापी, वलसाड, राजकोट आणि वडोदरा. G+4 पेक्षा उंच इमारतींसाठी आम्ही संपूर्ण गुजरातमध्ये काम घेतो.',
  },

  /* ---------------------------------------------- contact: submission */
  'contact.f.sending': { en: 'Sending…', hi: 'भेजा जा रहा है…', mr: 'पाठवत आहे…' },
  'contact.f.failed': {
    en: 'Could not send just now. Please call us, or send the same details on WhatsApp.',
    hi: 'अभी भेज नहीं सके। कृपया फोन करें, या यही जानकारी व्हाट्सएप पर भेजें।',
    mr: 'आत्ता पाठवता आले नाही. कृपया फोन करा, किंवा हीच माहिती व्हॉट्सअ‍ॅपवर पाठवा.',
  },
  'contact.f.or': { en: 'or', hi: 'या', mr: 'किंवा' },
  'contact.f.whatsapp': {
    en: 'Send on WhatsApp',
    hi: 'व्हाट्सएप पर भेजें',
    mr: 'व्हॉट्सअ‍ॅपवर पाठवा',
  },
  'contact.f.whatsappNote': {
    en: 'Opens WhatsApp with your details already filled in.',
    hi: 'आपकी जानकारी भरी हुई हालत में व्हाट्सएप खुलेगा।',
    mr: 'तुमची माहिती भरलेल्या स्थितीत व्हॉट्सअ‍ॅप उघडेल.',
  },

  /* ----------------------------------------------------------- map */
  'map.load': { en: 'Load map', hi: 'नक्शा दिखाएं', mr: 'नकाशा दाखवा' },
  'map.note': {
    en: 'Loads Google Maps when you tap — nothing is requested from Google before that.',
    hi: 'आपके टैप करने पर ही गूगल मैप्स लोड होगा — उससे पहले गूगल को कुछ नहीं भेजा जाता।',
    mr: 'तुम्ही टॅप केल्यावरच गूगल मॅप्स लोड होईल — त्याआधी गूगलला काहीही पाठवले जात नाही.',
  },
  'map.open': { en: 'Open in Google Maps', hi: 'गूगल मैप्स में खोलें', mr: 'गूगल मॅप्समध्ये उघडा' },
  'map.title': {
    en: 'Office location on Google Maps',
    hi: 'गूगल मैप्स पर ऑफिस की जगह',
    mr: 'गूगल मॅप्सवर कार्यालयाचे ठिकाण',
  },

  /* -------------------------------------------------- quick actions */
  'quick.call': { en: 'Call', hi: 'कॉल', mr: 'कॉल' },
  'quick.whatsapp': { en: 'WhatsApp', hi: 'व्हाट्सएप', mr: 'व्हॉट्सअ‍ॅप' },
  'quick.quote': { en: 'Free estimate', hi: 'मुफ्त अनुमान', mr: 'मोफत अंदाज' },

  /* --------------------------------------------------- page <title> */
  'meta.home.title': {
    en: 'Ghar Kam — All Types of Construction Work in Surat',
    hi: 'घर काम — सूरत में हर तरह का निर्माण कार्य',
    mr: 'घर काम — सुरतमध्ये प्रत्येक प्रकारचे बांधकाम',
  },
  'meta.home.desc': {
    en: 'Construction contractor in Surat since 2009. Houses, multi-storey buildings, RCC, masonry, renovation, interiors, plumbing, electrical, tiling, painting and fabrication — one contractor, fixed written rates.',
    hi: '2009 से सूरत का निर्माण ठेकेदार। घर, बहुमंजिला इमारतें, आरसीसी, चिनाई, रिनोवेशन, इंटीरियर, प्लंबिंग, बिजली, टाइल्स, रंग और फैब्रिकेशन — एक ही ठेकेदार, तय लिखित रेट।',
    mr: '2009 पासून सुरतचा बांधकाम कंत्राटदार. घरे, बहुमजली इमारती, आरसीसी, बांधकाम, नूतनीकरण, इंटिरियर, प्लंबिंग, वीज, टाइल्स, रंग आणि फॅब्रिकेशन — एकच कंत्राटदार, ठरलेले लेखी दर.',
  },
  'meta.services.desc': {
    en: '12 trade groups and 75 types of construction work handled in-house — from excavation and RCC to the final coat of paint.',
    hi: '12 विभाग और 75 तरह का निर्माण कार्य हमारी अपनी टीम करती है — खुदाई और आरसीसी से लेकर आखिरी रंग तक।',
    mr: '12 विभाग आणि 75 प्रकारची बांधकामे आमची स्वतःची टीम करते — खोदकाम आणि आरसीसीपासून शेवटच्या रंगापर्यंत.',
  },
  'meta.projects.desc': {
    en: 'Completed and ongoing sites across Surat and south Gujarat — towers, bungalows, shops, industrial sheds and renovations, with the work done on each one.',
    hi: 'सूरत और दक्षिण गुजरात की पूरी और चालू साइटें — टावर, बंगले, दुकानें, औद्योगिक शेड और रिनोवेशन, हर एक पर हुए काम के साथ।',
    mr: 'सुरत आणि दक्षिण गुजरातमधील पूर्ण आणि सुरू असलेल्या साइट — टॉवर, बंगले, दुकाने, औद्योगिक शेड आणि नूतनीकरण, प्रत्येकावर झालेल्या कामासह.',
  },
  'meta.about.desc': {
    en: 'Surat construction contractor since 2009 — 480+ projects, 120+ karigars of our own, fixed written rates and one year of free service after handover.',
    hi: '2009 से सूरत का निर्माण ठेकेदार — 480+ प्रोजेक्ट, अपने 120+ कारीगर, तय लिखित रेट और सौंपने के बाद एक साल मुफ्त सर्विस।',
    mr: '2009 पासून सुरतचा बांधकाम कंत्राटदार — 480+ प्रकल्प, स्वतःचे 120+ कारागीर, ठरलेले लेखी दर आणि सुपूर्द केल्यानंतर एक वर्ष मोफत सेवा.',
  },
  'meta.contact.desc': {
    en: 'Free site visit and a written estimate within 48 hours. Call, WhatsApp or send us the details of what you want built.',
    hi: 'मुफ्त साइट विजिट और 48 घंटे में लिखित अनुमान। फोन करें, व्हाट्सएप करें या बताएं आपको क्या बनवाना है।',
    mr: 'मोफत साइट भेट आणि 48 तासांत लेखी अंदाज. फोन करा, व्हॉट्सअ‍ॅप करा किंवा तुम्हाला काय बांधायचे आहे ते सांगा.',
  },

  /* --------------------------------------------------------- footer */
  'footer.company': { en: 'Company', hi: 'कंपनी', mr: 'कंपनी' },
  'footer.work': { en: 'Work we do', hi: 'हम जो काम करते हैं', mr: 'आम्ही करत असलेली कामे' },
  'footer.reach': { en: 'Reach us', hi: 'संपर्क', mr: 'संपर्क' },
  'footer.quote': { en: 'Get a quote', hi: 'रेट लें', mr: 'दर मिळवा' },
  'footer.allServices': { en: 'All services', hi: 'सभी सेवाएं', mr: 'सर्व सेवा' },
  'footer.rights': { en: 'All rights reserved.', hi: 'सर्वाधिकार सुरक्षित।', mr: 'सर्व हक्क राखीव.' },
  'footer.note': {
    en: 'Built for every kind of construction work in Gujarat.',
    hi: 'गुजरात में हर तरह के निर्माण कार्य के लिए।',
    mr: 'गुजरातमध्ये प्रत्येक प्रकारच्या बांधकामासाठी.',
  },

  /* ------------------------------------------------------------ 404 */
  'nf.eyebrow': { en: 'Error 404', hi: 'त्रुटि 404', mr: 'त्रुटी 404' },
  'nf.title': {
    en: 'This page is still under construction',
    hi: 'यह पेज अभी बन रहा है',
    mr: 'हे पेज अजून तयार होत आहे',
  },
  'nf.text': {
    en: 'The page you were looking for is not here. Head back home, or tell us what work you need done.',
    hi: 'आप जो पेज ढूंढ रहे हैं वह यहां नहीं है। होम पेज पर जाएं, या बताएं आपको क्या काम करवाना है।',
    mr: 'तुम्ही शोधत असलेले पेज इथे नाही. होम पेजवर जा, किंवा तुम्हाला कोणते काम करून घ्यायचे आहे ते सांगा.',
  },
  'nf.home': { en: 'Back to home', hi: 'होम पर वापस', mr: 'होमवर परत' },
}
