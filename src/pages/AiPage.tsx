import { aiOperations } from '../data/siteContent'
import JsonLd from '../components/JsonLd'
import { buildAiIndexPayload, buildLlmsText, downloadJson, downloadText } from '../utils/machineExports'

function AiPage() {
  const siteOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'https://www.caterpillar.com'

  const operationsSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'AI Interface Index',
    url: `${siteOrigin}/ai`,
    mainEntity: {
      '@type': 'ItemList',
      name: 'AI Operations',
      itemListElement: aiOperations.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'DefinedTerm',
          name: item.operation,
          description: `${item.description} Output: ${item.output}`,
        },
      })),
    },
  }

  return (
    <div className="ai-layout">
      <JsonLd data={operationsSchema} />
      <section className="ai-hero">
        <h1>AI Interface Index</h1>
        <p>
          This page documents machine-readable operations exposed by this frontend demo. The source
          metadata also lives in <code>/ai-index.json</code> and <code>/llms.txt</code>.
        </p>
        <div className="quick-links-row">
          <button type="button" onClick={() => downloadJson('ai-index.json', buildAiIndexPayload())}>
            Download ai-index.json
          </button>
          <button type="button" className="cta-secondary" onClick={() => downloadText('llms.txt', buildLlmsText())}>
            Download llms.txt
          </button>
        </div>
        <div className="quick-links-row">
          <a href="/api/agent.json" target="_blank" rel="noopener noreferrer">
            Agent Capability Map
          </a>
          <a href="/openapi.json" target="_blank" rel="noopener noreferrer">
            OpenAPI Spec
          </a>
          <a href="/.well-known/ai-plugin.json" target="_blank" rel="noopener noreferrer">
            AI Plugin Manifest
          </a>
        </div>
      </section>
      <section>
        <div className="ai-table" role="table" aria-label="AI operations">
          <div className="ai-table-head" role="row">
            <span>Operation</span>
            <span>Description</span>
            <span>Output Contract</span>
          </div>
          {aiOperations.map((item) => (
            <div key={item.operation} className="ai-table-row" role="row">
              <code>{item.operation}</code>
              <p>{item.description}</p>
              <code>{item.output}</code>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AiPage
