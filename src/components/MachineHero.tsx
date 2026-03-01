import { heroActions, heroCommands, heroCopy } from '../data/siteContent'

type MachineHeroProps = {
  onCommandClick: (command: string) => void
  onPrimaryAction: () => void
  onSecondaryAction: () => void
}

function MachineHero({ onCommandClick, onPrimaryAction, onSecondaryAction }: MachineHeroProps) {
  return (
    <section className="machine-hero">
      <p className="hero-date">{heroCopy.date}</p>
      <h1>{heroCopy.title}</h1>
      <p className="hero-subtitle">{heroCopy.subtitle}</p>
      <div className="hero-actions">
        <button
          type="button"
          className="cta-primary"
          onClick={() => {
            onCommandClick(heroActions[0].command)
            onPrimaryAction()
          }}
        >
          {heroActions[0].label}
        </button>
        <button
          type="button"
          className="cta-secondary"
          onClick={() => {
            onCommandClick(heroActions[1].command)
            onSecondaryAction()
          }}
        >
          {heroActions[1].label}
        </button>
      </div>
      <div className="command-grid" aria-label="Suggested machine commands">
        {heroCommands.map((item) => (
          <button
            key={item.command}
            type="button"
            className="command-card"
            onClick={() => onCommandClick(item.command)}
          >
            <span className="command-label">{item.label}</span>
            <code>{item.command}</code>
          </button>
        ))}
      </div>
    </section>
  )
}

export default MachineHero
