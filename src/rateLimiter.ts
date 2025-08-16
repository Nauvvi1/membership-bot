import type { Redis } from 'ioredis'

export class RateLimiter {
  private mem = new Map<string, number>()
  constructor(private intervalMs: number, private redis?: Redis) {}

  private k(userId: number, key: string) { return `rl:${userId}:${key}` }

  async tap(userId: number, key: string): Promise<boolean> {
    const now = Date.now()
    const k = this.k(userId, key)
    if (this.redis) {
      const last = Number(await this.redis.get(k) || 0)
      if (last && now - last < this.intervalMs) return false
      await this.redis.setex(k, Math.ceil(this.intervalMs/1000), String(now))
      return true
    } else {
      const last = this.mem.get(k) || 0
      if (last && now - last < this.intervalMs) return false
      this.mem.set(k, now)
      setTimeout(() => this.mem.delete(k), this.intervalMs)
      return true
    }
  }
}
