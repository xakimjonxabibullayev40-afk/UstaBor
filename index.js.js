const { Telegraf, Markup } = require('telegraf')

const bot = new Telegraf('8643902418:AAGAYiSl8NykxSHMR26yolt7h0qQoUA2dxg')

const userState = {}

const viloyatlarMenu = Markup.keyboard([
  ['Namangan', 'Toshkent'],
  ['Farg‘ona', 'Andijon'],
  ['Buxoro', 'Jizzax'],
  ['Xorazm', 'Navoiy'],
  ['Qashqadaryo', 'Samarqand'],
  ['Sirdaryo', 'Surxondaryo'],
  ['Qoraqalpog‘iston'],
  ['⬅️ Orqaga']
]).resize()

function noMaster(ctx) {
  ctx.reply(
`❌ Ushbu viloyat bo‘yicha bizda ustalar mavjud emas.

Agar sizda tanish ustalar bo‘lsa bot havolasini ulashing va rivojlanishimizga hissa qo‘shing 😊`
  )
}

/* ================= START ================= */

bot.start((ctx) => {

  userState[ctx.from.id] = 'main'

  ctx.reply(
`Assalom alaykum 😊

UstaBor xizmatlar botiga xush kelibsiz.

Kerakli bo‘limni tanlang 👇`,
Markup.keyboard([
  ['🛠 Xizmatlar'],
  ['👷 Ishchi sifatida qo‘shilish'],
  ['📢 Reklama buyurtma'],
  ['💬 Takliflar']
]).resize()
  )
})

/* ================= MAIN MENUS ================= */

bot.hears('👷 Ishchi sifatida qo‘shilish', (ctx) => {
  ctx.reply('📞 Murojaat uchun:\n+998 88 257 37 37')
})

bot.hears('📢 Reklama buyurtma', (ctx) => {
  ctx.reply('📞 Reklama uchun:\n+998 88 257 37 37')
})

bot.hears('💬 Takliflar', (ctx) => {
  ctx.reply('📞 Taklif va murojaatlar uchun:\n+998 88 257 37 37')
})

/* ================= XIZMATLAR ================= */

bot.hears('🛠 Xizmatlar', (ctx) => {

  userState[ctx.from.id] = 'xizmatlar'

  ctx.reply(
`🛠 Xizmat turini tanlang`,
Markup.keyboard([
  ['1-Santexnika'],
  ['2-Qurilish'],
  ['3-Mebel'],
  ['4-Avtomobil'],
  ['5-Svarka'],
  ['6-Kompyuter'],
  ['7-Avtokran'],
  ['8-Yuk tashish'],
  ['⬅️ Orqaga']
]).resize()
  )
})

/* ================= ORQAGA ================= */

bot.hears('⬅️ Orqaga', (ctx) => {

  userState[ctx.from.id] = 'main'

  ctx.reply(
`🔙 Asosiy menyu`,
Markup.keyboard([
  ['🛠 Xizmatlar'],
  ['👷 Ishchi sifatida qo‘shilish'],
  ['📢 Reklama buyurtma'],
  ['💬 Takliflar']
]).resize()
  )
})

/* ================= SANTEXNIKA ================= */

bot.hears('1-Santexnika', (ctx) => {

  userState[ctx.from.id] = 'santexnika'

  ctx.reply('🏙 Viloyatni tanlang', viloyatlarMenu)
})

/* ================= QURILISH ================= */

bot.hears('2-Qurilish', (ctx) => {

  userState[ctx.from.id] = 'qurilish'

  ctx.reply(
`🏗 Qurilish xizmatlari`,
Markup.keyboard([
  ['1-Atdelka'],
  ['2-Bo‘yoqchilik'],
  ['3-Uy qurish'],
  ['⬅️ Orqaga']
]).resize()
  )
})

bot.hears('1-Atdelka', (ctx) => {

  userState[ctx.from.id] = 'atdelka'

  ctx.reply('🏙 Viloyatni tanlang', viloyatlarMenu)
})

bot.hears('2-Bo‘yoqchilik', (ctx) => {

  userState[ctx.from.id] = 'boyoq'

  ctx.reply('🏙 Viloyatni tanlang', viloyatlarMenu)
})

bot.hears('3-Uy qurish', (ctx) => {

  userState[ctx.from.id] = 'uyqurish'

  ctx.reply('🏙 Viloyatni tanlang', viloyatlarMenu)
})

/* ================= MEBEL ================= */

bot.hears('3-Mebel', (ctx) => {

  userState[ctx.from.id] = 'mebel'

  ctx.reply(
`🪑 Mebel xizmatlari`,
Markup.keyboard([
  ['1-Yotoq xona mebellari'],
  ['2-Osh xona mebellari'],
  ['3-Bolalar mebellari'],
  ['4-Yumshoq mebellar'],
  ['⬅️ Orqaga']
]).resize()
  )
})

bot.hears([
'1-Yotoq xona mebellari',
'2-Osh xona mebellari',
'3-Bolalar mebellari'
], (ctx) => {

  userState[ctx.from.id] = 'mebel123'

  ctx.reply('🏙 Viloyatni tanlang', viloyatlarMenu)
})

bot.hears('4-Yumshoq mebellar', (ctx) => {

  userState[ctx.from.id] = 'yumshoq'

  ctx.reply('🏙 Viloyatni tanlang', viloyatlarMenu)
})

/* ================= AVTOMOBIL ================= */

bot.hears('4-Avtomobil', (ctx) => {

  ctx.reply(
`🚗 Ushbu menyu tez orada ishga tushadi.

Hozirda professional ustalarni saralash davom etmoqda 😊`
  )
})

/* ================= SVARKA ================= */

bot.hears('5-Svarka', (ctx) => {

  userState[ctx.from.id] = 'svarka'

  ctx.reply('🏙 Viloyatni tanlang', viloyatlarMenu)
})

/* ================= KOMPYUTER ================= */

bot.hears('6-Kompyuter', (ctx) => {

  userState[ctx.from.id] = 'kompyuter'

  ctx.reply(
`💻 Xizmat turini tanlang`,
Markup.keyboard([
  ['1-Kompyuter yig‘ish'],
  ['2-Kompyuter remont'],
  ['⬅️ Orqaga']
]).resize()
  )
})

bot.hears([
'1-Kompyuter yig‘ish',
'2-Kompyuter remont'
], (ctx) => {

  userState[ctx.from.id] = 'pc'

  ctx.reply('🏙 Viloyatni tanlang', viloyatlarMenu)
})

/* ================= AVTOKRAN ================= */

bot.hears('7-Avtokran', (ctx) => {

  userState[ctx.from.id] = 'avtokran'

  ctx.reply('🏙 Viloyatni tanlang', viloyatlarMenu)
})

/* ================= YUK TASHISH ================= */

bot.hears('8-Yuk tashish', (ctx) => {

  userState[ctx.from.id] = 'yuk'

  ctx.reply(
`🚚 Yuk tashish xizmatlari`,
Markup.keyboard([
  ['1-Labo'],
  ['2-Bongo'],
  ['3-Gazel'],
  ['4-Isuzu'],
  ['⬅️ Orqaga']
]).resize()
  )
})

bot.hears('1-Labo', (ctx) => {

  userState[ctx.from.id] = 'labo'

  ctx.reply('🏙 Viloyatni tanlang', viloyatlarMenu)
})

bot.hears('2-Bongo', (ctx) => {

  userState[ctx.from.id] = 'bongo'

  ctx.reply('🏙 Viloyatni tanlang', viloyatlarMenu)
})

bot.hears('3-Gazel', (ctx) => {

  userState[ctx.from.id] = 'gazel'

  ctx.reply('🏙 Viloyatni tanlang', viloyatlarMenu)
})

bot.hears('4-Isuzu', (ctx) => {

  userState[ctx.from.id] = 'isuzu'

  ctx.reply('🏙 Viloyatni tanlang', viloyatlarMenu)
})

/* ================= VILOYAT HANDLER ================= */

bot.hears([
'Namangan',
'Toshkent',
'Farg‘ona',
'Andijon',
'Buxoro',
'Jizzax',
'Xorazm',
'Navoiy',
'Qashqadaryo',
'Samarqand',
'Sirdaryo',
'Surxondaryo',
'Qoraqalpog‘iston'
], (ctx) => {

  const state = userState[ctx.from.id]
  const vil = ctx.message.text

  /* ===== SANTEXNIKA ===== */

  if (state === 'santexnika') {

    if (
      vil === 'Namangan' ||
      vil === 'Andijon' ||
      vil === 'Farg‘ona'
    ) {

      return ctx.reply(
`🔧 Usta ma'lumoti

Ismi: Jamolxon
Tug‘ilgan yili: 1995 yil
Ish tajribasi: 15 yil
Telefon: +998 90 596 47 73

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 15% chegirma mavjud`
      )
    }

    return noMaster(ctx)
  }

  /* ===== ATDELKA ===== */

  if (state === 'atdelka' || state === 'boyoq') {

    if (vil === 'Namangan') {

      return ctx.reply(
`🏗 Usta ma'lumoti

Ismi: Iskandar
Tug‘ilgan yili: 2003 yil
Telefon: +998 88 427 03 05
Ish tajribasi: 6 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 15% chegirma mavjud`
      )
    }

    return noMaster(ctx)
  }

  /* ===== UY QURISH ===== */

  if (state === 'uyqurish') {

    if (vil === 'Namangan') {

      return ctx.reply(
`🏠 Usta ma'lumoti

Ismi: Abduqahhor
Tug‘ilgan yili: 1991 yil
Telefon: +998 93 490 38 39
Ish tajribasi: 15 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 10% chegirma mavjud`
      )
    }

    return noMaster(ctx)
  }

  /* ===== MEBEL ===== */

  if (state === 'mebel123') {

    let text =
`🪑 Usta 1

Ismi: Abdulaziz
Tug‘ilgan yili: 2003 yil
Telefon: +998 94 764 90 09
Ish tajribasi: 5 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 10% chegirma mavjud`

    if (vil === 'Namangan') {

      text +=

`\n\n🪑 Usta 2

Ismi: Jalolxon
Tug‘ilgan yili: 2003 yil
Telefon: +998 90 551 20 05
Ish tajribasi: 7 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 10% chegirma mavjud

🪑 Usta 3

Ismi: Erkinjon
Tug‘ilgan yili: 1975 yil
Telefon: +998 93 807 00 59
Ish tajribasi: 20 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 10% chegirma mavjud`
    }

    return ctx.reply(text)
  }

  /* ===== YUMSHOQ ===== */

  if (state === 'yumshoq') {

    let text =
`🛋 Usta 1

Ismi: Islomjon
Tug‘ilgan yili: 1992 yil
Telefon: +998 94 435 05 05
Ish tajribasi: 15 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 10% chegirma mavjud`

    if (vil === 'Namangan') {

      text +=

`\n\n🛋 Usta 2

Ismi: Orifxon
Tug‘ilgan yili: 1997 yil
Telefon: +998 94 492 01 00
Ish tajribasi: 15 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 10% chegirma mavjud`
    }

    return ctx.reply(text)
  }

  /* ===== SVARKA ===== */

  if (state === 'svarka') {

    return ctx.reply(
`⚙️ Usta ma'lumoti

Ismi: Nurmuhammad
Tug‘ilgan yili: 2004 yil
Telefon: +998 88 544 52 52
Ish tajribasi: 7 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 10% chegirma mavjud`
    )
  }

  /* ===== KOMPYUTER ===== */

  if (state === 'pc') {

    if (vil === 'Namangan') {

      return ctx.reply(
`💻 Usta ma'lumoti

Ismi: Asus
Tug‘ilgan yili: 1991 yil
Telefon: +998 97 250 06 66
Ish tajribasi: 15 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 10% chegirma mavjud`
      )
    }

    return noMaster(ctx)
  }

  /* ===== AVTOKRAN ===== */

  if (state === 'avtokran') {

    if (vil === 'Namangan') {

      return ctx.reply(
`🏗 Usta ma'lumoti

Ismi: Abdulloxon
Tug‘ilgan yili: 1991 yil
Telefon: +998 94 388 88 44
Ish tajribasi: 10 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 10% chegirma mavjud`
      )
    }

    return noMaster(ctx)
  }

  /* ===== LABO ===== */

  if (state === 'labo') {

    if (vil === 'Namangan') {

      return ctx.reply(
`🚚 Usta ma'lumoti

Ismi: Orifxon
Tug‘ilgan yili: 1993 yil
Telefon: +998 91 355 00 01
Ish tajribasi: 5 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 10% chegirma mavjud`
      )
    }

    return noMaster(ctx)
  }

  /* ===== BONGO ===== */

  if (state === 'bongo') {

    if (vil === 'Namangan') {

      return ctx.reply(
`🚚 Usta ma'lumoti

Ismi: Abdurazzoq
Tug‘ilgan yili: 1993 yil
Telefon: +998 91 351 78 48
Ish tajribasi: 5 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 10% chegirma mavjud`
      )
    }

    return noMaster(ctx)
  }

  /* ===== GAZEL ===== */

  if (state === 'gazel') {

    if (vil === 'Namangan') {

      return ctx.reply(
`🚚 Usta ma'lumoti

Ismi: Askarjon
Tug‘ilgan yili: 1975 yil
Telefon: +998 95 808 70 68
Ish tajribasi: 15 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 10% chegirma mavjud`
      )
    }

    return noMaster(ctx)
  }

  /* ===== ISUZU ===== */

  if (state === 'isuzu') {

    return ctx.reply(
`🚚 Usta ma'lumoti

Ismi: Orifxon
Tug‘ilgan yili: 1993 yil
Telefon: +998 90 555 46 97
Ish tajribasi: 10 yil

🎁 @UstaBor_uzbot orqali murojaat qilsangiz 10% chegirma mavjud`
    )
  }

})

bot.launch()

console.log('🚀 UstaBor bot ishga tushdi...')