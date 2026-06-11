import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import {
  Layers,
  Activity,
  SearchCode,
  RefreshCw,
  Briefcase,
  ArrowRight,
} from 'lucide-react'
import FadeIn from '../ui/FadeIn'

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Activity,
  SearchCode,
  RefreshCw,
  Briefcase,
}

export default function ServicesOverview() {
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
    <section className="py-24 border-t" style={{ background: '#161616', borderColor: '#2A2A2A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-3">
              {t('services.sectionTag')}
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-3">
              {t('services.sectionTitle')}
            </h2>
            <p className="text-[#A0A0A0] text-lg max-w-2xl">{t('services.sectionSub')}</p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border" style={{ borderColor: '#2A2A2A' }}>
          {items.map((item, i) => {
            const IconComp = ICON_MAP[item.icon] ?? Briefcase
            const isFeatured = !!item.featured
            return (
              <FadeIn key={item.id} delay={i * 0.07}>
                <div
                  className={`group h-full p-8 border-r border-b cursor-pointer transition-all duration-300 hover:bg-white/[0.025] ${
                    isFeatured ? 'relative overflow-hidden' : ''
                  }`}
                  style={{ borderColor: '#2A2A2A' }}
                  onClick={() => item.id === 'ctem' ? navigate('/services/ctem') : navigate('/services')}
                >
                  {isFeatured && (
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#C8102E]" />
                  )}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#C8102E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  <div className="flex items-start justify-between mb-5">
                    <span className="font-heading font-bold text-3xl text-[#2A2A2A] leading-none group-hover:text-[#C8102E]/20 transition-colors">
                      {item.number}
                    </span>
                    <div
                      className="w-10 h-10 flex items-center justify-center"
                      style={{ background: 'rgba(200,16,46,0.08)', borderRadius: '2px' }}
                    >
                      <IconComp className="w-5 h-5 text-[#C8102E]" />
                    </div>
                  </div>

                  <h3 className="font-heading font-semibold text-base text-white leading-snug mb-3">
                    {item.title}
                  </h3>

                  {item.badge && (
                    <span className="inline-block text-[10px] font-semibold tracking-[0.15em] uppercase text-[#C8102E] border border-[#C8102E]/30 px-2 py-0.5 mb-3">
                      {item.badge}
                    </span>
                  )}

                  <p className="text-sm text-[#666666] leading-relaxed mb-5">{item.description}</p>

                  <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#C8102E] opacity-0 group-hover:opacity-100 transition-opacity">
                    {t('services.learnMore')} <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
