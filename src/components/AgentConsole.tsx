import { forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { runAgentCommand } from '../api/agentApi'
import { trackEvent } from '../utils/telemetry'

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

  const submitMessage = useCallback(async (text: string) => {
    if (!text.trim()) return
    const userText = text.trim()
    trackEvent('command.run', { source: 'agent_console', command: userText })
    setMessages((previousMessages) => [
      ...previousMessages,
      { role: 'user', content: userText },
    ])
    const response = await runAgentCommand(userText)
    setMessages((previousMessages) => [
      ...previousMessages,
      { role: 'agent', content: response.reply },
    ])
    setInput('')
  }, [])

  useImperativeHandle(
    ref,
    () => ({
      runCommand(command: string) {
        void submitMessage(command)
      },
      focusInput() {
        inputRef.current?.focus()
      },
    }),
    [submitMessage],
  )

  const startVoiceInput = () => {
    if (!browserRecognition) {
      trackEvent('voice.error', { reason: 'unavailable' })
      setVoiceError('Voice input is unavailable in this browser.')
      return
    }
    trackEvent('voice.start')
    setVoiceError(null)
    const recognition = new browserRecognition()
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    recognition.onresult = (event: unknown) => {
      const result = event as { results?: ArrayLike<ArrayLike<{ transcript: string }>> }
      const transcript = result.results?.[0]?.[0]?.transcript ?? ''
      if (transcript) {
        void submitMessage(transcript)
      }
    }
    recognition.onerror = () => {
      trackEvent('voice.error', { reason: 'capture_failed' })
      setVoiceError('Voice capture failed. Try again.')
    }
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
          <button type="button" onClick={() => void submitMessage(seededCommand)}>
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
          void submitMessage(input)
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
