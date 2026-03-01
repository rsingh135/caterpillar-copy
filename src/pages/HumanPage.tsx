import { featuredResources, newsItems, quickLinks, signalCards } from '../data/siteContent'

function HumanPage() {
  const openExternal = (href: string) => {
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="human-layout">
      <section className="human-hero">
        <p className="hero-date">Human mode</p>
        <h1>Caterpillar-Inspired Experience</h1>
        <p>
          This view keeps a more traditional narrative layout while sharing the same core
          information model as machine mode.
        </p>
      </section>
      <section className="human-section">
        <h2>Core Focus Areas</h2>
        <div className="human-grid">
          {signalCards.map((card) => (
            <article key={card.title} className="human-card">
              <h3>{card.title}</h3>
              <p>{card.detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="human-section">
        <h2>Key Destinations</h2>
        <div className="quick-links-row">
          {quickLinks.map((item) => (
            <button key={item.label} type="button" onClick={() => openExternal(item.href)}>
              {item.label}
            </button>
          ))}
        </div>
      </section>
      <section className="human-section">
        <h2>Company Resources</h2>
        <div className="human-grid">
          {featuredResources.map((item) => (
            <article key={item.title} className="human-card">
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <button type="button" onClick={() => openExternal(item.href)}>
                Learn more
              </button>
            </article>
          ))}
        </div>
      </section>
      <section className="human-section">
        <h2>Recent Updates</h2>
        <ul className="human-news">
          {newsItems.map((item) => (
            <li key={item.title}>
              <strong>{item.date}</strong> - {item.title}{' '}
              <button type="button" onClick={() => openExternal(item.href)}>
                View
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default HumanPage
