import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import Hero from '../components/sections/Hero'
import TrustBar from '../components/sections/TrustBar'
import PillarsSection from '../components/sections/PillarsSection'
import ServicesOverview from '../components/sections/ServicesOverview'
import CTEMSection from '../components/sections/CTEMSection'
import DataSecuritySection from '../components/sections/DataSecuritySection'
import ReferencesStrip from '../components/sections/ReferencesStrip'
import PartnersStrip from '../components/sections/PartnersStrip'
import Stats from '../components/sections/Stats'
import CtaBand from '../components/sections/CtaBand'

export default function HomePage() {
  const { t } = useTranslation()

  return (
    <>
      <Helmet>
        <title>Safe Vanguard - Welcome to the Edge of Cybersecurity</title>
        <meta name="description" content="Holistic Security by Design - protecting infrastructure, people, and the emerging frontier. 10+ years protecting Portugal's most critical organisations." />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Safe Vanguard',
          description: 'Lisbon-based cybersecurity consultancy - Holistic Security by Design. Powered by Quantumbridge.',
          url: 'https://www.safevanguard.pt',
          logo: 'https://www.safevanguard.pt/Icon.png',
          contactPoint: [
            {
              '@type': 'ContactPoint',
              telephone: '+351-915-406-493',
              contactType: 'customer service',
              email: 'pedro.costa@safevanguard.com',
            },
            {
              '@type': 'ContactPoint',
              telephone: '+351-932-440-602',
              contactType: 'customer service',
              email: 'hugo.re@safevanguard.com',
            },
          ],
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Campo Grande 28, 4ºB',
            addressLocality: 'Lisboa',
            postalCode: '1700-093',
            addressCountry: 'PT',
          },
          sameAs: ['https://www.facebook.com/safevanguard'],
        })}</script>
      </Helmet>

      <Hero />
      <TrustBar />
      <PillarsSection />
      <ServicesOverview />
      <CTEMSection />
      <DataSecuritySection />
      <Stats />
      <ReferencesStrip />
      <PartnersStrip />
      <CtaBand />
    </>
  )
}
