import { useTranslation } from 'react-i18next'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Stats() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const items = t('stats.items', { returnObjects: true }) as Array<{
    value: string
    label: string
  }>

  return (
    <section
      className="py-20 border-t border-b"
      style={{ background: 'rgba(139,26,26,0.85)', borderColor: '#6B1414' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}
        >
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 border-r last:border-r-0 text-center"
              style={{ borderColor: 'rgba(255,255,255,0.08)' }}
            >
              <div className="font-heading font-bold text-4xl sm:text-5xl text-white mb-3 leading-none">
                {item.value}
              </div>
              <p className="text-xs text-red-200/70 leading-relaxed max-w-[160px] mx-auto uppercase tracking-wider">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
