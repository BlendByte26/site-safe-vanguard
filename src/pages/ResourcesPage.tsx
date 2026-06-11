import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Calendar, Tag } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import CtaBand from '../components/sections/CtaBand'

export default function ResourcesPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const posts = t('resources.posts', { returnObjects: true }) as Array<{
    slug: string
    title: string
    date: string
    category: string
    excerpt: string
  }>

  const categories = t('resources.categories', { returnObjects: true }) as string[]

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <>
      <Helmet>
        <title>Resources - Safe Vanguard</title>
        <meta name="description" content={t('resources.heroSub')} />
      </Helmet>

      {/* Hero */}
      <section className="pt-32 pb-20 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(200,16,46,0.15) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-brand-red mb-4">
              {t('resources.heroTag')}
            </span>
            <h1
              className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-5 leading-tight"
              style={{ whiteSpace: 'pre-line' }}
            >
              {t('resources.heroTitle')}
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">{t('resources.heroSub')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Posts */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category filter (static UI) */}
          <FadeIn>
            <div className="flex flex-wrap gap-2 mb-10">
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  className={`text-sm font-medium px-4 py-2 rounded-full border transition-colors ${
                    i === 0
                      ? 'bg-brand-red text-white border-brand-red'
                      : 'border-gray-200 text-gray-600 hover:border-brand-red hover:text-brand-red'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <FadeIn key={post.slug} delay={i * 0.08}>
                <article className="group h-full flex flex-col bg-gray-subtle rounded-2xl overflow-hidden border border-transparent hover:border-brand-red/20 hover:shadow-lg transition-all duration-300 cursor-pointer" onClick={() => navigate('/resources')}>
                  {/* Placeholder image */}
                  <div className="aspect-[16/9] bg-gradient-to-br from-dark to-gray-800 flex items-center justify-center relative overflow-hidden">
                    <div
                      className="absolute inset-0"
                      style={{ background: 'radial-gradient(ellipse at center, rgba(200,16,46,0.3), transparent 70%)' }}
                    />
                    <span className="relative z-10 font-heading font-bold text-5xl text-white/10 select-none">
                      {post.category.charAt(0)}
                    </span>
                  </div>

                  <div className="flex flex-col flex-1 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-red bg-red-50 px-2.5 py-1 rounded-full">
                        <Tag className="w-3 h-3" />
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <Calendar className="w-3 h-3" />
                        {formatDate(post.date)}
                      </span>
                    </div>

                    <h2 className="font-heading font-semibold text-lg text-dark leading-snug mb-3 group-hover:text-brand-red transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-gray-500 leading-relaxed flex-1">{post.excerpt}</p>

                    <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-brand-red">
                      {t('resources.readMore')} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
