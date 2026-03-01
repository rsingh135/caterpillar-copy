import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import MachinePage from './pages/MachinePage'
import HumanPage from './pages/HumanPage'
import AiPage from './pages/AiPage'
import ThemeSwitcher from './components/ThemeSwitcher'
import UtilityBar from './components/UtilityBar'
import CatHeader from './components/CatHeader'
import CommandPalette from './components/CommandPalette'
import JsonLd from './components/JsonLd'
import { aiOperations, heroCommands, themeOptions, type ThemeName } from './data/siteContent'
import { trackEvent } from './utils/telemetry'

function AppShell() {
  const navigate = useNavigate()
  const location = useLocation()
  const [theme, setTheme] = useState<ThemeName>(() => {
    const savedTheme = localStorage.getItem('cat.theme') as ThemeName | null
    if (savedTheme && themeOptions.some((item) => item.id === savedTheme)) {
      return savedTheme
    }
    return 'midnight'
  })
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('cat.theme', theme)
  }, [theme])

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().includes('MAC')
      const isShortcut = isMac
        ? event.metaKey && event.key.toLowerCase() === 'k'
        : event.ctrlKey && event.key.toLowerCase() === 'k'

      if (isShortcut) {
        event.preventDefault()
        trackEvent('command.palette.open', { source: 'keyboard' })
        setPaletteOpen(true)
      }
      if (event.key === 'Escape') {
        setPaletteOpen(false)
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const navItems = useMemo(
    () => [
      { path: '/machine', label: 'Machine' },
      { path: '/human', label: 'Human' },
      { path: '/ai', label: 'AI Index' },
    ],
    [],
  )

  const paletteItems = useMemo(() => {
    const routeItems = [
      { label: 'Open Machine View', onSelect: () => navigate('/machine') },
      { label: 'Open Human View', onSelect: () => navigate('/human') },
      { label: 'Open AI Index View', onSelect: () => navigate('/ai') },
    ]
    const commandItems = heroCommands.map((item) => ({
      label: `Run: ${item.command}`,
      onSelect: () => navigate(`/machine?cmd=${encodeURIComponent(item.command)}`),
    }))
    const operationItems = aiOperations.map((item) => ({
      label: `Operation: ${item.operation}`,
      onSelect: () => navigate(`/machine?cmd=${encodeURIComponent(`run ${item.operation}`)}`),
    }))
    return [...routeItems, ...commandItems, ...operationItems]
  }, [navigate])

  const siteOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'https://www.caterpillar.com'

  const organizationSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Caterpillar Machine Mode',
      url: siteOrigin,
      parentOrganization: {
        '@type': 'Organization',
        name: 'Caterpillar Inc.',
        url: 'https://www.caterpillar.com/',
      },
      sameAs: [
        'https://www.linkedin.com/company/caterpillar-inc',
        'https://www.youtube.com/channel/UCetJvfhHNboF_Tl3auMOs5w',
      ],
    }),
    [siteOrigin],
  )

  const websiteSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Caterpillar Machine Mode',
      url: siteOrigin,
      inLanguage: 'en',
      potentialAction: {
        '@type': 'SearchAction',
        target: `${siteOrigin}/machine?cmd={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    }),
    [siteOrigin],
  )

  return (
    <div className="app-shell">
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <UtilityBar />
      <CatHeader
        onSearchCommand={(command) => navigate(`/machine?cmd=${encodeURIComponent(command)}`)}
      />
      <header className="top-nav">
        <a className="brand" href="/">
          CAT // MACHINE
        </a>
        <nav aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nav-link ${isActive || (item.path === '/machine' && location.pathname === '/') ? 'nav-link-active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <ThemeSwitcher selectedTheme={theme} onThemeChange={setTheme} />
      </header>
      <main id="app-main" className="page-shell">
        <Routes>
          <Route path="/" element={<MachinePage onOpenPalette={() => setPaletteOpen(true)} />} />
          <Route
            path="/machine"
            element={<MachinePage onOpenPalette={() => setPaletteOpen(true)} />}
          />
          <Route path="/human" element={<HumanPage />} />
          <Route path="/ai" element={<AiPage />} />
        </Routes>
      </main>
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        items={paletteItems}
      />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
