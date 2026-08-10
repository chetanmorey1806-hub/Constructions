import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import PageBanner from '../components/PageBanner.jsx'
import SectionHead from '../components/SectionHead.jsx'
import MapEmbed from '../components/MapEmbed.jsx'
import { budgets, company, services, waLink } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

/** Set VITE_CONTACT_ENDPOINT to POST enquiries somewhere (Formspree, your API…). */
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT

const empty = {
  name: '',
  phone: '',
  email: '',
  work: '',
  location: '',
  area: '',
  budget: '',
  message: '',
}

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'contact.e.name'
  if (!/^[0-9+\s-]{10,15}$/.test(values.phone.trim())) errors.phone = 'contact.e.phone'
  if (values.email.trim() && !/^\S+@\S+\.\S+$/.test(values.email.trim()))
    errors.email = 'contact.e.email'
  if (!values.work) errors.work = 'contact.e.work'
  if (!values.location.trim()) errors.location = 'contact.e.location'
  if (values.message.trim().length < 10) errors.message = 'contact.e.message'
  return errors
}

export default function Contact() {
  const { t, tr } = useLang()
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed

  usePageMeta({
    title: `${t('contact.title')} · ${tr(company.name)}`,
    description: t('meta.contact.desc'),
  })

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev))
    if (status === 'failed') setStatus('idle')
  }

  /** The same enquiry as a plain-text message, for the WhatsApp fallback. */
  const asMessage = (v) =>
    [
      `${t('contact.f.name')}: ${v.name}`,
      `${t('contact.f.phone')}: ${v.phone}`,
      v.email && `${t('contact.f.email')}: ${v.email}`,
      `${t('contact.f.work')}: ${v.work}`,
      `${t('contact.f.location')}: ${v.location}`,
      v.area && `${t('contact.f.area')}: ${v.area}`,
      v.budget && `${t('contact.f.budget')}: ${v.budget}`,
      '',
      v.message,
    ]
      .filter(Boolean)
      .join('\n')

  const submit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    if (!ENDPOINT) {
      // No endpoint configured — accept it locally so the flow still completes.
      console.info('VITE_CONTACT_ENDPOINT is not set; enquiry logged only:', values)
      setStatus('sent')
      setValues(empty)
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, submittedAt: new Date().toISOString() }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus('sent')
      setValues(empty)
    } catch (error) {
      console.error('Enquiry failed to send:', error)
      setStatus('failed')
    }
  }

  const err = (field) => errors[field] && <span className="field__error">{t(errors[field])}</span>
  const sending = status === 'sending'

  return (
    <>
      <PageBanner
        title={t('contact.title')}
        crumb={t('nav.contact')}
        image="/images/consult-drawing.jpg"
        text={t('contact.banner')}
      />

      <section className="section">
        <div className="container">
          <div className="grid grid--2" style={{ gap: 40, alignItems: 'start' }}>
            {/* ------------------------------------------------ Form */}
            <div className="card">
              <SectionHead eyebrow={t('contact.form.eyebrow')} title={t('contact.form.title')} />

              {status === 'sent' && (
                <div className="alert" style={{ marginBottom: 18 }}>
                  ✓ {t('contact.f.sent')}
                </div>
              )}
              {status === 'failed' && (
                <div className="alert alert--error" style={{ marginBottom: 18 }}>
                  <span>{t('contact.f.failed')}</span>
                  <a
                    className="btn btn--primary"
                    href={waLink(asMessage(values))}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon name="whatsapp" size={17} />
                    {t('contact.f.whatsapp')}
                  </a>
                </div>
              )}

              <form className="form" onSubmit={submit} noValidate>
                <div className="form__row">
                  <div className="field">
                    <label htmlFor="name">{t('contact.f.name')} *</label>
                    <input
                      id="name"
                      name="name"
                      value={values.name}
                      onChange={update}
                      placeholder="Rajesh Patel"
                    />
                    {err('name')}
                  </div>
                  <div className="field">
                    <label htmlFor="phone">{t('contact.f.phone')} *</label>
                    <input
                      id="phone"
                      name="phone"
                      value={values.phone}
                      onChange={update}
                      placeholder="98250 12345"
                      inputMode="tel"
                    />
                    {err('phone')}
                  </div>
                </div>

                <div className="form__row">
                  <div className="field">
                    <label htmlFor="email">{t('contact.f.email')}</label>
                    <input
                      id="email"
                      name="email"
                      value={values.email}
                      onChange={update}
                      placeholder="you@example.com"
                    />
                    {err('email')}
                  </div>
                  <div className="field">
                    <label htmlFor="work">{t('contact.f.work')} *</label>
                    <select id="work" name="work" value={values.work} onChange={update}>
                      <option value="">{t('contact.f.workSelect')}</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.title.en}>
                          {tr(s.title)}
                        </option>
                      ))}
                      <option value="Other">{t('contact.f.workOther')}</option>
                    </select>
                    {err('work')}
                  </div>
                </div>

                <div className="form__row">
                  <div className="field">
                    <label htmlFor="location">{t('contact.f.location')} *</label>
                    <input
                      id="location"
                      name="location"
                      value={values.location}
                      onChange={update}
                      placeholder="Vesu, Surat"
                    />
                    {err('location')}
                  </div>
                  <div className="field">
                    <label htmlFor="area">{t('contact.f.area')}</label>
                    <input
                      id="area"
                      name="area"
                      value={values.area}
                      onChange={update}
                      placeholder="1800"
                      inputMode="numeric"
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="budget">{t('contact.f.budget')}</label>
                  <select id="budget" name="budget" value={values.budget} onChange={update}>
                    <option value="">{t('contact.f.budgetNone')}</option>
                    {budgets.map((b) => (
                      <option key={b.en} value={b.en}>
                        {tr(b)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="message">{t('contact.f.message')} *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={values.message}
                    onChange={update}
                    placeholder="G+1 house on a 1200 sq ft plot, need turnkey with material."
                  />
                  {err('message')}
                </div>

                <div className="form__actions">
                  <button type="submit" className="btn btn--primary" disabled={sending}>
                    <Icon name={sending ? 'clock' : 'arrow'} size={18} />
                    {sending ? t('contact.f.sending') : t('contact.f.submit')}
                  </button>
                  <span className="form__or">{t('contact.f.or')}</span>
                  <a
                    className="btn btn--outline"
                    href={waLink(asMessage(values))}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon name="whatsapp" size={18} />
                    {t('contact.f.whatsapp')}
                  </a>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: 0 }}>
                  {t('contact.f.whatsappNote')} {t('contact.f.privacy')}
                </p>
              </form>
            </div>

            {/* ------------------------------------------- Contact info */}
            <div>
              <SectionHead eyebrow={t('contact.info.eyebrow')} title={t('contact.info.title')} />
              <div className="info">
                <a className="info__item" href={`tel:${company.phone.replace(/\s/g, '')}`}>
                  <Icon name="phone" size={22} />
                  <div>
                    <strong>{company.phone}</strong>
                    <span>
                      {t('contact.info.main')} · {company.altPhone} ({t('contact.info.site')})
                    </span>
                  </div>
                </a>
                <a className="info__item" href={`mailto:${company.email}`}>
                  <Icon name="mail" size={22} />
                  <div>
                    <strong>{company.email}</strong>
                    <span>{t('contact.info.mailNote')}</span>
                  </div>
                </a>
                <div className="info__item">
                  <Icon name="pin" size={22} />
                  <div>
                    <strong>{t('contact.info.office')}</strong>
                    <span>{tr(company.address)}</span>
                  </div>
                </div>
                <div className="info__item">
                  <Icon name="clock" size={22} />
                  <div>
                    <strong>{t('contact.info.hours')}</strong>
                    <span>
                      {tr(company.hours)} · {t('contact.info.sunday')}
                    </span>
                  </div>
                </div>
                <div className="info__item">
                  <Icon name="doc" size={22} />
                  <div>
                    <strong>GST</strong>
                    <span>{company.gst}</span>
                  </div>
                </div>
              </div>

              <div className="card card--dark" style={{ marginTop: 22 }}>
                <h3>{t('contact.areas.title')}</h3>
                <p>{t('contact.areas.text')}</p>
              </div>

              <MapEmbed />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
