import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { LangProvider } from './lang'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { StoryPage } from './pages/StoryPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { GoalsPage } from './pages/GoalsPage'
import { SocialsPage } from './pages/SocialsPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-void text-frost antialiased">
          <Nav />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/historia" element={<StoryPage />} />
              <Route path="/proyectos" element={<ProjectsPage />} />
              <Route path="/proyectos/:id" element={<ProjectDetailPage />} />
              <Route path="/metas" element={<GoalsPage />} />
              <Route path="/redes" element={<SocialsPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </LangProvider>
  )
}

export default App
