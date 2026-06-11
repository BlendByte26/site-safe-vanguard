import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import CookieBanner from './components/CookieBanner'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import CTEMPage from './pages/CTEMPage'
import DataSecurityPage from './pages/DataSecurityPage'
import BlockchainPage from './pages/BlockchainPage'
import AboutPage from './pages/AboutPage'
import PartnersPage from './pages/PartnersPage'
import ReferencesPage from './pages/ReferencesPage'
import ContactPage from './pages/ContactPage'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <ScrollToTop />
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/ctem" element={<CTEMPage />} />
            <Route path="/services/data-security" element={<DataSecurityPage />} />
            <Route path="/services/blockchain" element={<BlockchainPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/references" element={<ReferencesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </BrowserRouter>
  )
}
