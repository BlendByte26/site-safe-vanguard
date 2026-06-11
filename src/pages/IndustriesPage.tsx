import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import {
  Landmark,
  HeartPulse,
  ShoppingBag,
  Factory,
  Building2,
  Briefcase,
  ArrowRight,
} from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import SectionHeader from '../components/ui/SectionHeader'
import CtaBand from '../components/sections/CtaBand'

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Landmark,
  HeartPulse,
  ShoppingBag,
  Factory,
  BuildingColumns: Building2,
  Briefcase,
}

export default function IndustriesPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const items = t('industries.items', { returnObjects: true }) as Array<{
    id: string
    title: string
    description: string
    icon: string
  }>

  return (
    <>
      <Helmet>
        <title>Industries - Safe Vanguard</title>
        <meta name="description" content={t('industries.heroSub')} />
      </Helmet>

      {/* Hero */}
      <section className="pt-32 pb-20 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(200,16,46,0.15) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-brand-red mb-4">
              {t('industries.heroTag')}
            </span>
            <h1
              className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-5 leading-tight"
              style={{ whiteSpace: 'pre-line' }}
            >
              {t('industries.heroTitle')}
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">{t('industries.heroSub')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Industries grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, i) => {
              const IconComp = ICON_MAP[item.icon] ?? Briefcase
              return (
                <FadeIn key={item.id} delay={i * 0.08}>
                  <div className="group h-full flex flex-col p-8 rounded-2xl bg-gray-subtle border border-transparent hover:border-brand-red/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer" onClick={() => navigate('/contact')}>
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white shadow-sm group-hover:bg-brand-red transition-colors duration-300 mb-6">
                      <IconComp className="w-7 h-7 text-brand-red group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-dark mb-3">{item.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed flex-1">{item.description}</p>
                    <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-brand-red">
                      {t('nav.requestAssessment')} <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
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
