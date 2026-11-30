import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { AndishiProvider } from '@andishi/runtime/react'
import { site } from '@/config/site'
import { Layout } from '@/components/layout/Layout'
import HomePage from '@/pages/HomePage'

// Each inner page loads on demand
const ServicesPage = lazy(() => import('@/pages/ServicesPage'))
const CataloguePage = lazy(() => import('@/pages/CataloguePage'))
const ProjectsPage = lazy(() => import('@/pages/ProjectsPage'))
const QuotePage = lazy(() => import('@/pages/QuotePage'))
const FaqPage = lazy(() => import('@/pages/FaqPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export default function App() {
  return (
    // `edit` turns on Andishi's visual-editing bridge. It only starts inside the studio's frame.
    <AndishiProvider
      config={{ apiUrl: site.andishi.api.replace(/\/site\/v1\/?$/, ''), siteKey: site.andishi.publishableKey }}
      edit={{ studioOrigin: site.andishi.studioOrigin }}
    >
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="catalogue" element={<CataloguePage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="quote" element={<QuotePage />} />
            <Route path="faq" element={<FaqPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
    </AndishiProvider>
  )
}
