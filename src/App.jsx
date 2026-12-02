import { Routes, Route } from 'react-router-dom'
import Header from './layout/Header'
import Footer from './layout/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Contact from './pages/Contact'
import Career from './pages/Career'
import CareerApply from './pages/CareerApply'
import Quote from './pages/Quote'
import { SearchArbitrageQuote, SocialMediaMarketingQuote, MonetisationQuote } from './pages/ServiceQuotes'
import Offer from './pages/Offer'
import PrivacyPolicy from './pages/PrivacyPolicy'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Services />} />
          <Route path="/service/:slug" element={<ServiceDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/career/career-openings" element={<Career />} />
          <Route path="/career/apply" element={<CareerApply />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/searcharbitragesquote" element={<SearchArbitrageQuote />} />
          <Route path="/socialmediamarketingquote" element={<SocialMediaMarketingQuote />} />
          <Route path="/monetisationquote" element={<MonetisationQuote />} />
          <Route path="/offer" element={<Offer />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
