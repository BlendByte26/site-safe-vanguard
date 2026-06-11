import { motion } from 'framer-motion'

const WAVE_PATHS = [
  'M-100,500 C150,420 350,300 600,350 C850,400 1000,250 1300,180 C1550,120 1750,200 2000,100',
  'M-100,580 C200,490 400,370 650,410 C900,450 1050,300 1350,230 C1600,165 1800,240 2000,150',
  'M-100,440 C100,360 300,240 550,290 C800,340 950,200 1250,140 C1500,85 1700,165 2000,70',
  'M-100,650 C250,560 450,440 700,475 C950,510 1100,360 1400,290 C1650,225 1850,300 2000,210',
  'M-100,380 C50,300 250,190 500,235 C750,280 900,145 1200,90 C1450,40 1650,120 2000,30',
  'M-100,720 C300,625 500,505 750,535 C1000,565 1150,415 1450,345 C1700,280 1900,355 2000,270',
  'M-100,320 C0,245 200,140 450,185 C700,230 850,100 1150,50 C1400,5 1600,80 2000,-10',
  'M-100,790 C350,690 550,570 800,595 C1050,620 1200,470 1500,400 C1750,335 1950,410 2000,330',
]

interface WaveBackgroundProps {
  className?: string
  opacity?: number
}

export default function WaveBackground({ className = '', opacity = 1 }: WaveBackgroundProps) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1920 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        style={{ opacity }}
      >
        {WAVE_PATHS.map((d, i) => {
          const baseOpacity = 0.55 - i * 0.05
          const duration = 1.8 + i * 0.18
          const delay = i * 0.12

          return (
            <motion.path
              key={i}
              d={d}
              stroke="#CC1A1A"
              strokeWidth={i < 3 ? '1.2' : '0.8'}
              fill="none"
              strokeOpacity={baseOpacity}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: baseOpacity }}
              transition={{
                pathLength: { duration, delay, ease: 'easeOut' },
                opacity: { duration: 0.3, delay },
              }}
            />
          )
        })}
      </svg>
    </div>
  )
}
