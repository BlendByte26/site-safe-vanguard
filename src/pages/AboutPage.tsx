import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { Shield, Target, Award, Users } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import CtaBand from '../components/sections/CtaBand'
import WaveBackground from '../components/ui/WaveBackground'

const VALUE_ICONS = [Shield, Target, Award, Users]

export default function AboutPage() {
  const { t } = useTranslation()

  const values = t('about.values', { returnObjects: true }) as Array<{ title: string; description: string }>

  return (
    <>
      <Helmet>
        <title>About - Safe Vanguard</title>
        <meta name="description" content={t('about.heroSub')} />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: '#0D0D0D' }}>
        <WaveBackground opacity={0.7} />
        <div className="absolute inset-0 bg-grid-dark" />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(200,16,46,0.15) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-4">
              {t('about.heroTag')}
            </span>
            <h1
              className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-5"
              style={{ whiteSpace: 'pre-line' }}
            >
              {t('about.heroTitle')}
            </h1>
            <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">{t('about.heroSub')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 border-t" style={{ background: '#161616', borderColor: '#2A2A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <FadeIn>
              <div>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-6">{t('about.storyTitle')}</h2>
                <p className="text-[#A0A0A0] leading-relaxed whitespace-pre-line">{t('about.storyText')}</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-6">{t('about.missionTitle')}</h2>
                <p className="text-[#A0A0A0] leading-relaxed">{t('about.missionText')}</p>

                <div
                  className="mt-8 p-6 border relative overflow-hidden"
                  style={{ background: 'rgba(200,16,46,0.06)', borderColor: 'rgba(200,16,46,0.2)', borderRadius: '2px' }}
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#C8102E]" />
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C8102E] mb-2">{t('about.poweredBy')}</p>
                  <p className="text-sm text-[#A0A0A0] leading-relaxed">{t('about.quantumbridge')}</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 border-t" style={{ background: '#0D0D0D', borderColor: '#2A2A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-10">{t('about.valuesTitle')}</h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border" style={{ borderColor: '#2A2A2A' }}>
            {values.map((value, i) => {
              const IconComp = VALUE_ICONS[i % VALUE_ICONS.length]
              return (
                <FadeIn key={value.title} delay={i * 0.1}>
                  <div
                    className="group p-8 border-r last:border-r-0 relative overflow-hidden hover:bg-white/[0.02] transition-colors"
                    style={{ borderColor: '#2A2A2A' }}
                  >
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#C8102E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                    <div
                      className="w-10 h-10 flex items-center justify-center mb-5"
                      style={{ background: 'rgba(200,16,46,0.08)', borderRadius: '2px' }}
                    >
                      <IconComp className="w-5 h-5 text-[#C8102E]" />
                    </div>
                    <h3 className="font-heading font-bold text-base text-white mb-3">{value.title}</h3>
                    <p className="text-sm text-[#666666] leading-relaxed">{value.description}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
