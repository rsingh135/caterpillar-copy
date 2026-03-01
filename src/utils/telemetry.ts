export type TelemetryEventName =
  | 'command.run'
  | 'command.palette.open'
  | 'metadata.export.ai_index'
  | 'metadata.copy.llms'
  | 'feedback.submit'
  | 'feedback.export'
  | 'feedback.clear'
  | 'voice.start'
  | 'voice.error'

export type TelemetryEvent = {
  name: TelemetryEventName
  timestamp: string
  payload?: Record<string, string | number | boolean>
}

const TELEMETRY_KEY = 'cat.telemetry.events'

export function readTelemetryEvents(): TelemetryEvent[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(TELEMETRY_KEY) ?? '[]') as TelemetryEvent[]
    return Array.isArray(parsed) ? parsed : []
  } catch (error) {
    console.warn('telemetry parse failed', error)
    return []
  }
}

export function trackEvent(
  name: TelemetryEventName,
  payload?: Record<string, string | number | boolean>,
) {
  const existing = readTelemetryEvents()
  const nextEvent: TelemetryEvent = {
    name,
    timestamp: new Date().toISOString(),
    payload,
  }
  localStorage.setItem(TELEMETRY_KEY, JSON.stringify([...existing, nextEvent]))
}

export function clearTelemetryEvents() {
  localStorage.removeItem(TELEMETRY_KEY)
}

export function telemetryStorageKey() {
  return TELEMETRY_KEY
}
