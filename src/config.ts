import 'dotenv/config'

function req(name: string, fallback?: string) {
  const v = process.env[name] ?? fallback
  if (typeof v === 'undefined' || v === '') {
    throw new Error(`Env ${name} is required`)
  }
  return v
}

export const CONFIG = {
  BOT_TOKEN: req('BOT_TOKEN'),
  CHANNEL_USERNAME: process.env.CHANNEL_USERNAME,
  CHANNEL_ID: process.env.CHANNEL_ID,
  REDIS_URL: process.env.REDIS_URL,
  SUB_CACHE_TTL: Number(process.env.SUB_CACHE_TTL ?? '300'),
  RL_INTERVAL_MS: Number(process.env.RL_INTERVAL_MS ?? '2000'),
}

export function getChannelRef(): string | number {
  if (CONFIG.CHANNEL_ID) return CONFIG.CHANNEL_ID
  const u = CONFIG.CHANNEL_USERNAME
  if (!u) throw new Error('Set CHANNEL_USERNAME or CHANNEL_ID')
  return u.startsWith('@') ? u : ('@' + u)
}
