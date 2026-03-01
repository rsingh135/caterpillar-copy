import { useState } from 'react'
import { catMenuItems } from '../data/siteContent'

type CatHeaderProps = {
  onSearchCommand: (command: string) => void
}

function CatHeader({ onSearchCommand }: CatHeaderProps) {
  const [query, setQuery] = useState('')

  return (
    <section className="cat-header">
      <div className="cat-header-top">
        <h1 className="cat-logo" aria-label="Caterpillar">
          CATERPILLAR<span>▲</span>
        </h1>
        <form
          className="cat-search"
          onSubmit={(event) => {
            event.preventDefault()
            if (!query.trim()) return
            onSearchCommand(`search siteContent --query "${query.trim()}"`)
          }}
        >
          <label htmlFor="cat-header-search" className="sr-only">
            Search Caterpillar content
          </label>
          <input
            id="cat-header-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search Caterpillar sections, releases, or products..."
          />
          <button type="submit">Search</button>
        </form>
        <button
          type="button"
          className="cat-contact"
          onClick={() =>
            window.open(
              'https://www.caterpillar.com/en/news/media-contacts.html',
              '_blank',
              'noopener,noreferrer',
            )
          }
        >
          Contact Us
        </button>
      </div>
      <div className="cat-menu" aria-label="Caterpillar sections">
        {catMenuItems.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => window.open(item.href, '_blank', 'noopener,noreferrer')}
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  )
}

export default CatHeader
