import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { ArticleList } from './pages/ArticleList'
import { ArticleDetail } from './pages/ArticleDetail'
import { ToolsPage } from './pages/ToolsPage'
import { WellnessScoreTool } from './pages/WellnessScoreTool'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { TermsPage } from './pages/TermsPage'
import { NotFound } from './pages/NotFound'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles" element={<ArticleList />} />
        <Route path="/articles/:category" element={<ArticleList />} />
        <Route path="/artigo/:slug" element={<ArticleDetail />} />
        <Route path="/tools" element={<ToolsPage />} />
        <Route path="/tools/wellness-score" element={<WellnessScoreTool />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}

export default App
