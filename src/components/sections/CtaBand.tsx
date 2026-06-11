import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import WaveBackground from '../ui/WaveBackground'

export default function CtaBand() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <section className="py-24 border-t" style={{ background: '#8B1A1A', borderColor: '#6B1414' }}>
      <div className="relative overflow-hidden">
        <WaveBackground opacity={0.3} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4 leading-tight">
              {t('cta.title')}
            </h2>
            <p className="text-red-200/80 text-lg mb-10 max-w-xl mx-auto">{t('cta.sub')}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 bg-white hover:bg-white/90 text-[#8B1A1A] font-semibold text-sm px-7 py-3 tracking-wider uppercase transition-colors duration-150"
                style={{ borderRadius: '2px' }}
              >
                {t('cta.btn1')} <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 border border-white/30 hover:border-white/60 text-white font-semibold text-sm px-7 py-3 tracking-wider uppercase transition-colors duration-150 hover:bg-white/10"
                style={{ borderRadius: '2px' }}
              >
                {t('cta.btn2')}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
