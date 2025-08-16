import { Bot } from 'grammy'
import Redis from 'ioredis'
import { CONFIG, getChannelRef } from './config'
import { SubscriptionService } from './subscription'
import { RateLimiter } from './rateLimiter'
import { registerHandlers } from './handlers'

async function main() {
  const bot = new Bot(CONFIG.BOT_TOKEN)

  const redis = CONFIG.REDIS_URL ? new Redis(CONFIG.REDIS_URL) : undefined
  const sub = new SubscriptionService(CONFIG.SUB_CACHE_TTL, redis)
  const rl = new RateLimiter(CONFIG.RL_INTERVAL_MS, redis)

  const channelRef = getChannelRef()
  const channelForText = typeof channelRef === 'string' ? channelRef : String(channelRef)

  registerHandlers(bot, {
    channel: channelForText,
    sub, rl
  })

  bot.catch((err) => {
    console.error('[grammy error]', err.error)
  })

  console.log('[bot] starting via long polling...')
  await bot.start()
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
