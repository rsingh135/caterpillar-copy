import { featuredResources, newsItems, quickLinks, signalCards } from '../data/siteContent'

function HumanPage() {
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
            <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
              {item.label}
            </a>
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
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                Learn more
              </a>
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
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                View
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default HumanPage
