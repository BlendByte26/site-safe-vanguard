import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

export default function TrustBar() {
  const { t } = useTranslation()
  const frameworks = t('trustBar.frameworks', { returnObjects: true }) as string[]

  return (
    <section
      id="trust"
      className="border-y py-8"
      style={{ background: '#161616', borderColor: '#2A2A2A' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8"
        >
          {/* Experience stat */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="w-1 h-8 bg-[#C8102E]" />
            <span className="font-heading font-bold text-white text-sm tracking-wide">
              {t('trustBar.experience')}
            </span>
          </div>

          <div className="hidden sm:block w-px h-8 flex-shrink-0" style={{ background: '#2A2A2A' }} />

          {/* Frameworks */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {frameworks.map((fw) => (
              <div key={fw} className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#C8102E] flex-shrink-0" />
                <span className="text-xs font-semibold text-[#A0A0A0] tracking-wider">{fw}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
