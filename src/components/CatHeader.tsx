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
        <a
          className="cat-contact"
          href="https://www.caterpillar.com/en/news/media-contacts.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          Contact Us
        </a>
      </div>
      <div className="cat-menu" aria-label="Caterpillar sections">
        {catMenuItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.label}
          </a>
        ))}
      </div>
    </section>
  )
}

export default CatHeader
