import type { Redis } from 'ioredis'
import { getChannelRef } from './config'

class MemoryTTL {
  private store = new Map<string, { v: boolean, exp: number }>()
  constructor(private ttlSec: number) { }
  get(key: string) {
    const now = Date.now()
    const ent = this.store.get(key)
    if (!ent) return undefined
    if (ent.exp < now) { this.store.delete(key); return undefined }
    return ent.v
  }
  set(key: string, v: boolean) {
    this.store.set(key, { v, exp: Date.now() + this.ttlSec * 1000 })
  }
  del(key: string) { this.store.delete(key) }
}

export class SubscriptionService {
  private mem: MemoryTTL
  constructor(private ttlSec: number, private redis?: Redis) {
    this.mem = new MemoryTTL(ttlSec)
  }
  private key(userId: number) { return `sub:${userId}` }

  async getCached(userId: number): Promise<boolean | undefined> {
    const k = this.key(userId)
    if (this.redis) {
      const v = await this.redis.get(k)
      if (v === null) return undefined
      return v === '1'
    }
    return this.mem.get(k)
  }
  async setCached(userId: number, isMember: boolean) {
    const k = this.key(userId)
    if (this.redis) await this.redis.setex(k, this.ttlSec, isMember ? '1' : '0')
    else this.mem.set(k, isMember)
  }
  async clear(userId: number) {
    const k = this.key(userId)
    if (this.redis) await this.redis.del(k)
    else this.mem.del(k)
  }

  async check(botApi: any, userId: number): Promise<boolean> {
    const cached = await this.getCached(userId)
    if (typeof cached !== 'undefined') return cached
    return this.checkFresh(botApi, userId)
  }

  async checkFresh(botApi: any, userId: number): Promise<boolean> {
    const chat = getChannelRef()
    try {
      const member = await botApi.getChatMember(chat, userId)
      const status = member.status
      const ok = status === 'member' || status === 'administrator' || status === 'creator'
      await this.setCached(userId, ok)
      return ok
    } catch (e: any) {
      await this.setCached(userId, false)
      console.warn('[sub check error]', e?.description ?? e)
      return false
    }
  }
}
