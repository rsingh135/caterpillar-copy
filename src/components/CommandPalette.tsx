import { useEffect, useMemo, useRef, useState } from 'react'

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
  const panelRef = useRef<HTMLElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return items
    return items.filter((item) => item.label.toLowerCase().includes(normalized))
  }, [items, query])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
  }, [open])

  const handleKeyDown: React.KeyboardEventHandler<HTMLElement> = (event) => {
    if (event.key === 'Escape') {
      onClose()
      return
    }

    if (event.key !== 'Tab' || !panelRef.current) return
    const focusables = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((node) => !node.hasAttribute('disabled'))

    if (!focusables.length) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    const active = document.activeElement

    if (event.shiftKey && active === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first.focus()
    }
  }

  if (!open) return null

  return (
    <div className="palette-backdrop" onClick={onClose} role="presentation">
      <section
        ref={panelRef}
        className="palette-panel"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
        role="dialog"
        aria-modal="true"
        aria-labelledby="palette-title"
      >
        <div className="palette-head">
          <h2 id="palette-title">Command Palette</h2>
          <button type="button" className="cta-secondary" onClick={onClose}>
            Close
          </button>
        </div>
        <label htmlFor="palette-query" className="sr-only">
          Search commands
        </label>
        <input
          id="palette-query"
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Type a command, operation, or route..."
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
