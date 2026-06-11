import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Shield, Mail, Phone, MapPin, Facebook, Linkedin } from 'lucide-react'
import logoHor from '../../assets/logo-hor.png'

const QUICK_LINKS = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.services', to: '/services' },
  { key: 'nav.about', to: '/about' },
  { key: 'nav.partners', to: '/partners' },
  { key: 'nav.references', to: '/references' },
  { key: 'nav.contact', to: '/contact' },
]

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer style={{ background: '#0D0D0D', color: '#fff', borderTop: '1px solid #1F1F1F' }}>
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center mb-4">
              <img
                src={logoHor}
                alt="Safe Vanguard"
                className="h-8 w-auto brightness-0 invert"
                onError={(e) => {
                  const el = e.currentTarget as HTMLImageElement
                  el.style.display = 'none'
                  const fallback = el.nextElementSibling as HTMLElement | null
                  if (fallback) fallback.style.display = 'flex'
                }}
              />
              <span
                className="hidden items-center gap-1.5 font-heading font-bold text-lg text-white"
                aria-hidden="true"
              >
                <Shield className="w-5 h-5 text-[#C8102E]" />
                Safe <span className="text-[#C8102E]">Vanguard</span>
              </span>
            </Link>
            <p className="text-[#C8102E] font-semibold text-sm mb-3">{t('footer.tagline')}</p>
            <p className="text-[#666666] text-sm leading-relaxed">{t('footer.description')}</p>
            <p className="text-[#444444] text-xs mt-3">{t('footer.poweredBy')}</p>

            {/* Social */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.facebook.com/safevanguard"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center transition-colors hover:bg-[#C8102E]"
                style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/safe-vanguard"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center transition-colors hover:bg-[#C8102E]"
                style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading font-semibold text-xs uppercase tracking-widest text-[#444444] mb-5">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map(({ key, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-[#666666] hover:text-white text-sm transition-colors"
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div>
            <h3 className="font-heading font-semibold text-xs uppercase tracking-widest text-[#444444] mb-5">
              {t('footer.servicesLabel')}
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Security Design & Implementation', to: '/services' },
                { label: 'CTEM - UltraRed', to: '/services/ctem' },
                { label: 'Data Security - Fortanix', to: '/services/data-security' },
                { label: 'Blockchain & Identity', to: '/services/blockchain' },
                { label: 'Security Consulting', to: '/services' },
              ].map((s) => (
                <li key={s.label}>
                  <Link to={s.to} className="text-[#666666] hover:text-white transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-xs uppercase tracking-widest text-[#444444] mb-5">
              {t('contact.infoTitle')}
            </h3>
            <div className="space-y-3">
              <a
                href={`mailto:${t('contact.email')}`}
                className="flex items-center gap-2 text-sm text-[#666666] hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#C8102E] flex-shrink-0" />
                {t('contact.email')}
              </a>
              <a
                href={`tel:${t('contact.phone').replace(/\s/g, '')}`}
                className="flex items-center gap-2 text-sm text-[#666666] hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C8102E] flex-shrink-0" />
                {t('contact.phone')}
              </a>
              <a
                href="https://www.google.pt/maps/place/Campo+Grande+28,+1700-053+Lisboa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-sm text-[#666666] hover:text-white transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C8102E] flex-shrink-0 mt-0.5" />
                <span className="whitespace-pre-line">{t('contact.address')}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid #1A1A1A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-[#444444] text-center sm:text-left">
          <span>{t('footer.copyright')}</span>
        </div>
      </div>
    </footer>
  )
}
