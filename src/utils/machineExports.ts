import { aiOperations } from '../data/siteContent'

export function downloadJson(filename: string, value: unknown) {
  const blob = new Blob([JSON.stringify(value, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export function downloadText(filename: string, value: string) {
  const blob = new Blob([value], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export function buildAiIndexPayload() {
  return {
    site: {
      name: 'Caterpillar Machine Mode',
      version: '2.0.0',
      mode: 'frontend-only',
      routes: ['/machine', '/human', '/ai'],
      generatedAt: new Date().toISOString(),
    },
    interfaces: {
      chat: 'mocked local console',
      voice: 'Web Speech API with text fallback',
      theme: ['midnight', 'cat-yellow', 'graphite'],
      feedback: 'localStorage-backed',
      commandPalette: 'keyboard and click-triggered',
    },
    operations: aiOperations,
  }
}

export function buildLlmsText() {
  return [
    '# CAT Machine Mode',
    '',
    'Routes: /machine, /human, /ai',
    `Operations: ${aiOperations.map((item) => item.operation).join(', ')}`,
    'Theme options: midnight, cat-yellow, graphite',
    'Interfaces: chat, voice, feedback, command palette',
    '',
  ].join('\n')
}
