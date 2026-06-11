import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { REFERENCES } from '../../data/references'
import FadeIn from '../ui/FadeIn'

export default function ReferencesStrip() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <section className="py-24 border-t" style={{ background: '#0D0D0D', borderColor: '#2A2A2A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-3">
                {t('references.heroTag')}
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white leading-tight">
                10+ Years. Proven at Scale.
              </h2>
            </div>
            <button
              onClick={() => navigate('/references')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#C8102E] hover:text-white transition-colors flex-shrink-0"
            >
              View all <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 border" style={{ borderColor: '#2A2A2A' }}>
          {REFERENCES.map((ref, i) => (
            <FadeIn key={ref.id} delay={i * 0.05}>
              <div
                className="group p-6 border-r border-b hover:bg-white/[0.02] transition-colors duration-200 cursor-pointer"
                style={{ borderColor: '#2A2A2A' }}
                onClick={() => navigate('/references')}
              >
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C8102E] mb-3">{ref.sector}</p>

                {ref.clientLogos.length > 0 ? (
                  <div className="flex flex-wrap gap-3 items-center">
                    {ref.clientLogos.map((cl) => (
                      <img
                        key={cl.name}
                        src={cl.logo}
                        alt={cl.name}
                        className="max-h-6 w-auto object-contain transition-all duration-300"
                        style={{ filter: 'grayscale(100%) brightness(0.5)' }}
                        onMouseEnter={(e) => { e.currentTarget.style.filter = 'grayscale(0%) brightness(1)' }}
                        onMouseLeave={(e) => { e.currentTarget.style.filter = 'grayscale(100%) brightness(0.5)' }}
                        onError={(e) => {
                          const img = e.currentTarget
                          img.style.display = 'none'
                          const span = img.nextElementSibling as HTMLElement | null
                          if (span) span.style.display = 'inline'
                        }}
                      />
                    ))}
                    <span className="text-xs font-medium text-[#A0A0A0] group-hover:text-white transition-colors leading-snug" style={{ display: 'none' }}>
                      {ref.clients}
                    </span>
                  </div>
                ) : (
                  <p className="text-sm font-medium text-[#A0A0A0] group-hover:text-white transition-colors leading-snug">
                    {ref.clients}
                  </p>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
