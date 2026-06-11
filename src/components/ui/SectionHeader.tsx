interface SectionHeaderProps {
  tag?: string
  title: string
  subtitle?: string
  center?: boolean
  light?: boolean
}

export default function SectionHeader({
  tag,
  title,
  subtitle,
  center = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`${center ? 'text-center' : 'text-left'} mb-12`}>
      {tag && (
        <span
          className={`inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-3 ${
            light ? 'text-red-300' : 'text-brand-red'
          }`}
        >
          {tag}
        </span>
      )}
      <h2
        className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight text-balance ${
          light ? 'text-white' : 'text-dark'
        }`}
        style={{ whiteSpace: 'pre-line' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg leading-relaxed max-w-2xl ${
            center ? 'mx-auto' : ''
          } ${light ? 'text-gray-300' : 'text-gray-600'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
