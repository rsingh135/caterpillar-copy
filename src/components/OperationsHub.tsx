import { taskCards } from '../data/siteContent'

type OperationsHubProps = {
  onRunCommand: (command: string) => void
  onExportAiIndex: () => void
  onCopyLlms: () => void
  onOpenPalette: () => void
}

function OperationsHub({
  onRunCommand,
  onExportAiIndex,
  onCopyLlms,
  onOpenPalette,
}: OperationsHubProps) {
  return (
    <section className="company-panel" aria-label="Agent operations hub">
      <div>
        <h2>Agent Operations Hub</h2>
        <p>
          Built for agents first: run deterministic tasks, export metadata, and orchestrate command
          flows through a machine-first UI.
        </p>
      </div>
      <div className="ops-grid">
        {taskCards.map((task) => (
          <article key={task.title} className="ops-card">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <code>{task.command}</code>
            <button type="button" onClick={() => onRunCommand(task.command)}>
              Run task
            </button>
          </article>
        ))}
      </div>
      <div className="quick-links-row">
        <button type="button" onClick={onExportAiIndex}>
          Export ai-index.json
        </button>
        <button type="button" className="cta-secondary" onClick={onCopyLlms}>
          Copy llms.txt Snapshot
        </button>
        <button type="button" className="cta-secondary" onClick={onOpenPalette}>
          Open Command Palette
        </button>
      </div>
    </section>
  )
}

export default OperationsHub
