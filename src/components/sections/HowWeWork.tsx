import { useTranslation } from 'react-i18next'
import FadeIn from '../ui/FadeIn'
import SectionHeader from '../ui/SectionHeader'

export default function HowWeWork() {
  const { t } = useTranslation()

  const steps = t('process.steps', { returnObjects: true }) as Array<{
    number: string
    title: string
    description: string
  }>

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            tag={t('process.sectionTag')}
            title={t('process.sectionTitle')}
            subtitle={t('process.sectionSub')}
          />
        </FadeIn>

        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-brand-red/30 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <FadeIn key={step.number} delay={i * 0.1}>
                <div className="flex flex-col items-center text-center group">
                  {/* Number circle */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-full border-2 border-brand-red/30 bg-white flex items-center justify-center group-hover:border-brand-red group-hover:bg-brand-red transition-all duration-300 shadow-sm">
                      <span className="font-heading font-bold text-lg text-brand-red group-hover:text-white transition-colors duration-300">
                        {step.number}
                      </span>
                    </div>
                    <div className="absolute -inset-2 rounded-full border border-brand-red/10 group-hover:border-brand-red/20 transition-colors duration-300" />
                  </div>

                  <h3 className="font-heading font-semibold text-xl text-dark mb-3">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
