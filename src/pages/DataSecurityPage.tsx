import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Eye, Database, Key, ArrowRight } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import CtaBand from '../components/sections/CtaBand'
import WaveBackground from '../components/ui/WaveBackground'

const CAPABILITY_ICONS = [Eye, Database, Key]

const ICEBERG_LAYERS = ['Cloud', 'Identity', 'Network', 'End Point', 'Perimeter', 'Infrastructure']

export default function DataSecurityPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const capabilities = t('dataSecurity.capabilities', { returnObjects: true }) as Array<{ title: string; description: string }>

  return (
    <>
      <Helmet>
        <title>Data Security - Safe Vanguard</title>
        <meta name="description" content={t('dataSecurity.intro')} />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: '#0D0D0D' }}>
        <WaveBackground opacity={0.6} />
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-4">
                {t('dataSecurity.sectionTag')}
              </span>
              <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-4">
                {t('dataSecurity.sectionTitle')}
              </h1>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase border border-[#C8102E]/30 text-[#C8102E] px-2.5 py-1 mb-6">
                {t('dataSecurity.poweredBy')}
              </span>
              <p className="text-[#A0A0A0] text-lg leading-relaxed">{t('dataSecurity.intro')}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Iceberg */}
      <section className="py-20 border-t" style={{ background: '#161616', borderColor: '#2A2A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-4">The Security Stack Illusion</h2>
              <p className="text-[#A0A0A0] leading-relaxed mb-8">
                Organisations invest heavily in every layer of the security stack - yet most leave the one thing attackers actually want completely exposed.
              </p>
              <div className="space-y-2">
                {ICEBERG_LAYERS.map((layer, i) => (
                  <div
                    key={layer}
                    className="flex items-center justify-between px-5 py-3 border text-sm font-medium text-[#A0A0A0]"
                    style={{ borderColor: '#2A2A2A', borderRadius: '2px', marginLeft: `${i * 12}px`, marginRight: `${i * 12}px` }}
                  >
                    <span>{layer}</span>
                    <span className="text-xs text-[#666666]">Protected ✓</span>
                  </div>
                ))}
                <div
                  className="flex flex-col items-center justify-center py-4 text-center"
                  style={{ background: '#C8102E', borderRadius: '2px', marginLeft: '72px', marginRight: '72px' }}
                >
                  <span className="font-heading font-bold text-lg text-white tracking-widest">DATA</span>
                  <span className="text-[10px] tracking-[0.15em] uppercase text-white/70 mt-0.5">the ultimate target</span>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="space-y-4">
                {capabilities.map((cap, i) => {
                  const IconComp = CAPABILITY_ICONS[i]
                  return (
                    <div
                      key={cap.title}
                      className="flex gap-5 p-6 border hover:border-[#C8102E]/30 transition-colors"
                      style={{ borderColor: '#2A2A2A', borderRadius: '2px' }}
                    >
                      <div
                        className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(200,16,46,0.08)', borderRadius: '2px' }}
                      >
                        <IconComp className="w-6 h-6 text-[#C8102E]" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-white text-base mb-2">{cap.title}</h3>
                        <p className="text-sm text-[#666666] leading-relaxed">{cap.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <p className="text-xs text-[#666666]">{t('dataSecurity.compliance')}</p>
                <button
                  onClick={() => navigate('/contact')}
                  className="mt-2 inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#A50D25] text-white font-semibold text-xs px-5 py-2.5 tracking-wider uppercase transition-colors self-start"
                  style={{ borderRadius: '2px' }}
                >
                  {t('dataSecurity.cta')} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
