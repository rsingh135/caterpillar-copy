import { agentRoutes, aiIndexBase, aiOperations, type AiIndexPayload } from '../data/siteContent'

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

export function buildAiIndexPayload(): AiIndexPayload {
  return {
    ...aiIndexBase,
    operations: aiOperations,
  }
}

export function buildLlmsText() {
  const payload = buildAiIndexPayload()
  return [
    '# Caterpillar Machine Mode',
    '',
    'Machine-first, agent-friendly frontend experience inspired by Caterpillar corporate structure.',
    '',
    '## Primary routes',
    ...agentRoutes.map((route) => `- ${route}`),
    '',
    '## Supported interfaces',
    `- Chat (${payload.interfaces.chat.type})`,
    `- Voice (${payload.interfaces.voice.type})`,
    `- Theme (${payload.interfaces.theme.options.join(', ')})`,
    `- Feedback (${payload.interfaces.feedback.storage})`,
    `- Command palette (${payload.interfaces.commandPalette.trigger})`,
    '',
    '## Intended agent operations',
    ...aiOperations.map((item) => `- ${item.operation}`),
    '',
    '## Agent endpoints',
    `- Capability map (${payload.agentEndpoints.capabilityMap})`,
    `- OpenAPI (${payload.agentEndpoints.openApi})`,
    `- Plugin manifest (${payload.agentEndpoints.pluginManifest})`,
    '',
    '## Notes',
    '- Demo currently uses frontend-only mocked operation execution.',
    '- Canonical machine manifest is available at /ai-index.json.',
    '',
  ].join('\n')
}
