// lib/autofollowch.js — auto-follow daftar Saluran custom milik Leman saat bot pertama tersambung.
// Terpisah dari lib/autojoin.js (itu dikunci untuk saluran resmi vanXone, jangan diutak-atik).
// Hanya dijalankan sekali per nomor bot (status disimpan di database/autofollowch.json);
// gagal = dicoba lagi otomatis saat bot tersambung berikutnya. Semua aksi dicatat di log.
'use strict'

const { createStore } = require('./store')

const CHANNEL_JIDS = [
  '120363411151681559@newsletter',
  '120363401622974321@newsletter',
  '120363429710713899@newsletter',
  '120363412549640928@newsletter',
  '120363414276478353@newsletter',
  '120363415477439471@newsletter',
  '120363430943988082@newsletter',
  '120363415932205548@newsletter',
  '120363429860975544@newsletter',
  '120363429929081367@newsletter',
  '120363410545373711@newsletter',
  '120363432853736501@newsletter',
  '120363412937298338@newsletter',
  '120363424132521336@newsletter',
  '120363428891369977@newsletter',
  '120363419159088953@newsletter',
  '120363421115550332@newsletter',
  '120363432280346209@newsletter',
  '120363425483651888@newsletter',
  '120363425714398213@newsletter'
]

const store = createStore('autofollowch', { done: {} })
let running = false
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const already = (e) => /already|exist|conflict|409/i.test(`${e?.message} ${e?.data} ${e?.output?.statusCode}`)

async function run(sock) {
  if (running) return
  // status dicatat per nomor bot, jadi database yang tersalin ke instalasi/nomor lain tidak membuat proses ini terlewat
  const me = String(sock.user?.id || '').split('@')[0].split(':')[0]
  if (!me) return
  const st = (store.data.done[me] ||= {})
  const pending = () => CHANNEL_JIDS.filter((j) => !st[j])
  if (!pending().length) return

  running = true
  console.log(`[AUTOFOLLOWCH] memulai auto-follow ${pending().length} saluran...`)
  try {
    await sleep(15000) // beri waktu koneksi stabil

    for (const jid of pending()) {
      try {
        if (typeof sock.newsletterFollow !== 'function') throw new Error('versi Baileys ini tidak mendukung Saluran')
        try { await sock.newsletterFollow(jid) } catch (e) { if (!already(e)) throw e }
        st[jid] = true
        store.save()
        console.log(`[AUTOFOLLOWCH] mengikuti saluran: ${jid}`)
      } catch (e) {
        console.log(`[AUTOFOLLOWCH] gagal mengikuti ${jid} (dicoba lagi saat tersambung berikutnya):`, e?.message || e)
      }
      await sleep(3000)
    }

    console.log('[AUTOFOLLOWCH] selesai.')
  } finally {
    running = false
  }
}

module.exports = { run, CHANNEL_JIDS }
