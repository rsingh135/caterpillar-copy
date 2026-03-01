import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import AgentConsole from '../components/AgentConsole'
import type { AgentConsoleHandle } from '../components/AgentConsole'
import FeedbackDock from '../components/FeedbackDock'
import JsonLd from '../components/JsonLd'
import MachineHero from '../components/MachineHero'
import OperationsHub from '../components/OperationsHub'
import {
  buildAiIndexPayload,
  buildLlmsText,
  downloadJson,
  downloadText,
} from '../utils/machineExports'
import { trackEvent } from '../utils/telemetry'
import {
  brandHighlights,
  companyOverview,
  featuredResources,
  newsItems,
  quickLinks,
  signalCards,
  socialLinks,
  utilityResources,
} from '../data/siteContent'

type MachinePageProps = {
  onOpenPalette: () => void
}

function MachinePage({ onOpenPalette }: MachinePageProps) {
  const [selectedCommand, setSelectedCommand] = useState('')
  const [searchParams] = useSearchParams()
  const inboundCommand = searchParams.get('cmd') ?? ''
  const activeCommand = selectedCommand || inboundCommand
  const catalogPage = Number(searchParams.get('catalogPage') ?? '1')
  const currentCatalogPage = Number.isFinite(catalogPage) && catalogPage > 0 ? catalogPage : 1

  const consoleContainerRef = useRef<HTMLDivElement | null>(null)
  const consoleRef = useRef<AgentConsoleHandle | null>(null)

  const focusConsole = () => {
    consoleContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    consoleRef.current?.focusInput()
  }

  const runFromHub = (command: string) => {
    trackEvent('command.run', { source: 'operations_hub', command })
    setSelectedCommand(command)
    focusConsole()
    consoleRef.current?.runCommand(command)
  }

  const copyLlmsSnapshot = async () => {
    const content = buildLlmsText()
    try {
      await navigator.clipboard.writeText(content)
      trackEvent('metadata.copy.llms', { status: 'copied' })
      runFromHub('notify llmsSnapshotCopied')
    } catch (error) {
      console.warn('clipboard unavailable', error)
      trackEvent('metadata.copy.llms', { status: 'downloaded_fallback' })
      downloadText('llms.txt', content)
    }
  }

  const siteOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'https://www.caterpillar.com'

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Caterpillar Machine Mode',
    url: `${siteOrigin}/machine`,
    description: companyOverview,
    about: signalCards.map((card) => ({
      '@type': 'Thing',
      name: card.title,
      url: card.href,
      description: card.detail,
    })),
  }

  const newsSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Latest Signals',
    itemListElement: newsItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'NewsArticle',
        headline: item.title,
        datePublished: item.date,
        url: item.href,
        description: item.summary,
      },
    })),
  }

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Equipment and Service Categories',
    itemListElement: signalCards.map((card, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: card.title,
        description: card.detail,
        category: 'Heavy Equipment',
        url: card.href,
        offers: {
          '@type': 'Offer',
          url: card.href,
          priceCurrency: 'USD',
          price: 0,
          availability: 'https://schema.org/InStock',
          eligibleRegion: 'Global',
        },
      },
    })),
  }

  const resourcesPerPage = 3
  const totalPages = Math.max(1, Math.ceil(featuredResources.length / resourcesPerPage))
  const pageIndex = Math.min(currentCatalogPage, totalPages)
  const pageStart = (pageIndex - 1) * resourcesPerPage
  const pagedResources = featuredResources.slice(pageStart, pageStart + resourcesPerPage)

  return (
    <div className="machine-layout">
      <JsonLd data={collectionSchema} />
      <JsonLd data={newsSchema} />
      <JsonLd data={productSchema} />
      <MachineHero
        onCommandClick={(command) => {
          setSelectedCommand(command)
          focusConsole()
        }}
        onPrimaryAction={() =>
          window.open('https://www.cat.com/en_US/campaigns/event/conexpo-2026.html', '_blank', 'noopener,noreferrer')
        }
        onSecondaryAction={focusConsole}
      />
      <section className="company-panel h-card" aria-label="Company overview">
        <h2 className="p-name">Company // Overview</h2>
        <p className="p-note">{companyOverview}</p>
        <div className="quick-links-row">
          {quickLinks.map((item) => (
            <a key={item.href} className="u-url" href={item.href} target="_blank" rel="noopener noreferrer">
              {item.label}
            </a>
          ))}
        </div>
      </section>
      <section className="signal-grid" aria-label="Industrial signals">
        {signalCards.map((card) => (
          <article key={card.title} className="signal-card">
            <h3>{card.title}</h3>
            <p>{card.detail}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCommand(card.action)
                window.open(card.href, '_blank', 'noopener,noreferrer')
              }}
            >
              {card.action}
            </button>
          </article>
        ))}
      </section>
      <section className="resource-grid" aria-label="Featured Caterpillar resources">
        {pagedResources.map((item) => (
          <article key={item.title} className="signal-card">
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            <a href={item.href} target="_blank" rel="noopener noreferrer">
              Open Resource
            </a>
          </article>
        ))}
      </section>
      <nav className="quick-links-row" aria-label="Catalog pagination">
        {pageIndex > 1 ? (
          <Link
            to={`/machine?catalogPage=${pageIndex - 1}${activeCommand ? `&cmd=${encodeURIComponent(activeCommand)}` : ''}`}
            rel="prev"
          >
            Previous resources
          </Link>
        ) : null}
        <span className="pagination-status">
          Page {pageIndex} of {totalPages}
        </span>
        {pageIndex < totalPages ? (
          <Link
            to={`/machine?catalogPage=${pageIndex + 1}${activeCommand ? `&cmd=${encodeURIComponent(activeCommand)}` : ''}`}
            rel="next"
          >
            Next resources
          </Link>
        ) : null}
      </nav>
      <section className="news-panel" aria-label="Latest updates">
        <h2>Latest Signals</h2>
        <ul>
          {newsItems.map((item) => (
            <li key={item.title}>
              <p className="news-date">{item.date}</p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                View Release
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section className="company-panel" aria-label="Brands and community links">
        <h2>Family of Brands</h2>
        <ul className="badge-list">
          {brandHighlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h3>Employees, Alumni, Suppliers</h3>
        <div className="quick-links-row">
          {utilityResources.map((item) => (
            <a key={item.title} href={item.href} target="_blank" rel="noopener noreferrer">
              {item.title}
            </a>
          ))}
        </div>
        <h3>Follow Caterpillar</h3>
        <div className="quick-links-row">
          {socialLinks.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
              {item.label}
            </a>
          ))}
        </div>
      </section>
      <OperationsHub
        onRunCommand={runFromHub}
        onExportAiIndex={() => {
          trackEvent('metadata.export.ai_index')
          downloadJson('ai-index.json', buildAiIndexPayload())
        }}
        onCopyLlms={copyLlmsSnapshot}
        onOpenPalette={() => {
          trackEvent('command.palette.open', { source: 'operations_hub' })
          onOpenPalette()
        }}
      />
      <div ref={consoleContainerRef} className="workspace-grid">
        <AgentConsole ref={consoleRef} seededCommand={activeCommand} />
        <FeedbackDock />
      </div>
    </div>
  )
}

export default MachinePage
