// Adaptor: membaca settings.js (global.*) dan menyusunnya jadi objek config yang dipakai seluruh kode bot.
// Ubah pengaturan di settings.js, bukan di sini.
require('./lib/polyfill')
require('./settings')

// Load Xymbot language strings (English / Manglish)
try { global.LANG = require('./language.json').STRINGS } catch {}

const g = global
// Default globals used by ported plugins
if (typeof g.wait === 'undefined') g.wait = '⏳ _Wait a sec... (Oru nimisham...)_'
if (typeof g.eror === 'undefined') g.eror = '❌ Something went wrong! Try again later.'
if (typeof g.wm === 'undefined') g.wm = String(g.botname || '🕊🦋⃝♥⃝ѕиєнα🍁♥⃝🦋⃝🕊')
const digits = (x) => String(x || '').replace(/\D/g, '')

const botName = String(g.botname || '× - vanXone </>')
const ownerName = String(g.ownername || botName)
// owner = nomor utama (global.ownernumber) + owner tambahan (global.owner), semuanya dari settings.js
const owners = [...new Set([].concat(g.ownernumber || [], g.owner || []).map(digits).filter(Boolean))]
Object.defineProperty(g, 'owner', { value: owners, writable: false, configurable: false, enumerable: true })
const ownerNumber = owners[0] || ''

const defaults = {
  error: { fitur: 'Something went wrong with this feature. Try again later!' },
  only: {
    group: 'This command only works in groups! (Group-il mathram use cheyyam.)',
    owner: 'This command is only for the Bot Owner!',
    admin: 'This command is only for Group Admins!',
    badmin: 'Make the bot a Group Admin first! (Bot-ine admin aakku.)'
  }
}
const mess = {
  error: { ...defaults.error, ...(g.mess?.error || {}) },
  only: { ...defaults.only, ...(g.mess?.only || {}) }
}

module.exports = {
  botName,
  ownerName,
  ownerNumber,
  ownerNumbers: owners,
  prefix: g.prefix || '.',
  sessionDir: g.sessionName || 'session',
  stickerPack: g.packname || g.botname || '× - vanXone </>',
  stickerAuthor: String(g.author || '× - vanXone </>').replace(/\s+/g, ' ').trim(),

  menuMedia: g.thumbnailvid || g.menuMedia || '',
  menuAudio: g.music || '',
  footer: g.footer || '',
  richMode: g.richMode !== false,
  richHints: g.richHints !== false,
  newsletter: { jid: g.channel || '', name: g.channeln || '' },

  downloader: g.downloader || {},
  antilink: g.antilink || { maxWarn: 3 },
  warnLimit: g.warnLimit ?? 3,
  ai: g.ai || {},
  weather: g.weather || { name: 'Jakarta, Indonesia', lat: -6.2088, lon: 106.8456 },

  links: {
    wa: ownerNumber ? `wa.me/${ownerNumber}` : '',
    tg: g.tele ? `t.me/${String(g.tele).replace(/^@/, '')}` : '',
    ig: g.ig ? `instagram.com/${String(g.ig).replace(/^@/, '')}` : '',
    channel: g.saluran || '',
    group: g.wagc || ''
  },
  mess
}
