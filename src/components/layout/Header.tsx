import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, Shield } from 'lucide-react'
import i18n from '../../i18n'
import logoHor from '../../assets/logo-hor.png'

const NAV_LINKS = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.services', to: '/services' },
  { key: 'nav.about', to: '/about' },
  { key: 'nav.partners', to: '/partners' },
  { key: 'nav.references', to: '/references' },
  { key: 'nav.contact', to: '/contact' },
]

export default function Header() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [lang, setLang] = useState<'pt' | 'en'>(
    (i18n.language as 'pt' | 'en') || 'pt',
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleLang = () => {
    const next = lang === 'pt' ? 'en' : 'pt'
    i18n.changeLanguage(next)
    setLang(next)
  }

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(13,13,13,0.97)' : 'rgba(13,13,13,0.7)',
        backdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid rgba(200,16,46,0.25)' : '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0" onClick={() => setOpen(false)}>
            <img
              src={logoHor}
              alt="Safe Vanguard"
              className="h-8 lg:h-10 w-auto brightness-0 invert"
              onError={(e) => {
                const el = e.currentTarget as HTMLImageElement
                el.style.display = 'none'
                const fallback = el.nextElementSibling as HTMLElement | null
                if (fallback) fallback.style.display = 'flex'
              }}
            />
            <span
              className="hidden items-center gap-1.5 font-heading font-bold text-xl text-white"
              aria-hidden="true"
            >
              <Shield className="w-6 h-6 text-[#C8102E]" />
              <span>Safe <span className="text-[#C8102E]">Vanguard</span></span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map(({ key, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 text-xs font-semibold tracking-[0.06em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#C8102E]'
                      : 'text-[#A0A0A0] hover:text-white'
                  }`
                }
              >
                {t(key)}
              </NavLink>
            ))}
          </nav>

          {/* Right: lang toggle + CTA + hamburger */}
          <div className="flex items-center gap-3">
            {/* Language toggle */}
            <button
              onClick={toggleLang}
              className="hidden sm:flex items-center gap-1 text-[10px] font-semibold tracking-widest border px-2.5 py-1 transition-colors"
              style={{ borderColor: '#333', borderRadius: '2px', color: '#666' }}
              aria-label="Toggle language"
            >
              <span style={{ color: lang === 'pt' ? '#fff' : '#555' }}>PT</span>
              <span style={{ color: '#444' }}>|</span>
              <span style={{ color: lang === 'en' ? '#fff' : '#555' }}>EN</span>
            </button>

            {/* CTA */}
            <button
              onClick={() => navigate('/contact')}
              className="hidden sm:inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#A50D25] text-white text-xs font-semibold tracking-[0.1em] uppercase px-4 py-2 transition-colors"
              style={{ borderRadius: '2px' }}
            >
              {t('nav.requestAssessment')}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 text-[#A0A0A0] hover:text-white transition-colors"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          open ? 'max-h-screen' : 'max-h-0'
        }`}
        style={{ borderTop: open ? '1px solid #1F1F1F' : 'none', background: '#0D0D0D' }}
      >
        <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-0.5">
          {NAV_LINKS.map(({ key, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#C8102E] bg-white/[0.04]'
                    : 'text-[#A0A0A0] hover:text-white hover:bg-white/[0.03]'
                }`
              }
              style={{ borderRadius: '2px' }}
            >
              {t(key)}
            </NavLink>
          ))}
          <div className="pt-4 mt-2 border-t flex items-center justify-between" style={{ borderColor: '#1F1F1F' }}>
            <button
              onClick={toggleLang}
              className="text-[10px] font-semibold tracking-widest border px-3 py-1.5 transition-colors"
              style={{ borderColor: '#333', borderRadius: '2px', color: '#666' }}
            >
              <span style={{ color: lang === 'pt' ? '#fff' : '#555' }}>PT</span>
              <span className="mx-1" style={{ color: '#444' }}>|</span>
              <span style={{ color: lang === 'en' ? '#fff' : '#555' }}>EN</span>
            </button>
            <button
              onClick={() => { navigate('/contact'); setOpen(false) }}
              className="bg-[#C8102E] hover:bg-[#A50D25] text-white text-xs font-semibold tracking-[0.1em] uppercase px-4 py-2 transition-colors"
              style={{ borderRadius: '2px' }}
            >
              {t('nav.requestAssessment')}
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
