import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie } from 'lucide-react'

const STORAGE_KEY = 'sv_cookie_consent'

export default function CookieBanner() {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY)
    if (!consent) {
      // Small delay so it doesn't fight with page load animation
      const timer = setTimeout(() => setVisible(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, 'declined')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50"
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-5">
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center">
                <Cookie className="w-5 h-5 text-brand-red" />
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {t('cookie.message')}{' '}
                <a href="/cookies" className="text-brand-red hover:underline font-medium">
                  {t('cookie.policyLink')}
                </a>
                .
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={accept}
                className="flex-1 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold py-2.5 rounded-xl transition-colors"
              >
                {t('cookie.accept')}
              </button>
              <button
                onClick={decline}
                className="flex-1 border border-gray-200 hover:border-gray-300 text-gray-600 hover:text-dark text-sm font-semibold py-2.5 rounded-xl transition-colors"
              >
                {t('cookie.decline')}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
