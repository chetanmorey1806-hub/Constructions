import { useEffect } from 'react'
import { company, projects, services } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'

const SCRIPT_ID = 'gharkam-jsonld'

/**
 * schema.org LocalBusiness/GeneralContractor markup so search engines can read
 * the phone, address, hours and the list of trades we cover.
 */
export default function BusinessSchema() {
  const { lang, t, tr } = useLang()

  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'GeneralContractor',
      name: tr(company.name),
      description: t('meta.home.desc'),
      inLanguage: lang,
      telephone: [company.phone, company.altPhone],
      email: company.email,
      foundingDate: String(company.since),
      url: window.location.origin,
      image: `${window.location.origin}/images/site-survey.jpg`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: tr(company.address),
        addressLocality: 'Surat',
        addressRegion: 'Gujarat',
        postalCode: '395002',
        addressCountry: 'IN',
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '20:00',
      },
      areaServed: [
        'Surat',
        'Kamrej',
        'Bardoli',
        'Navsari',
        'Bharuch',
        'Ankleshwar',
        'Vapi',
        'Valsad',
        'Rajkot',
        'Vadodara',
      ].map((name) => ({ '@type': 'City', name })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: t('services.title'),
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: tr(s.title), description: tr(s.blurb) },
        })),
      },
      makesOffer: projects.map((p) => ({
        '@type': 'CreativeWork',
        name: tr(p.title),
        description: tr(p.scope),
        url: `${window.location.origin}/projects/${p.slug}`,
      })),
    }

    let el = document.getElementById(SCRIPT_ID)
    if (!el) {
      el = document.createElement('script')
      el.id = SCRIPT_ID
      el.type = 'application/ld+json'
      document.head.appendChild(el)
    }
    el.textContent = JSON.stringify(data)
  }, [lang, t, tr])

  return null
}
