import { Bot, Context, InlineKeyboard } from 'grammy'
import { CATEGORIES, CategoryKey, SubKey } from './data'
import { kb } from './keyboards'
import { MSG } from './messages'
import { SubscriptionService } from './subscription'
import { RateLimiter } from './rateLimiter'

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}
function catUrl(username: string) {
  return username.startsWith('@') ? `https://t.me/${username.slice(1)}` : `https://t.me/${username}`
}
function isNotModified(e: any) {
  const d = e?.description as string | undefined
  return e?.error_code === 400 && d?.includes('message is not modified')
}
async function safeEdit(ctx: Context, text: string, opts: any) {
  try {
    await ctx.editMessageText(text, opts)
  } catch (e: any) {
    if (isNotModified(e)) return
    throw e
  }
}

const lastBotMsgId = new Map<number, number>()

async function cleanAfterReply(ctx: Context, newMsgId: number) {
  const chatId = ctx.chat?.id
  if (!chatId) return

  const prev = lastBotMsgId.get(chatId)
  if (prev && prev !== newMsgId) {
    await ctx.api.deleteMessage(chatId, prev).catch(() => { })
  }

  const triggerId = ctx.message?.message_id
  if (triggerId) {
    await ctx.api.deleteMessage(chatId, triggerId).catch(() => { })
  }

  lastBotMsgId.set(chatId, newMsgId)
}

async function syncAfterEdit(ctx: Context) {
  const chatId = ctx.chat?.id
  const keepId = ctx.callbackQuery?.message?.message_id
  if (!chatId || !keepId) return

  const prev = lastBotMsgId.get(chatId)
  if (prev && prev !== keepId) {
    await ctx.api.deleteMessage(chatId, prev).catch(() => { })
  }
  lastBotMsgId.set(chatId, keepId)
}

export function registerHandlers(
  bot: Bot,
  opts: { channel: string; sub: SubscriptionService; rl: RateLimiter },
) {
  const CHANNEL_URL = opts.channel.startsWith('@') ? catUrl(opts.channel) : 'https://t.me/'

  const buildMenuKb = () => {
    const k = new InlineKeyboard()
    const entries = Object.entries(CATEGORIES) as [CategoryKey, (typeof CATEGORIES)[CategoryKey]][]
    entries.forEach(([key, cat], i) => {
      k.text(`${cat.emoji} ${cat.title}`, `cat:${key}`)
      if (i % 2 === 1) k.row()
    })
    k.row().text('🎲 Случайное', 'random:any')
    k.row().url('📢 Канал', CHANNEL_URL).text('❓ Помощь', 'help')
    return k
  }
  const buildWishKb = (cat: CategoryKey, sub: SubKey) =>
    new InlineKeyboard()
      .text('🔁 Ещё по этой теме', `wish:${cat}:${sub}:more`)
      .row()
      .text('🎲 Случайное в категории', `random:${cat}`)
      .row()
      .text('📚 Выбрать другую тему', `back:cat:${cat}`)
      .text('🏠 Меню', 'back:menu')

  bot.command('help', async (ctx: Context) => {
    const m = await ctx.reply(
      MSG.help(opts.channel),
      { reply_markup: new InlineKeyboard().url('📢 Канал', CHANNEL_URL).text('🏠 Меню', 'back:menu') },
    )
    await cleanAfterReply(ctx, m.message_id)
  })

  bot.command(['start', 'menu'], async (ctx: Context) => {
    const userId = ctx.from?.id
    if (!userId) return
    const ok = await opts.sub.check(bot.api, userId)
    if (!ok) {
      const m = await ctx.reply(MSG.start_no_sub(opts.channel), { reply_markup: kb.start(CHANNEL_URL) })
      await cleanAfterReply(ctx, m.message_id)
      return
    }
    const m = await ctx.reply(MSG.menu_title, { reply_markup: buildMenuKb() })
    await cleanAfterReply(ctx, m.message_id)
  })

  bot.callbackQuery('help', async (ctx: Context) => {
    ctx.answerCallbackQuery().catch(() => { })
    await safeEdit(
      ctx,
      MSG.help(opts.channel),
      { reply_markup: new InlineKeyboard().url('📢 Канал', CHANNEL_URL).text('🏠 Меню', 'back:menu') },
    )
    await syncAfterEdit(ctx)
  })

  bot.callbackQuery('check_sub', async (ctx: Context) => {
    const userId = ctx.from?.id
    if (!userId) return
    try {
      const ok = await opts.sub.checkFresh(bot.api, userId)
      if (!ok) {
        ctx.answerCallbackQuery({ text: 'Подписка не найдена', show_alert: false }).catch(() => { })
        await safeEdit(ctx, MSG.start_no_sub(opts.channel), { reply_markup: kb.start(CHANNEL_URL) })
      } else {
        ctx.answerCallbackQuery({ text: MSG.sub_ok, show_alert: false }).catch(() => { })
        await safeEdit(ctx, MSG.menu_title, { reply_markup: buildMenuKb() })
      }
      await syncAfterEdit(ctx)
    } catch (e: any) {
      ctx.answerCallbackQuery({ text: 'Не хватает прав у бота. Добавь бота админом канала.', show_alert: true }).catch(() => { })
    }
  })

  bot.callbackQuery(/^cat:(.+)$/, async (ctx: Context) => {
    const userId = ctx.from?.id
    if (!userId) return
    const ok = await opts.sub.check(bot.api, userId)
    if (!ok) { ctx.answerCallbackQuery({ text: 'Нет доступа — подпишись на канал' }).catch(() => { }); return }
    const m = ctx.match as RegExpExecArray
    const cat = m[1] as CategoryKey
    if (!CATEGORIES[cat]) return ctx.answerCallbackQuery().catch(() => { })

    ctx.answerCallbackQuery().catch(() => { })
    const def = CATEGORIES[cat]
    await safeEdit(
      ctx,
      `${def.emoji} ${def.title}\nВыбери подкатегорию или сразу получи случайное пожелание.`,
      { reply_markup: kb.category(cat) },
    )
    await syncAfterEdit(ctx)
  })

  bot.callbackQuery(/^sub:([^:]+):([^:]+)$/, async (ctx: Context) => {
    const userId = ctx.from?.id
    if (!userId) return
    const ok = await opts.sub.check(bot.api, userId)
    if (!ok) { ctx.answerCallbackQuery({ text: 'Нет доступа — подпишись на канал' }).catch(() => { }); return }
    const m = ctx.match as RegExpExecArray
    const cat = m[1] as CategoryKey
    const sub = m[2] as SubKey
    const def = CATEGORIES[cat]
    const subDef = def?.subs[sub]
    if (!def || !subDef || !subDef.title) return ctx.answerCallbackQuery().catch(() => { })

    ctx.answerCallbackQuery().catch(() => { })
    await safeEdit(
      ctx,
      `${def.emoji} ${def.title} → ${subDef.emoji} ${subDef.title}\nНажми «🎁 Получить пожелание», чтобы увидеть карточку.`,
      { reply_markup: kb.sub(cat, sub) },
    )
    await syncAfterEdit(ctx)
  })

  bot.callbackQuery(/^wish:([^:]+):([^:]+):(rand|more)$/, async (ctx: Context) => {
    const userId = ctx.from?.id
    if (!userId) return
    if (!await opts.rl.tap(userId, 'wish')) {
      ctx.answerCallbackQuery({ text: MSG.rate_limited, show_alert: false }).catch(() => { })
      return
    }
    const ok = await opts.sub.check(bot.api, userId)
    if (!ok) { ctx.answerCallbackQuery({ text: 'Нет доступа — подпишись на канал' }).catch(() => { }); return }

    const m = ctx.match as RegExpExecArray
    const cat = m[1] as CategoryKey
    const sub = m[2] as SubKey
    const def = CATEGORIES[cat]
    const subDef = def?.subs[sub]
    if (!def || !subDef || !subDef.wishes?.length) return ctx.answerCallbackQuery().catch(() => { })

    const w = pickRandom(subDef.wishes)
    const text = `🎁 ${w.title}\n${w.body}\n\n💡 Совет: ${w.tip}`
    ctx.answerCallbackQuery().catch(() => { })
    await safeEdit(ctx, text, { reply_markup: buildWishKb(cat, sub) })
    await syncAfterEdit(ctx)
  })

  bot.callbackQuery(/^random:(.+)$/, async (ctx: Context) => {
    const userId = ctx.from?.id
    if (!userId) return
    if (!await opts.rl.tap(userId, 'wish')) {
      ctx.answerCallbackQuery({ text: MSG.rate_limited, show_alert: false }).catch(() => { })
      return
    }
    const ok = await opts.sub.check(bot.api, userId)
    if (!ok) { ctx.answerCallbackQuery({ text: 'Нет доступа — подпишись на канал' }).catch(() => { }); return }

    const m = ctx.match as RegExpExecArray
    const key = m[1]
    const catKey: CategoryKey = key === 'any'
      ? pickRandom(Object.keys(CATEGORIES) as CategoryKey[])
      : (key as CategoryKey)

    const def = CATEGORIES[catKey]
    const subs = Object.entries(def.subs).filter(([, s]) => s.title) as [SubKey, any][]
    const subKey = pickRandom(subs)[0]
    const w = pickRandom(def.subs[subKey].wishes)

    ctx.answerCallbackQuery().catch(() => { })
    await safeEdit(ctx, `🎁 ${w.title}\n${w.body}\n\n💡 Совет: ${w.tip}`, {
      reply_markup: buildWishKb(catKey, subKey),
    })
    await syncAfterEdit(ctx)
  })

  bot.callbackQuery('back:menu', async (ctx: Context) => {
    ctx.answerCallbackQuery().catch(() => { })
    const userId = ctx.from?.id
    if (!userId) return
    const ok = await opts.sub.check(bot.api, userId)
    if (!ok) {
      await safeEdit(ctx, MSG.start_no_sub(opts.channel), { reply_markup: kb.start(CHANNEL_URL) })
    } else {
      await safeEdit(ctx, MSG.menu_title, { reply_markup: buildMenuKb() })
    }
    await syncAfterEdit(ctx)
  })

  bot.callbackQuery(/^back:cat:(.+)$/, async (ctx: Context) => {
    const m = ctx.match as RegExpExecArray
    const cat = m[1] as CategoryKey
    const def = CATEGORIES[cat]
    if (!def) return ctx.answerCallbackQuery().catch(() => { })
    ctx.answerCallbackQuery().catch(() => { })
    await safeEdit(
      ctx,
      `${def.emoji} ${def.title}\nВыбери подкатегорию или сразу получи случайное пожелание.`,
      { reply_markup: kb.category(cat) },
    )
    await syncAfterEdit(ctx)
  })

  bot.on('message:text', async (ctx: Context) => {
    const t = ctx.message!.text || ''
    const isKnownCommand = /^\/(start|menu|help|id)\b/.test(t)
    if (isKnownCommand) return

    const userId = ctx.from?.id
    if (!userId) return
    const ok = await opts.sub.check(bot.api, userId)

    const sent = ok
      ? await ctx.reply(MSG.menu_title, { reply_markup: buildMenuKb() })
      : await ctx.reply(MSG.start_no_sub(opts.channel), { reply_markup: kb.start(CHANNEL_URL) })

    await cleanAfterReply(ctx, sent.message_id)
  })
}
