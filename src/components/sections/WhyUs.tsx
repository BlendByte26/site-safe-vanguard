import { useTranslation } from 'react-i18next'
import FadeIn from '../ui/FadeIn'
import { Handshake, Award, Settings2, Building2 } from 'lucide-react'

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Handshake,
  Award,
  Settings2,
  Building2,
}

export default function WhyUs() {
  const { t } = useTranslation()

  const items = t('about.values', { returnObjects: true }) as Array<{
    title: string
    description: string
  }>

  const icons = ['Shield', 'Award', 'Settings2', 'Building2']

  return (
    <section className="py-24 border-t" style={{ background: '#0D0D0D', borderColor: '#2A2A2A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-14">
            <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-3">
              {t('about.valuesTitle')}
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white leading-tight">
              {t('about.valuesTitle')}
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border" style={{ borderColor: '#2A2A2A' }}>
          {items.map((item, i) => {
            const IconComp = ICON_MAP[icons[i]] ?? Building2
            return (
              <FadeIn key={item.title} delay={i * 0.08}>
                <div
                  className="group p-8 border-r last:border-r-0 hover:bg-white/[0.02] transition-colors duration-300"
                  style={{ borderColor: '#2A2A2A' }}
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#C8102E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  <div
                    className="w-10 h-10 flex items-center justify-center mb-5"
                    style={{ background: 'rgba(200,16,46,0.08)', borderRadius: '2px' }}
                  >
                    <IconComp className="w-5 h-5 text-[#C8102E]" />
                  </div>
                  <h3 className="font-heading font-semibold text-base text-white mb-3">{item.title}</h3>
                  <p className="text-xs text-[#666666] leading-relaxed">{item.description}</p>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
