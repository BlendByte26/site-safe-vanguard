import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Shield } from 'lucide-react'
import WaveBackground from '../ui/WaveBackground'

export default function Hero() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden" style={{ background: '#0D0D0D' }}>
      {/* Animated red waves */}
      <WaveBackground opacity={0.9} />

      {/* Very subtle grid */}
      <div className="absolute inset-0 bg-grid-dark pointer-events-none" />

      {/* Dark radial gradient - top left */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 70% at 30% -10%, rgba(139,26,26,0.18) 0%, transparent 65%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">

        {/* Experience badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 border border-[#C8102E]/30 text-[#A0A0A0] text-xs font-medium tracking-[0.18em] uppercase px-3 py-1.5">
            <Shield className="w-3 h-3 text-[#C8102E]" />
            {t('hero.badge')}
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white leading-[1.05] tracking-tight mb-5 max-w-4xl"
          style={{ whiteSpace: 'pre-line' }}
        >
          {t('hero.headline')}
        </motion.h1>

        {/* Subheadline - in red */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.48 }}
          className="font-heading font-semibold text-xl sm:text-2xl text-[#C8102E] mb-5 tracking-tight"
        >
          {t('hero.subheadline')}
        </motion.p>

        {/* Body */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed max-w-2xl mb-12"
        >
          {t('hero.body')}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.72 }}
          className="flex flex-wrap gap-4"
        >
          <button
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#A50D25] text-white font-semibold text-sm px-6 py-3 tracking-wide transition-colors duration-150"
            style={{ borderRadius: '2px' }}
          >
            {t('hero.cta1')}
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate('/services')}
            className="inline-flex items-center gap-2 border border-white/20 hover:border-white/50 text-white font-semibold text-sm px-6 py-3 tracking-wide transition-colors duration-150 hover:bg-white/5"
            style={{ borderRadius: '2px' }}
          >
            {t('hero.cta2')}
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#trust"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#666666] hover:text-[#A0A0A0] transition-colors"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase">{t('hero.scrollHint')}</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.a>
    </section>
  )
}
