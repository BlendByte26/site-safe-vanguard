import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Shield, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-4">
      <div className="text-center">
        <div className="relative inline-block mb-8">
          <Shield className="w-32 h-32 text-brand-red/20" strokeWidth={0.5} />
          <span className="absolute inset-0 flex items-center justify-center font-heading font-bold text-5xl text-white">
            {t('notFound.title')}
          </span>
        </div>
        <h1 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-3">
          {t('notFound.sub')}
        </h1>
        <p className="text-gray-400 mb-8 max-w-sm mx-auto">{t('notFound.message')}</p>
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> {t('notFound.back')}
        </button>
      </div>
    </div>
  )
}
