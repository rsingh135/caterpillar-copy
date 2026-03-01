import { useState } from 'react'
import { downloadJson } from '../utils/machineExports'
import { trackEvent } from '../utils/telemetry'

type FeedbackEntry = {
  id: string
  sentiment: 'positive' | 'neutral' | 'negative'
  message: string
  createdAt: string
}

const FEEDBACK_KEY = 'cat.feedback'

function readStoredFeedback() {
  const raw = localStorage.getItem(FEEDBACK_KEY)
  if (!raw) return [] as FeedbackEntry[]
  try {
    const parsed = JSON.parse(raw) as FeedbackEntry[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function FeedbackDock() {
  const [sentiment, setSentiment] = useState<FeedbackEntry['sentiment']>('neutral')
  const [message, setMessage] = useState('')
  const [savedCount, setSavedCount] = useState(() => readStoredFeedback().length)

  const recentPreview = readStoredFeedback().slice(-2).reverse()

  const submitFeedback = () => {
    if (!message.trim()) return
    const nextEntry: FeedbackEntry = {
      id: `fb-${Date.now()}`,
      sentiment,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    }
    const previous = readStoredFeedback()
    const next = [...previous, nextEntry]
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify(next))
    trackEvent('feedback.submit', { sentiment })
    setSavedCount(next.length)
    setMessage('')
  }

  const clearFeedback = () => {
    localStorage.removeItem(FEEDBACK_KEY)
    trackEvent('feedback.clear')
    setSavedCount(0)
  }

  const exportFeedback = () => {
    trackEvent('feedback.export', { count: readStoredFeedback().length })
    downloadJson('feedback.json', readStoredFeedback())
  }

  return (
    <section className="feedback-dock" aria-label="Feedback">
      <h2>Site Feedback</h2>
      <p>Tell the machine mode what to improve next.</p>
      <div className="feedback-controls">
        <label htmlFor="feedback-sentiment">Sentiment</label>
        <select
          id="feedback-sentiment"
          value={sentiment}
          onChange={(event) => setSentiment(event.target.value as FeedbackEntry['sentiment'])}
        >
          <option value="positive">Positive</option>
          <option value="neutral">Neutral</option>
          <option value="negative">Negative</option>
        </select>
      </div>
      <label htmlFor="feedback-message" className="sr-only">
        Feedback message
      </label>
      <textarea
        id="feedback-message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Share feedback about navigation, AI commands, themes, or layout."
      />
      <button type="button" onClick={submitFeedback}>
        Submit Feedback
      </button>
      <div className="quick-links-row">
        <button type="button" className="cta-secondary" onClick={exportFeedback}>
          Export Feedback JSON
        </button>
        <button type="button" className="cta-secondary" onClick={clearFeedback}>
          Clear Feedback
        </button>
      </div>
      <p className="feedback-count">Saved local feedback entries: {savedCount}</p>
      {recentPreview.length ? (
        <ul className="feedback-preview">
          {recentPreview.map((entry) => (
            <li key={entry.id}>
              <strong>{entry.sentiment.toUpperCase()}</strong>: {entry.message}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}

export default FeedbackDock
