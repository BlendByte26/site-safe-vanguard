import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import FadeIn from '../ui/FadeIn'

export default function PillarsSection() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const items = t('pillars.items', { returnObjects: true }) as Array<{
    number: string
    title: string
    subtitle: string
    description: string
  }>

  return (
    <section className="py-24" style={{ background: '#0D0D0D' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-3">
              {t('pillars.sectionTag')}
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-3">
              {t('pillars.sectionTitle')}
            </h2>
            <p className="text-[#A0A0A0] text-lg max-w-2xl">{t('pillars.sectionSub')}</p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border" style={{ borderColor: '#2A2A2A' }}>
          {items.map((item, i) => (
            <FadeIn key={item.number} delay={i * 0.1}>
              <motion.div
                className="group relative p-8 lg:p-10 cursor-pointer border-r last:border-r-0 border-b lg:border-b-0 hover:bg-white/[0.02] transition-colors duration-300"
                style={{ borderColor: '#2A2A2A' }}
                onClick={() => navigate('/services')}
                whileHover={{ scale: 1 }}
              >
                {/* Red top border on hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#C8102E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div className="flex items-baseline gap-3 mb-6">
                  <span className="font-heading font-bold text-4xl text-[#C8102E] leading-none">
                    {item.number}
                  </span>
                  <span className="text-[#2A2A2A] font-bold text-4xl leading-none">|</span>
                </div>

                <h3 className="font-heading font-bold text-xl text-white mb-1">{item.title}</h3>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#C8102E] mb-4">{item.subtitle}</p>
                <p className="text-sm text-[#A0A0A0] leading-relaxed mb-6">{item.description}</p>

                <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#C8102E] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  {t('services.learnMore')} <ArrowRight className="w-3 h-3" />
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
