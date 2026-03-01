import { useMemo, useState } from 'react'

type PaletteItem = {
  label: string
  onSelect: () => void
}

type CommandPaletteProps = {
  open: boolean
  onClose: () => void
  items: PaletteItem[]
}

function CommandPalette({ open, onClose, items }: CommandPaletteProps) {
  const [query, setQuery] = useState('')

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return items
    return items.filter((item) => item.label.toLowerCase().includes(normalized))
  }, [items, query])

  if (!open) return null

  return (
    <div className="palette-backdrop" onClick={onClose} role="presentation">
      <section
        className="palette-panel"
        onClick={(event) => event.stopPropagation()}
        aria-label="Command palette"
      >
        <div className="palette-head">
          <h2>Command Palette</h2>
          <button type="button" className="cta-secondary" onClick={onClose}>
            Close
          </button>
        </div>
        <label htmlFor="palette-query" className="sr-only">
          Search commands
        </label>
        <input
          id="palette-query"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Type a command, operation, or route..."
          autoFocus
        />
        <div className="palette-results">
          {filteredItems.slice(0, 20).map((item) => (
            <button
              key={item.label}
              type="button"
              className="palette-item"
              onClick={() => {
                item.onSelect()
                onClose()
              }}
            >
              {item.label}
            </button>
          ))}
          {!filteredItems.length ? <p className="muted">No matching command.</p> : null}
        </div>
      </section>
    </div>
  )
}

export default CommandPalette
