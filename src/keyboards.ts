import { InlineKeyboard } from 'grammy'
import { CATEGORIES, CategoryKey, SubKey } from './data'

export const kb = {
  start(channelUrl: string) {
    return new InlineKeyboard()
      .url('📢 Подписаться', channelUrl)
      .text('✅ Проверить подписку', 'check_sub')
      .row()
      .text('❓ Помощь', 'help')
  },

  menu() {
    const k = new InlineKeyboard()
    const entries = Object.entries(CATEGORIES) as [CategoryKey, any][]
    entries.forEach(([key, cat], i) => {
      k.text(`${cat.emoji} ${cat.title}`, `cat:${key}`)
      if (i % 2 === 1) k.row()
    })
    k.row()
     .text('🎲 Случайное', 'random:any')
     .row()
     .url('📢 Канал', 'CHANNEL_URL')
     .text('❓ Помощь', 'help')
    return k
  },

  category(cat: CategoryKey) {
    const def = CATEGORIES[cat]
    const k = new InlineKeyboard()

    const subs = Object.entries(def.subs)
      .filter(([, s]) => s && s.title) as [SubKey, any][]

    subs.forEach(([subKey, subDef], i) => {
      k.text(`${subDef.emoji} ${subDef.title}`, `sub:${cat}:${subKey}`)
      if (i % 2 === 1) k.row()
    })

    k.row()
     .text(`🎲 Случайное в «${def.title}»`, `random:${cat}`)
     .row()
     .text('⬅️ Назад', 'back:menu')
    return k
  },

  sub(cat: CategoryKey, sub: SubKey) {
    return new InlineKeyboard()
      .text('🎁 Получить пожелание', `wish:${cat}:${sub}:rand`)
      .row()
      .text('🔁 Ещё', `wish:${cat}:${sub}:more`)
      .row()
      .text('⬅️ Назад', `back:cat:${cat}`)
      .text('🏠 Меню', 'back:menu')
  },
}
