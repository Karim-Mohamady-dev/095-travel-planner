import { useEffect, useState } from 'react'
import { ArrowRight, Clock, MapPin } from '@phosphor-icons/react'
import { dicts, getList, getText, loadLang, saveLang, type Lang } from './i18n'
import { CookieBar, Faq, FinalCta, Header, LegalDialog, LeadForm, Pricing, SiteFooter, useLead } from './Shared'

type Stop = { title: string; impact: string; action: string }
type Item = { title: string; text: string }
type Stat = { value: string; label: string }
type Quote = { quote: string; name: string; role: string; avatar: string }

const KEY = '095-lang'
const COOKIE = '095-cookie'

export default function App() {
  const [lang, setLang] = useState<Lang>(() => loadLang(KEY))
  const dict = dicts[lang]
  const t = (k: string) => getText(dict, k)
  const list = <T,>(k: string) => getList<T>(dict, k)
  const lead = useLead(t)
  const [legal, setLegal] = useState<'' | 'privacy' | 'terms'>('')
  const [cookieOpen, setCookieOpen] = useState(() => { try { return !localStorage.getItem(COOKIE) } catch { return true } })
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    saveLang(KEY, lang)
  }, [lang])
  function closeCookie(c: string) { try { localStorage.setItem(COOKIE, c) } catch { /* ignore */ } setCookieOpen(false) }

  const stops = list<Stop>('plan.items')
  const stats = list<Stat>('stats.items')
  const problems = list<Item>('problem.items')
  const features = list<Item>('features.items')
  const steps = list<Item>('steps.items')
  const quotes = list<Quote>('social.items')
  const nav = [
    { href: '#plan', label: t('nav.product') },
    { href: '#features', label: t('nav.features') },
    { href: '#how', label: t('nav.how') },
    { href: '#pricing', label: t('nav.pricing') },
    { href: '#faq', label: t('nav.faq') },
  ]

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Header t={t} list={list} lang={lang} setLang={setLang} brand="Wanderfile" nav={nav} />
      <main>
        <section className="relative isolate overflow-hidden">
          <img src="/photos/hero-city.jpg" alt={t('hero.photoAlt')} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#10201f]/85 via-[#10201f]/70 to-[#10201f]/90" />
          <div className="relative mx-auto max-w-6xl px-5 pb-40 pt-16 text-[#f2f7f3] sm:pt-20 lg:pb-48">
            <p className="mono text-[#9fd8bf]">{t('hero.eyebrow')}</p>
            <h1 className="mt-4 max-w-3xl text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{t('hero.title')}</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#d5e3db] sm:text-lg">{t('hero.subtitle')}</p>
            <p className="mono mt-6 text-[#b9d6c6]">{t('hero.proof')}</p>
          </div>
        </section>

        <div id="plan" className="mx-auto -mt-28 max-w-6xl px-5 sm:-mt-32">
          <div className="grid gap-4 rounded-[var(--radius)] border border-line bg-panel p-4 shadow-[0_24px_60px_-40px_rgba(16,32,31,0.6)] lg:grid-cols-[1fr_1.15fr] lg:p-6">
            <div className="flex flex-col justify-center lg:pr-4">
              <h2 className="text-xl">{t('hero.caption')}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t('hero.trust')}</p>
              <div className="mt-5"><LeadForm t={t} list={list} email={lead.email} setEmail={lead.setEmail} error={lead.error} sent={lead.sent} submit={lead.submit} id="email-hero" label={t('form.button')} /></div>
              <p className="mono mt-3 text-muted">{t('hero.proof')}</p>
            </div>

            <div className="rounded-[var(--radius)] border border-line bg-paper p-4">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <p className="mono flex items-center gap-1 text-accent"><MapPin size={12} />{t('plan.label')}</p>
                <p className="mono flex items-center gap-1 text-muted"><Clock size={12} />{t('plan.score')}</p>
              </div>
              <ol className="divide-y divide-line">
                {stops.map((s, i) => (
                  <li key={s.title} className="flex gap-3 py-3">
                    <span className="mono mt-0.5 text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <h3 className="text-sm font-semibold">{s.title}</h3>
                        <span className="mono text-accent">{s.impact}</span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">{s.action}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mono mt-2 text-muted">{t('plan.note')} · {t('misc.demo')}</p>
            </div>
          </div>
        </div>

        <section className="border-b border-line py-12">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-semibold text-accent sm:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs leading-snug text-muted">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="mono mx-auto max-w-6xl px-5 pt-5 text-muted">{t('stats.note')}</p>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
            <div>
              <p className="mono text-accent">{t('problem.eyebrow')}</p>
              <h2 className="mt-3 max-w-lg text-3xl sm:text-4xl">{t('problem.title')}</h2>
              <p className="mt-3 max-w-lg leading-relaxed text-muted">{t('problem.text')}</p>
              <div className="mt-7 grid grid-cols-3 gap-2">
                <img src="/photos/day-walk.jpg" alt="" className="h-28 w-full rounded-[var(--radius)] object-cover" loading="lazy" />
                <img src="/photos/day-food.jpg" alt="" className="h-28 w-full rounded-[var(--radius)] object-cover" loading="lazy" />
                <img src="/photos/day-rain.jpg" alt="" className="h-28 w-full rounded-[var(--radius)] object-cover" loading="lazy" />
              </div>
            </div>
            <ul className="space-y-3">
              {problems.map((p) => (
                <li key={p.title} className="border-l-2 border-accent bg-panel p-5">
                  <h3 className="text-base font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="features" className="border-y border-line bg-panel py-16">
          <div className="mx-auto max-w-6xl px-5">
            <p className="mono text-accent">{t('features.eyebrow')}</p>
            <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('features.title')}</h2>
            <div className="mt-9 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {features.map((f) => (
                <article key={f.title} className="flex gap-3">
                  <ArrowRight size={14} className="mt-1.5 shrink-0 text-accent" />
                  <div>
                    <h3 className="text-base font-semibold">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{f.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-5 py-16">
          <p className="mono text-accent">{t('steps.eyebrow')}</p>
          <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('steps.title')}</h2>
          <ol className="mt-9 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-line pt-4">
                <span className="mono text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-base font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-y border-line bg-panel py-16">
          <div className="mx-auto max-w-6xl px-5">
            <p className="mono text-accent">{t('social.eyebrow')}</p>
            <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('social.title')}</h2>
            <div className="mt-9 grid gap-6 md:grid-cols-3">
              {quotes.map((q) => (
                <figure key={q.name} className="flex flex-col justify-between border-t border-line pt-4">
                  <blockquote className="text-sm leading-relaxed">“{q.quote}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <img src={`/photos/${q.avatar}`} alt="" className="size-9 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="text-sm font-semibold">{q.name}</p>
                      <p className="mono text-muted">{q.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <Pricing t={t} list={list} />
        <Faq t={t} list={list} />
        <FinalCta t={t} list={list} lead={lead} photo="cta-plan.jpg" />
      </main>
      <SiteFooter t={t} list={list} brand="Wanderfile" onLegal={setLegal} />
      <LegalDialog t={t} list={list} legal={legal} onClose={() => setLegal('')} />
      {cookieOpen && <CookieBar t={t} list={list} onClose={closeCookie} />}
    </div>
  )
}
