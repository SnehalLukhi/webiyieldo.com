import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Header from './layout/Header'
import Footer from './layout/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Career from './pages/Career'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Offer from './pages/Offer'
import Quote from './pages/Quote'
import ServiceDetail from './pages/ServiceDetail'
import CareerApply from './pages/CareerApply'
import SearchArbitrageQuote from './pages/SearchArbitrageQuote'
import SocialMediaMarketingQuote from './pages/SocialMediaMarketingQuote'
import MonetisationQuote from './pages/MonetisationQuote'
import NotFound from './pages/NotFound'

/** Returns to the top on every route change (or to an in-page anchor if one is given). */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

function App() {
  return (
    <Router>
      <ScrollManager />
      <div id="top" className="min-h-screen bg-paper text-graphite">
        <a
          href="#main"
          className="sr-only z-[60] rounded-xl bg-graphite px-4 py-2 font-semibold text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/service/*" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/career/career-openings" element={<Career />} />
            <Route path="/career/apply" element={<CareerApply />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/offer" element={<Offer />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/searcharbitragesquote" element={<SearchArbitrageQuote />} />
            <Route path="/socialmediamarketingquote" element={<SocialMediaMarketingQuote />} />
            <Route path="/monetisationquote" element={<MonetisationQuote />} />
            <Route path="/service/:slug" element={<ServiceDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
