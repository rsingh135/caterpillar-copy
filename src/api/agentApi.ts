import { quickReplies } from '../data/siteContent'

export type AgentResponse = {
  ok: boolean
  command: string
  reply: string
  matchedOperation?: string
  errorCode?: string
}

function normalizeCommand(command: string) {
  return command.trim().toLowerCase()
}

function resolveReply(command: string): AgentResponse {
  const normalized = normalizeCommand(command)

  if (normalized.includes('product')) {
    return {
      command,
      ok: true,
      matchedOperation: 'product.search',
      reply: quickReplies.products,
    }
  }

  if (normalized.includes('sustain') || normalized.includes('climate')) {
    return {
      command,
      ok: true,
      matchedOperation: 'sustainability.inspect',
      reply: quickReplies.sustainability,
    }
  }

  if (normalized.includes('career') || normalized.includes('job')) {
    return {
      command,
      ok: true,
      matchedOperation: 'talent.search',
      reply: quickReplies.careers,
    }
  }

  if (normalized.includes('investor') || normalized.includes('news')) {
    return {
      command,
      ok: true,
      matchedOperation: 'news.monitor',
      reply: quickReplies.investors,
    }
  }

  if (normalized.includes('notify llmssnapshotcopied')) {
    return {
      command,
      ok: true,
      matchedOperation: 'metadata.export',
      reply: 'LLMS snapshot copied. Agent manifest remains available at /ai-index.json.',
    }
  }

  return {
    command,
    ok: true,
    reply:
      'Agent interpretation: this machine mode can expose structured operational data for products, sustainability, careers, and corporate updates.',
  }
}

export async function runAgentCommand(command: string): Promise<AgentResponse> {
  await new Promise((resolve) => setTimeout(resolve, 120))
  if (!command.trim()) {
    return {
      ok: false,
      command,
      errorCode: 'INVALID_COMMAND',
      reply: 'Command is empty. Provide a valid machine command string.',
    }
  }
  return resolveReply(command)
}
