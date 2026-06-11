import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Activity, CheckCircle, ArrowRight, Shield } from 'lucide-react'
import { motion } from 'framer-motion'
import FadeIn from '../components/ui/FadeIn'
import CtaBand from '../components/sections/CtaBand'
import WaveBackground from '../components/ui/WaveBackground'

export default function CTEMPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const valueProps = t('ctem.valueProps', { returnObjects: true }) as Array<{ title: string; description: string }>
  const cycle = t('ctem.cycle', { returnObjects: true }) as Array<{ number: string; title: string; description: string }>
  const benefits = t('ctem.benefits', { returnObjects: true }) as string[]

  return (
    <>
      <Helmet>
        <title>CTEM - Continuous Threat Exposure Management | Safe Vanguard</title>
        <meta name="description" content={t('ctem.intro')} />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: '#0D0D0D' }}>
        <WaveBackground opacity={0.7} />
        <div className="absolute inset-0 bg-grid-dark" />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,26,26,0.18) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-4">
                {t('ctem.sectionTag')}
              </span>
              <div className="flex items-center gap-3 mb-5">
                <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">
                  {t('ctem.sectionTitle')}
                </h1>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase border border-[#C8102E]/30 text-[#C8102E] px-2.5 py-1 mb-6">
                <Activity className="w-3 h-3" />
                {t('ctem.poweredBy')}
              </span>
              <p className="text-[#A0A0A0] text-lg leading-relaxed">{t('ctem.intro')}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* The Threat Landscape Context */}
      <section className="py-20 border-t" style={{ background: '#161616', borderColor: '#2A2A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-10">
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-3">The Threat Actor Reality</h2>
              <p className="text-[#A0A0A0] text-base max-w-2xl">
                Whether targeted or opportunistic, every attack follows a predictable path. CTEM closes that window - continuously.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FadeIn delay={0.05}>
              <div className="p-8 border" style={{ background: '#1A1A1A', borderColor: '#2A2A2A', borderRadius: '2px' }}>
                <h3 className="font-heading font-bold text-sm text-[#C8102E] uppercase tracking-widest mb-6">Targeted Attack</h3>
                <div className="flex flex-wrap gap-2">
                  {['Threat Actor', 'Reconnaissance', 'Choose Attack Vector', 'Develop/Buy Exploit', 'Deploy/Attack', 'Breach / Infiltration'].map((step, i, arr) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="text-xs font-medium text-[#A0A0A0] border border-[#2A2A2A] px-3 py-1.5" style={{ borderRadius: '2px' }}>{step}</span>
                      {i < arr.length - 1 && <span className="text-[#C8102E] text-xs">→</span>}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="p-8 border" style={{ background: '#1A1A1A', borderColor: '#2A2A2A', borderRadius: '2px' }}>
                <h3 className="font-heading font-bold text-sm text-[#C8102E] uppercase tracking-widest mb-6">Spray & Pray</h3>
                <div className="flex flex-wrap gap-2">
                  {['Threat Actor', 'Public CVEs / Exploits', 'Exploitation', 'Breach / Infiltration'].map((step, i, arr) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="text-xs font-medium text-[#A0A0A0] border border-[#2A2A2A] px-3 py-1.5" style={{ borderRadius: '2px' }}>{step}</span>
                      {i < arr.length - 1 && <span className="text-[#C8102E] text-xs">→</span>}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SIMPLE · EFFECTIVE · PRECISE */}
      <section className="py-20 border-t" style={{ background: '#0D0D0D', borderColor: '#2A2A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-10">Why CTEM?</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border" style={{ borderColor: '#2A2A2A' }}>
            {valueProps.map((vp, i) => (
              <FadeIn key={vp.title} delay={i * 0.1}>
                <div className="p-10 border-r last:border-r-0" style={{ borderColor: '#2A2A2A' }}>
                  <h3 className="font-heading font-bold text-3xl text-[#C8102E] mb-5 tracking-widest">{vp.title}</h3>
                  <p className="text-[#A0A0A0] text-sm leading-relaxed">{vp.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step Cycle */}
      <section className="py-20 border-t" style={{ background: '#161616', borderColor: '#2A2A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-10">{t('ctem.cycleTitle')}</h2>
          </FadeIn>
          <div className="space-y-4">
            {cycle.map((step, i) => (
              <FadeIn key={step.number} delay={i * 0.1}>
                <motion.div
                  className="flex gap-6 items-start p-6 border hover:border-[#C8102E]/30 transition-colors"
                  style={{ borderColor: '#2A2A2A', borderRadius: '2px' }}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(200,16,46,0.1)', borderRadius: '2px', border: '1px solid rgba(200,16,46,0.3)' }}
                  >
                    <span className="font-heading font-bold text-sm text-[#C8102E]">{step.number}</span>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-white text-base mb-1">{step.title}</h4>
                    <p className="text-sm text-[#A0A0A0]">{step.description}</p>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 border-t" style={{ background: '#0D0D0D', borderColor: '#2A2A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <FadeIn>
              <div>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-8">Key Benefits</h2>
                <ul className="space-y-4">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-[#A0A0A0]">
                      <CheckCircle className="w-4 h-4 text-[#C8102E] flex-shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div
                className="p-8 relative overflow-hidden"
                style={{ background: 'rgba(200,16,46,0.06)', border: '1px solid rgba(200,16,46,0.2)', borderRadius: '2px' }}
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#C8102E]" />
                <Shield className="w-10 h-10 text-[#C8102E]/30 mb-6" />
                <h3 className="font-heading font-bold text-xl text-white mb-3">Schedule a CTEM Demo</h3>
                <p className="text-[#A0A0A0] text-sm leading-relaxed mb-6">
                  See your real attack surface - exactly as a threat actor sees it - within 24 hours of deployment. No agents required.
                </p>
                <button
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#A50D25] text-white font-semibold text-xs px-5 py-2.5 tracking-wider uppercase transition-colors"
                  style={{ borderRadius: '2px' }}
                >
                  {t('ctem.cta')} <ArrowRight className="w-3.5 h-3.5" />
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
