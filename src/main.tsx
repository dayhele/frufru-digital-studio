import { currentTool } from './lib/toolHosts'
import '@fontsource-variable/bricolage-grotesque/standard.css'
import '@fontsource/caprasimo/400.css'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import './app/globals.css'

import { LucideProvider } from 'lucide-react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import { RootLayout } from './app/layout'
import { Home } from './app/routes/Home'
import { InsightPostPage } from './app/routes/InsightPost'
import { NotFound } from './app/routes/NotFound'

import { ArchiveLayout, ArchiveHome, LabIndex, LegacyToolLink, ToolPage, NewsletterPage } from './app/routes/Archive'
import { InsightsBlog } from './components/InsightsBlog'
import { restoreLegacyUrl } from './lib/areas'

if (!currentTool) {
  restoreLegacyUrl()
  const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  if (location.pathname === '/' && navigation?.type === 'reload') {
    history.scrollRestoration = 'manual'
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
}
const root = document.getElementById('root')
if (!root) throw new Error('Elemento #root ausente em index.html')

createRoot(root).render(
  <StrictMode>
    {/* Traço grosso em todos os ícones, no mesmo peso das bordas neobrutalistas. */}
    <LucideProvider strokeWidth={2.5}>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route index element={currentTool ? <ToolPage slug={currentTool}/> : <Home />} />
            {!currentTool && <Route path="explorar" element={<ArchiveLayout />}>
              <Route index element={<ArchiveHome />} />
              <Route path="blog" element={<InsightsBlog />} />
              <Route path="blog/:slug" element={<InsightPostPage />} />
              <Route path="newsletter" element={<NewsletterPage />} />
              <Route path="lab" element={<LabIndex />} />
              <Route path="lab/:slug" element={<LegacyToolLink />} />
              <Route path="*" element={<NotFound />} />
            </Route>}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LucideProvider>
  </StrictMode>,
)
