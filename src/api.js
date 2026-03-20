import { SYSTEM_PROMPT } from './constants'

/**
 * Calls the Anthropic API via the proxy function (when deployed to Netlify)
 * or directly with VITE_ANTHROPIC_API_KEY (local dev).
 *
 * Netlify Function proxy: /api/chat  →  netlify/functions/chat.js
 * Local dev: direct call with key from .env.local
 */
export async function callClaude(history) {
  const useProxy = import.meta.env.VITE_USE_PROXY === 'true'
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY

  const payload = {
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1000,
    system: SYSTEM_PROMPT,
    messages: history,
  }

  let response

  if (useProxy) {
    // Production: calls Netlify serverless function (key stays on server)
    response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } else {
    // Local dev: direct call (key from .env.local, never committed)
    if (!apiKey) throw new Error('Falta VITE_ANTHROPIC_API_KEY en .env.local')
    response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(payload),
    })
  }

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`API error ${response.status}: ${err}`)
  }

  const data = await response.json()
  return data.content?.[0]?.text || 'Sin respuesta del tutor.'
}
