import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import {
  Landmark,
  Zap,
  Radio,
  HeartPulse,
  Factory,
  Plane,
  BookOpen,
  Briefcase,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { REFERENCES } from '../data/references'
import FadeIn from '../components/ui/FadeIn'
import CtaBand from '../components/sections/CtaBand'
import WaveBackground from '../components/ui/WaveBackground'

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Landmark,
  Zap,
  Radio,
  HeartPulse,
  Factory,
  Plane,
  BookOpen,
  Briefcase,
}

export default function ReferencesPage() {
  const { t } = useTranslation()
  const [selected, setSelected] = useState(REFERENCES[0].id)

  const activeRef = REFERENCES.find((r) => r.id === selected)!
  const IconComp = ICON_MAP[activeRef.icon] ?? Briefcase

  return (
    <>
      <Helmet>
        <title>References - Safe Vanguard</title>
        <meta name="description" content={t('references.heroSub')} />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: '#0D0D0D' }}>
        <WaveBackground opacity={0.7} />
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-4">
              {t('references.heroTag')}
            </span>
            <h1
              className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-5"
              style={{ whiteSpace: 'pre-line' }}
            >
              {t('references.heroTitle')}
            </h1>
            <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">{t('references.heroSub')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 border-t border-b" style={{ background: '#161616', borderColor: '#2A2A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-[#A0A0A0] text-base text-center max-w-3xl mx-auto">{t('references.intro')}</p>
            <p className="text-[#666666] text-xs text-center mt-2">{t('references.disclaimer')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Interactive sector selector */}
      <section className="py-20 border-t" style={{ background: '#0D0D0D', borderColor: '#2A2A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border" style={{ borderColor: '#2A2A2A' }}>

            {/* Sector list */}
            <div className="border-r" style={{ borderColor: '#2A2A2A' }}>
              {REFERENCES.map((ref) => {
                const SectorIcon = ICON_MAP[ref.icon] ?? Briefcase
                const isActive = ref.id === selected
                return (
                  <button
                    key={ref.id}
                    onClick={() => setSelected(ref.id)}
                    className="w-full flex items-center gap-4 p-5 border-b text-left transition-all duration-200 hover:bg-white/[0.03]"
                    style={{
                      borderColor: '#2A2A2A',
                      borderLeft: isActive ? '2px solid #C8102E' : '2px solid transparent',
                      background: isActive ? 'rgba(200,16,46,0.06)' : 'transparent',
                    }}
                  >
                    <SectorIcon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-[#C8102E]' : 'text-[#444444]'}`} />
                    <div>
                      <p className={`text-sm font-semibold ${isActive ? 'text-white' : 'text-[#A0A0A0]'}`}>{ref.sector}</p>
                      <p className="text-xs text-[#666666] mt-0.5">{ref.clients}</p>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Detail panel */}
            <div className="lg:col-span-2 p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-start gap-5 mb-6">
                    <div
                      className="w-14 h-14 flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(200,16,46,0.1)', borderRadius: '2px', border: '1px solid rgba(200,16,46,0.3)' }}
                    >
                      <IconComp className="w-7 h-7 text-[#C8102E]" />
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C8102E] mb-1">Sector</p>
                      <h2 className="font-heading font-bold text-2xl text-white">{activeRef.sector}</h2>
                    </div>
                  </div>

                  <div className="mb-5">
                    <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#666666] mb-2">Clients</p>
                    <p className="font-heading font-semibold text-lg text-[#C8102E]">{activeRef.clients}</p>
                  </div>

                  <p className="text-[#A0A0A0] text-base leading-relaxed">{activeRef.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
