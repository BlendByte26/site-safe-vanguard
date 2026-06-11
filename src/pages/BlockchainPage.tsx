import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { CheckCircle } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import CtaBand from '../components/sections/CtaBand'
import WaveBackground from '../components/ui/WaveBackground'

export default function BlockchainPage() {
  const { t } = useTranslation()

  const useCases = t('blockchain.useCases', { returnObjects: true }) as Array<{
    title: string
    industries: string
    description: string
    functionalities: string[]
    advantages: string[]
  }>

  return (
    <>
      <Helmet>
        <title>Blockchain & Digital Identity - Safe Vanguard</title>
        <meta name="description" content={t('blockchain.intro')} />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: '#0D0D0D' }}>
        <WaveBackground opacity={0.6} />
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C8102E] block mb-4">
                {t('blockchain.sectionTag')}
              </span>
              <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-5">
                {t('blockchain.sectionTitle')}
              </h1>
              <p className="text-[#A0A0A0] text-lg leading-relaxed">{t('blockchain.intro')}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 border-t" style={{ background: '#161616', borderColor: '#2A2A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border" style={{ borderColor: '#2A2A2A' }}>
            {useCases.map((uc, i) => (
              <FadeIn key={uc.title} delay={i * 0.1}>
                <div
                  className="p-8 border-r border-b hover:bg-white/[0.02] transition-colors"
                  style={{ borderColor: '#2A2A2A' }}
                >
                  <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C8102E] mb-2">{uc.industries}</p>
                  <h3 className="font-heading font-bold text-xl text-white mb-3">{uc.title}</h3>
                  <p className="text-sm text-[#A0A0A0] leading-relaxed mb-6">{uc.description}</p>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#666666] mb-3">Functionalities</h4>
                      <ul className="space-y-2">
                        {uc.functionalities.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-xs text-[#A0A0A0]">
                            <div className="w-1 h-1 bg-[#C8102E] rounded-full mt-1.5 flex-shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#666666] mb-3">Advantages</h4>
                      <ul className="space-y-2">
                        {uc.advantages.map((a) => (
                          <li key={a} className="flex items-start gap-2 text-xs text-[#A0A0A0]">
                            <CheckCircle className="w-3 h-3 text-[#C8102E] flex-shrink-0 mt-0.5" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
