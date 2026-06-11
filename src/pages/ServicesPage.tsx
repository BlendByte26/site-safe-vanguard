import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Layers, Activity, SearchCode, RefreshCw, Briefcase, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import FadeIn from '../components/ui/FadeIn'
import CtaBand from '../components/sections/CtaBand'
import WaveBackground from '../components/ui/WaveBackground'

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Activity,
  SearchCode,
  RefreshCw,
  Briefcase,
}

const SERVICE_ROUTES: Record<string, string> = {
  ctem: '/services/ctem',
  'design-impl': '/services',
  assessments: '/services',
  bcdr: '/services',
  consulting: '/contact',
}

export default function ServicesPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const items = t('services.items', { returnObjects: true }) as Array<{
    id: string
    number: string
    title: string
    description: string
    icon: string
    badge?: string
    featured?: boolean
  }>

  return (
    <>
      <Helmet>
        <title>Services - Safe Vanguard</title>
        <meta name="description" content={t('services.sectionSub')} />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: '#0D0D0D' }}>
        <WaveBackground opacity={0.7} />
        <div className="absolute inset-0 bg-grid-dark" />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,26,26,0.18) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-4">
              {t('services.sectionTag')}
            </span>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-5">
              {t('services.sectionTitle')}
            </h1>
            <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">{t('services.sectionSub')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 border-t" style={{ background: '#161616', borderColor: '#2A2A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border" style={{ borderColor: '#2A2A2A' }}>
            {items.map((item, i) => {
              const IconComp = ICON_MAP[item.icon] ?? Layers
              const route = SERVICE_ROUTES[item.id] ?? '/contact'
              return (
                <FadeIn key={item.id} delay={i * 0.08}>
                  <motion.div
                    className="group flex flex-col gap-5 p-8 border-r border-b relative overflow-hidden cursor-pointer"
                    style={{
                      borderColor: '#2A2A2A',
                      borderTop: item.featured ? '2px solid #C8102E' : undefined,
                    }}
                    whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                    onClick={() => navigate(route)}
                  >
                    {!item.featured && (
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#C8102E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                    )}

                    <div className="flex items-start justify-between">
                      <div
                        className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(200,16,46,0.08)', borderRadius: '2px' }}
                      >
                        <IconComp className="w-6 h-6 text-[#C8102E]" />
                      </div>
                      <span className="font-heading font-bold text-3xl text-[#1F1F1F] tabular-nums">{item.number}</span>
                    </div>

                    <div>
                      <h3 className="font-heading font-bold text-xl text-white mb-3 leading-tight group-hover:text-white transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#666666] leading-relaxed">{item.description}</p>
                    </div>

                    {item.badge && (
                      <span className="inline-flex items-center self-start text-[10px] font-semibold tracking-[0.15em] uppercase border border-[#C8102E]/30 text-[#C8102E] px-2.5 py-1" style={{ borderRadius: '2px' }}>
                        {item.badge}
                      </span>
                    )}

                    <div className="mt-auto pt-4 flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#C8102E] opacity-0 group-hover:opacity-100 transition-opacity">
                      {t('services.learnMore')} <ArrowRight className="w-3 h-3" />
                    </div>
                  </motion.div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
