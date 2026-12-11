import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useLayoutEffect } from 'react'
import TechStackSection from './components/TechStackSection'
import ProjectsSection from './components/ProjectsSection'
import ProjectDetail from './components/ProjectDetail'
import ProjectsPage from './components/ProjectsPage'
import CertificationsSection from './components/CertificationsSection'
import CertificationsPage from './components/CertificationsPage'
import CertificationDetail from './components/CertificationDetail'

function HomePage() {
  return (
    <>
      <TechStackSection />
      <ProjectsSection />
      <CertificationsSection />
    </>
  )
}

function RouteVisibilityController() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    document.body.classList.toggle('route-page', pathname !== '/')

    return () => {
      document.body.classList.remove('route-page')
    }
  }, [pathname])

  return null
}

function RoutePages() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/certifications" element={<CertificationsPage />} />
        <Route path="/certifications/:slug" element={<CertificationDetail />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <HashRouter>
      <RouteVisibilityController />
      <RoutePages />
    </HashRouter>
  )
}