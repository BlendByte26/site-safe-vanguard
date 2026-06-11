import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Database, Key, Eye } from 'lucide-react'
import FadeIn from '../ui/FadeIn'

const ICEBERG_LAYERS = [
  { label: 'Cloud', above: true },
  { label: 'Identity', above: true },
  { label: 'Network', above: true },
  { label: 'End Point', above: true },
  { label: 'Perimeter', above: true },
  { label: 'Infrastructure', above: true },
]

const CAPABILITY_ICONS = [Eye, Database, Key]

export default function DataSecuritySection() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const capabilities = t('dataSecurity.capabilities', { returnObjects: true }) as Array<{
    title: string
    description: string
  }>

  return (
    <section className="py-24 border-t" style={{ background: '#161616', borderColor: '#2A2A2A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text column */}
          <div>
            <FadeIn>
              <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-3">
                {t('dataSecurity.sectionTag')}
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white leading-tight mb-2">
                {t('dataSecurity.sectionTitle')}
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase border border-[#C8102E]/30 text-[#C8102E] px-2.5 py-1 mb-6">
                {t('dataSecurity.poweredBy')}
              </span>
              <p className="text-[#A0A0A0] text-base leading-relaxed mb-10">
                {t('dataSecurity.intro')}
              </p>
            </FadeIn>

            <div className="space-y-4 mb-10">
              {capabilities.map((cap, i) => {
                const IconComp = CAPABILITY_ICONS[i]
                return (
                  <FadeIn key={cap.title} delay={i * 0.08}>
                    <div className="flex gap-4 p-5 border border-[#2A2A2A] hover:border-[#C8102E]/30 transition-colors duration-300" style={{ borderRadius: '2px' }}>
                      <div
                        className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(200,16,46,0.08)', borderRadius: '2px' }}
                      >
                        <IconComp className="w-5 h-5 text-[#C8102E]" />
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-white text-sm mb-1">{cap.title}</h4>
                        <p className="text-xs text-[#666666] leading-relaxed">{cap.description}</p>
                      </div>
                    </div>
                  </FadeIn>
                )
              })}
            </div>

            <FadeIn delay={0.3}>
              <p className="text-xs text-[#666666] mb-6">{t('dataSecurity.compliance')}</p>
              <button
                onClick={() => navigate('/services/data-security')}
                className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#A50D25] text-white font-semibold text-xs px-5 py-2.5 tracking-wider uppercase transition-colors duration-150"
                style={{ borderRadius: '2px' }}
              >
                {t('dataSecurity.cta')} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </FadeIn>
          </div>

          {/* Iceberg diagram */}
          <FadeIn delay={0.2} direction="left">
            <div className="relative">
              {/* Water line */}
              <div className="absolute left-0 right-0 top-[55%]">
                <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, #C8102E60, transparent)' }} />
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#C8102E] text-center mt-2">{t('dataSecurity.icebergLabel')}</p>
              </div>

              <div className="space-y-2">
                {ICEBERG_LAYERS.map((layer, i) => (
                  <div
                    key={layer.label}
                    className="flex items-center justify-center text-xs font-semibold tracking-wider text-[#A0A0A0] border py-3"
                    style={{
                      borderColor: '#2A2A2A',
                      borderRadius: '2px',
                      background: i === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
                      marginLeft: `${i * 8}px`,
                      marginRight: `${i * 8}px`,
                    }}
                  >
                    {layer.label}
                  </div>
                ))}
                {/* DATA layer - below the water line */}
                <div
                  className="flex flex-col items-center justify-center py-5 relative overflow-hidden"
                  style={{
                    background: '#C8102E',
                    borderRadius: '2px',
                    marginLeft: '48px',
                    marginRight: '48px',
                  }}
                >
                  <span className="font-heading font-bold text-lg tracking-widest text-white">DATA</span>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-white/70 mt-0.5">{t('dataSecurity.icebergLabel')}</span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
