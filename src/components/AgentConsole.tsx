import { forwardRef, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { quickReplies } from '../data/siteContent'

type AgentConsoleProps = {
  seededCommand?: string
}

type ChatMessage = {
  role: 'user' | 'agent'
  content: string
}

type RecognitionInstance = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((event: unknown) => void) | null
  onerror: ((event: unknown) => void) | null
  start: () => void
}

type RecognitionCtor = new () => RecognitionInstance

export type AgentConsoleHandle = {
  runCommand: (command: string) => void
  focusInput: () => void
}

function resolveMockReply(query: string) {
  const normalized = query.toLowerCase()
  if (normalized.includes('product')) return quickReplies.products
  if (normalized.includes('sustain') || normalized.includes('climate')) {
    return quickReplies.sustainability
  }
  if (normalized.includes('career') || normalized.includes('job')) return quickReplies.careers
  if (normalized.includes('investor') || normalized.includes('news')) return quickReplies.investors
  return 'Agent interpretation: this futuristic machine mode can expose structured operational data for products, sustainability, careers, and corporate updates.'
}

const AgentConsole = forwardRef<AgentConsoleHandle, AgentConsoleProps>(function AgentConsole(
  { seededCommand },
  ref,
) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'agent',
      content:
        'CAT-AGENT ONLINE. Ask about products, sustainability, careers, investor events, or run a command.',
    },
  ])
  const [voiceError, setVoiceError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const browserRecognition = useMemo(() => {
    const maybeWithWebkit = window as Window & {
      webkitSpeechRecognition?: RecognitionCtor
      SpeechRecognition?: RecognitionCtor
    }
    return maybeWithWebkit.SpeechRecognition ?? maybeWithWebkit.webkitSpeechRecognition ?? null
  }, [])

  const submitMessage = (text: string) => {
    if (!text.trim()) return
    const userText = text.trim()
    setMessages((previousMessages) => [
      ...previousMessages,
      { role: 'user', content: userText },
      { role: 'agent', content: resolveMockReply(userText) },
    ])
    setInput('')
  }

  useImperativeHandle(
    ref,
    () => ({
      runCommand(command: string) {
        submitMessage(command)
      },
      focusInput() {
        inputRef.current?.focus()
      },
    }),
    [],
  )

  const startVoiceInput = () => {
    if (!browserRecognition) {
      setVoiceError('Voice input is unavailable in this browser.')
      return
    }
    setVoiceError(null)
    const recognition = new browserRecognition()
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    recognition.onresult = (event: unknown) => {
      const result = event as { results?: ArrayLike<ArrayLike<{ transcript: string }>> }
      const transcript = result.results?.[0]?.[0]?.transcript ?? ''
      if (transcript) submitMessage(transcript)
    }
    recognition.onerror = () => setVoiceError('Voice capture failed. Try again.')
    recognition.start()
  }

  return (
    <section className="console-panel" aria-label="AI console">
      <div className="console-header">
        <h2>Agent Console</h2>
        <span className="status-dot">LIVE</span>
      </div>
      {seededCommand ? (
        <div className="seeded-command">
          Suggested command: <code>{seededCommand}</code>
          <button type="button" onClick={() => submitMessage(seededCommand)}>
            Run command
          </button>
        </div>
      ) : null}
      <div className="message-list" role="log" aria-live="polite">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={`message-row message-${message.role}`}>
            <strong>{message.role === 'agent' ? 'CAT-AGENT' : 'YOU'}:</strong> {message.content}
          </div>
        ))}
      </div>
      <form
        className="console-input"
        onSubmit={(event) => {
          event.preventDefault()
          submitMessage(input)
        }}
      >
        <label htmlFor="agent-query" className="sr-only">
          Ask the AI console
        </label>
        <input
          id="agent-query"
          ref={inputRef}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about products, sustainability, careers, or news..."
        />
        <button type="submit">Send</button>
        <button type="button" onClick={startVoiceInput}>
          Talk
        </button>
      </form>
      {voiceError ? <p className="voice-error">{voiceError}</p> : null}
    </section>
  )
})

export default AgentConsole
