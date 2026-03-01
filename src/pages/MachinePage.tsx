import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import AgentConsole from '../components/AgentConsole'
import type { AgentConsoleHandle } from '../components/AgentConsole'
import FeedbackDock from '../components/FeedbackDock'
import MachineHero from '../components/MachineHero'
import OperationsHub from '../components/OperationsHub'
import {
  buildAiIndexPayload,
  buildLlmsText,
  downloadJson,
  downloadText,
} from '../utils/machineExports'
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

  const consoleContainerRef = useRef<HTMLDivElement | null>(null)
  const consoleRef = useRef<AgentConsoleHandle | null>(null)

  const focusConsole = () => {
    consoleContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    consoleRef.current?.focusInput()
  }

  const openExternal = (href: string) => {
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  const runFromHub = (command: string) => {
    setSelectedCommand(command)
    focusConsole()
    consoleRef.current?.runCommand(command)
  }

  const copyLlmsSnapshot = async () => {
    const content = buildLlmsText()
    try {
      await navigator.clipboard.writeText(content)
      runFromHub('notify llmsSnapshotCopied')
    } catch (error) {
      console.warn('clipboard unavailable', error)
      downloadText('llms.txt', content)
    }
  }

  return (
    <div className="machine-layout">
      <MachineHero
        onCommandClick={(command) => {
          setSelectedCommand(command)
          focusConsole()
        }}
        onPrimaryAction={() =>
          openExternal('https://www.cat.com/en_US/campaigns/event/conexpo-2026.html')
        }
        onSecondaryAction={focusConsole}
      />
      <section className="company-panel" aria-label="Company overview">
        <h2>Company // Overview</h2>
        <p>{companyOverview}</p>
        <div className="quick-links-row">
          {quickLinks.map((item) => (
            <button key={item.href} type="button" onClick={() => openExternal(item.href)}>
              {item.label}
            </button>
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
                openExternal(card.href)
              }}
            >
              {card.action}
            </button>
          </article>
        ))}
      </section>
      <section className="resource-grid" aria-label="Featured Caterpillar resources">
        {featuredResources.map((item) => (
          <article key={item.title} className="signal-card">
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            <button type="button" onClick={() => openExternal(item.href)}>
              Open Resource
            </button>
          </article>
        ))}
      </section>
      <section className="news-panel" aria-label="Latest updates">
        <h2>Latest Signals</h2>
        <ul>
          {newsItems.map((item) => (
            <li key={item.title}>
              <p className="news-date">{item.date}</p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <button type="button" onClick={() => openExternal(item.href)}>
                View Release
              </button>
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
            <button key={item.title} type="button" onClick={() => openExternal(item.href)}>
              {item.title}
            </button>
          ))}
        </div>
        <h3>Follow Caterpillar</h3>
        <div className="quick-links-row">
          {socialLinks.map((item) => (
            <button key={item.label} type="button" onClick={() => openExternal(item.href)}>
              {item.label}
            </button>
          ))}
        </div>
      </section>
      <OperationsHub
        onRunCommand={runFromHub}
        onExportAiIndex={() => downloadJson('ai-index.json', buildAiIndexPayload())}
        onCopyLlms={copyLlmsSnapshot}
        onOpenPalette={onOpenPalette}
      />
      <div ref={consoleContainerRef} className="workspace-grid">
        <AgentConsole ref={consoleRef} seededCommand={activeCommand} />
        <FeedbackDock />
      </div>
    </div>
  )
}

export default MachinePage
