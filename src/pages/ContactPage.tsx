import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import WaveBackground from '../components/ui/WaveBackground'

export default function ContactPage() {
  const { t } = useTranslation()

  return (
    <>
      <Helmet>
        <title>Contact - Safe Vanguard</title>
        <meta name="description" content={t('contact.heroSub')} />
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
              {t('contact.heroTag')}
            </span>
            <h1
              className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-5"
              style={{ whiteSpace: 'pre-line' }}
            >
              {t('contact.heroTitle')}
            </h1>
            <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">{t('contact.heroSub')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-20 border-t" style={{ background: '#161616', borderColor: '#2A2A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

            {/* CRM iframe */}
            <div className="lg:col-span-3">
              <FadeIn>
                <h2 className="font-heading font-bold text-2xl text-white mb-8">{t('contact.formTitle')}</h2>
                <div
                  className="border overflow-hidden"
                  style={{ borderColor: '#2A2A2A', borderRadius: '2px' }}
                >
                  <iframe
                    width="600"
                    height="600"
                    src="https://crm.grupoinveste.pt/forms/wtl/be3f1323aecc97823cc7c2e046545305"
                    frameBorder={0}
                    allowFullScreen
                    title="Contact form"
                    className="w-full"
                    style={{ maxWidth: '100%', display: 'block' }}
                  />
                </div>
              </FadeIn>
            </div>

            {/* Contact info */}
            <div className="lg:col-span-2">
              <FadeIn delay={0.15}>

                {/* Direct contacts */}
                <div
                  className="p-6 border mb-5"
                  style={{ background: '#1A1A1A', borderColor: '#2A2A2A', borderRadius: '2px' }}
                >
                  <h3 className="font-heading font-semibold text-xs uppercase tracking-widest text-[#666666] mb-6">
                    {t('contact.infoTitle')}
                  </h3>
                  <div className="space-y-4">
                    <a
                      href={`mailto:${t('contact.email')}`}
                      className="flex items-center gap-3 text-sm text-[#A0A0A0] hover:text-[#C8102E] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#C8102E] flex-shrink-0" />
                      {t('contact.email')}
                    </a>
                    <a
                      href={`tel:${t('contact.phone').replace(/\s/g, '')}`}
                      className="flex items-center gap-3 text-sm text-[#A0A0A0] hover:text-[#C8102E] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#C8102E] flex-shrink-0" />
                      {t('contact.phone')}
                    </a>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 mt-0.5 text-[#C8102E] flex-shrink-0" />
                      <a
                        href="https://www.google.pt/maps/place/Campo+Grande+28,+1700-053+Lisboa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#A0A0A0] hover:text-white transition-colors whitespace-pre-line"
                      >
                        {t('contact.address')}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-[#C8102E] flex-shrink-0" />
                      <span className="text-sm text-[#A0A0A0]">{t('contact.hours')}</span>
                    </div>
                  </div>
                </div>

                {/* Map embed */}
                <div
                  className="overflow-hidden border"
                  style={{ borderColor: '#2A2A2A', borderRadius: '2px' }}
                >
                  <iframe
                    title={t('contact.mapTitle')}
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3112.9074882628386!2d-9.150298800000002!3d38.7496476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd193300da08ac9d%3A0xcc4ca529ccd9ae7!2sCampo%20Grande%2028%2C%201700-053%20Lisboa!5e0!3m2!1spt!2spt!4v1700000000000"
                    width="100%"
                    height="220"
                    style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
