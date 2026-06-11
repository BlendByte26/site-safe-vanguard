import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Activity } from 'lucide-react'
import FadeIn from '../ui/FadeIn'

export default function CTEMSection() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const valueProps = t('ctem.valueProps', { returnObjects: true }) as Array<{
    title: string
    description: string
  }>

  const cycle = t('ctem.cycle', { returnObjects: true }) as Array<{
    number: string
    title: string
    description: string
  }>

  const benefits = t('ctem.benefits', { returnObjects: true }) as string[]

  return (
    <section className="py-24 border-t" style={{ background: '#0D0D0D', borderColor: '#2A2A2A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <FadeIn>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-3">
                {t('ctem.sectionTag')}
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-2">
                {t('ctem.sectionTitle')}
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase border border-[#C8102E]/30 text-[#C8102E] px-2.5 py-1">
                <Activity className="w-3 h-3" />
                {t('ctem.poweredBy')}
              </span>
            </div>
            <p className="text-[#A0A0A0] text-base leading-relaxed max-w-md">{t('ctem.intro')}</p>
          </div>
        </FadeIn>

        {/* SIMPLE · EFFECTIVE · PRECISE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border mb-16" style={{ borderColor: '#2A2A2A' }}>
          {valueProps.map((vp, i) => (
            <FadeIn key={vp.title} delay={i * 0.1}>
              <div className="p-8 border-r last:border-r-0" style={{ borderColor: '#2A2A2A' }}>
                <h3 className="font-heading font-bold text-2xl text-[#C8102E] mb-4 tracking-widest">
                  {vp.title}
                </h3>
                <p className="text-sm text-[#A0A0A0] leading-relaxed">{vp.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* 5-Step Cycle */}
        <FadeIn>
          <div className="mb-8">
            <h3 className="font-heading font-semibold text-lg text-white mb-8 uppercase tracking-widest text-sm">
              {t('ctem.cycleTitle')}
            </h3>
          </div>
        </FadeIn>

        <div className="relative mb-16">
          {/* Horizontal connector line */}
          <div
            className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #C8102E40, #C8102E40, transparent)' }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-0 border" style={{ borderColor: '#2A2A2A' }}>
            {cycle.map((step, i) => (
              <FadeIn key={step.number} delay={0.1 + i * 0.1}>
                <motion.div
                  className="p-6 border-r last:border-r-0 group"
                  style={{ borderColor: '#2A2A2A' }}
                  initial={{ opacity: 0.7 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <div
                    className="w-12 h-12 flex items-center justify-center border border-[#C8102E]/30 group-hover:border-[#C8102E] group-hover:bg-[#C8102E]/10 transition-all duration-300 mb-4"
                    style={{ borderRadius: '2px' }}
                  >
                    <span className="font-heading font-bold text-sm text-[#C8102E]">{step.number}</span>
                  </div>
                  <h4 className="font-heading font-semibold text-sm text-white mb-2 leading-snug">{step.title}</h4>
                  <p className="text-xs text-[#666666] leading-relaxed">{step.description}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>

          {/* Cycle arrow back */}
          <div className="flex justify-center mt-3">
            <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#666666]">
              <div className="w-8 h-px" style={{ background: '#C8102E40' }} />
              <span>CTEM Cycle - continuous</span>
              <div className="w-8 h-px" style={{ background: '#C8102E40' }} />
            </div>
          </div>
        </div>

        {/* Benefits + CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <FadeIn>
            <div>
              <h3 className="font-heading font-semibold text-sm uppercase tracking-widest text-[#A0A0A0] mb-5">
                Key Benefits
              </h3>
              <ul className="space-y-3">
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
              className="p-8 border border-[#C8102E]/20 relative overflow-hidden"
              style={{ background: 'rgba(200,16,46,0.04)', borderRadius: '2px' }}
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-[#C8102E]" />
              <p className="text-[#A0A0A0] text-sm leading-relaxed mb-6">
                Schedule a CTEM demo and see your real attack surface - exactly as a threat actor sees it - in under 24 hours.
              </p>
              <button
                onClick={() => navigate('/services/ctem')}
                className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#A50D25] text-white font-semibold text-xs px-5 py-2.5 tracking-wider uppercase transition-colors duration-150 mr-4"
                style={{ borderRadius: '2px' }}
              >
                {t('ctem.cta')} <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => navigate('/services/ctem')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#C8102E] hover:text-white transition-colors"
              >
                {t('ctem.learnMore')} <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
