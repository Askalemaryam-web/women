import { Award, BookOpen, BriefcaseBusiness, HeartHandshake, Lightbulb, ShieldCheck, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'

const announcements = [
  'Empowering Ethiopian University Women',
  'Learn Together. Lead Together.',
  'Discover Scholarships and Opportunities',
  'Your Voice. Your Future. Your SafeHer.',
]

const services = [
  ['Academic excellence', BookOpen],
  ['Scholarships', Award],
  ['Women leadership', HeartHandshake],
  ['Innovation', Lightbulb],
  ['Safety & support', ShieldCheck],
  ['Career development', BriefcaseBusiness],
  ['Learning together', Sparkles],
]

export function AnnouncementMarquee() {
  const { t } = useApp()
  const translated = [t('heroEyebrow'), t('learnCommunity'), t('opportunities'), t('join')]
  return (
    <div className="announcement-strip" aria-label="SafeHer announcements">
      <div className="marquee-window">
        <div className="marquee-track announcement-track" aria-hidden="true">
          {[...translated, ...translated].map((message, index) => <span className={`announcement-item ${index >= translated.length ? 'marquee-repeat' : ''}`} key={`${message}-${index}`}>{message}<i>✦</i></span>)}
        </div>
      </div>
      <span className="visually-hidden">{translated.join('. ')}</span>
    </div>
  )
}

export function ServicesMarquee() {
  const { t } = useApp()
  const translatedServices = [
    [t('modules'), BookOpen],
    [t('opportunities'), Award],
    [t('mentor'), HeartHandshake],
    [t('vision'), Lightbulb],
    [t('exploreSupport'), ShieldCheck],
    [t('progress'), BriefcaseBusiness],
  ]
  return (
    <section className="services-marquee" aria-label="SafeHer services">
      <div className="services-track marquee-track" aria-hidden="true">
        {[...translatedServices, ...translatedServices].map(([label, Icon], index) => <span className={`service-marquee-item ${index >= translatedServices.length ? 'marquee-repeat' : ''}`} key={`${label}-${index}`}><Icon size={18}/>{label}<i>✦</i></span>)}
      </div>
      <span className="visually-hidden">Academic excellence, scholarships, women leadership, innovation, safety and support, career development.</span>
    </section>
  )
}