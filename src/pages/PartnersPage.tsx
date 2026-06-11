import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { PARTNERS, PARTNER_CATEGORIES, type PartnerCategory } from '../data/partners'
import FadeIn from '../components/ui/FadeIn'
import CtaBand from '../components/sections/CtaBand'
import WaveBackground from '../components/ui/WaveBackground'

export default function PartnersPage() {
  const { t } = useTranslation()
  const [active, setActive] = useState<PartnerCategory | 'All'>('All')

  const filtered = active === 'All' ? PARTNERS : PARTNERS.filter((p) => p.category === active)

  return (
    <>
      <Helmet>
        <title>Technology Partners - Safe Vanguard</title>
        <meta name="description" content={t('partners.heroSub')} />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: '#0D0D0D' }}>
        <WaveBackground opacity={0.6} />
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-4">
              {t('partners.heroTag')}
            </span>
            <h1
              className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-5"
              style={{ whiteSpace: 'pre-line' }}
            >
              {t('partners.heroTitle')}
            </h1>
            <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">{t('partners.heroSub')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Partners grid */}
      <section className="py-20 border-t" style={{ background: '#161616', borderColor: '#2A2A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Category filter */}
          <FadeIn>
            <div className="flex flex-wrap gap-2 mb-10">
              {(['All', ...PARTNER_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className="text-xs font-semibold tracking-wider uppercase px-4 py-2 border transition-colors duration-150"
                  style={{
                    borderRadius: '2px',
                    borderColor: active === cat ? '#C8102E' : '#2A2A2A',
                    background: active === cat ? 'rgba(200,16,46,0.1)' : 'transparent',
                    color: active === cat ? '#C8102E' : '#666666',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border"
            style={{ borderColor: '#2A2A2A' }}
          >
            {filtered.map((partner, i) => (
              <motion.div
                key={partner.name}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="group p-8 border-r border-b hover:bg-white/[0.03] transition-all duration-300 cursor-default relative overflow-hidden"
                style={{ borderColor: '#2A2A2A' }}
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#C8102E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C8102E] mb-4">{partner.category}</p>
                <div className="mb-4 h-10 flex items-center">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-8 w-auto object-contain"
                    style={{ filter: 'grayscale(100%) brightness(0.5)', transition: 'filter 0.3s' }}
                    onMouseEnter={(e) => { e.currentTarget.style.filter = 'grayscale(0%) brightness(1)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.filter = 'grayscale(100%) brightness(0.5)' }}
                    onError={(e) => {
                      const img = e.currentTarget
                      img.style.display = 'none'
                      const span = img.nextElementSibling as HTMLElement | null
                      if (span) span.style.display = 'block'
                    }}
                  />
                  <h3
                    className="font-heading font-bold text-lg text-white"
                    style={{ display: 'none' }}
                  >
                    {partner.name}
                  </h3>
                </div>
                <p className="text-xs text-[#666666] leading-relaxed">{partner.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
