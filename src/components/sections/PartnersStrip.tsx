import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PARTNERS } from '../../data/partners'
import FadeIn from '../ui/FadeIn'

export default function PartnersStrip() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <section className="py-20 border-t" style={{ background: '#161616', borderColor: '#2A2A2A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-4">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-3">
                {t('partners.heroTag')}
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white leading-tight">
                Technology Partners
              </h2>
            </div>
            <button
              onClick={() => navigate('/partners')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#C8102E] hover:text-white transition-colors flex-shrink-0"
            >
              View all partners <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </FadeIn>

        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-0 border" style={{ borderColor: '#2A2A2A' }}>
          {PARTNERS.map((partner, i) => (
            <FadeIn key={partner.name} delay={i * 0.04}>
              <div
                className="group flex items-center justify-center p-5 border-r border-b cursor-pointer transition-all duration-300 hover:bg-white/[0.04]"
                style={{ borderColor: '#2A2A2A', minHeight: '80px' }}
                onClick={() => navigate('/partners')}
                title={partner.name}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-7 w-auto object-contain transition-all duration-300"
                  style={{ filter: 'grayscale(100%) brightness(0.4)', opacity: 1 }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.filter = 'grayscale(0%) brightness(1)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.filter = 'grayscale(100%) brightness(0.4)'
                  }}
                  onError={(e) => {
                    const img = e.currentTarget
                    img.style.display = 'none'
                    const span = img.nextElementSibling as HTMLElement | null
                    if (span) span.style.display = 'block'
                  }}
                />
                <span
                  className="text-xs font-semibold text-[#444444] group-hover:text-[#A0A0A0] transition-colors text-center leading-snug"
                  style={{ display: 'none' }}
                >
                  {partner.name}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
