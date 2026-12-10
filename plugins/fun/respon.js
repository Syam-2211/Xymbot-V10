// fun/respon — satu file: metadata + kode fitur (gabungan dari engine7/plugins/fun/respon.js)
const __vx = require("../../lib/adapter/e7.js")
const __meta = {
  "name": "autovanxone",
  "command": [
    "autovanxone"
  ],
  "category": "fun",
  "desc": "Auto respon jika ada yang menyebut × - vanXone </>",
  "usage": ".autovanxone on/off",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/fun").split('\\').join('/')
module.exports = __vx.plugin("fun/respon", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/respon.js'
  const __vxExports = {};
  const pluginConfig = {
      name: "autovanxone",
      alias: [],
      category: "fun",
      description: "Auto respon jika ada yang menyebut × - vanXone </>",
      usage: ".autovanxone on/off",
      example: ".autovanxone on",
      cooldown: 3
  }
  
  // global agar tidak reset saat hot reload
  if (!global.autoVanXone) global.autoVanXone = false
  
  async function handler(m) {
  
      const text = (m.text || "").toLowerCase()
      const args = text.split(" ")[1]
  
      if (!args) {
          return m.reply(
  `╭─〔 ♡ × - vanXone </> AUTO RESPON 〕
  │
  │ ◈ Perintah:
  │ • .autovanxone on
  │ • .autovanxone off
  │
  │ × - vanXone </> akan otomatis
  │ merespon jika namanya disebut.
  │
  ╰────────────`
          )
      }
  
      if (args === "on") {
          global.autoVanXone = true
  
          return m.reply(
  `╭─〔 ♡ × - vanXone </> 〕
  │
  │ Ara ara~
  │ Auto respon sekarang *AKTIF*
  │
  │ Panggil aku kapan saja
  │ Darling~
  │
  ╰────────────`
          )
      }
  
      if (args === "off") {
          global.autoVanXone = false
  
          return m.reply(
  `╭─〔 × - vanXone </> 〕
  │
  │ Hmph!
  │ Auto respon dimatikan.
  │
  │ Sampai jumpa Darling~
  │
  ╰────────────`
          )
      }
  
  }
  
  async function before(m, { sock }) {
  
      if (!global.autoVanXone) return
  
      const text = (m.text || "").toLowerCase()
  
      const trigger = [
  
          "× - vanXone </>",
          "× - vanXone </>",
          "02",
          "× - vanXone </>",
          "zero2",
          "× - vanXone </> ai",
          "× - vanXone </> ai",
          "bot × - vanXone </>",
          "× - vanXone </> bot",
          "02 ai",
          "darling × - vanXone </>",
          "vanxoneoo",
          "vanXoneoo",
          "02 darling",
          "× - vanXone </> chan",
          "vanxone-chan"
  
      ]
  
      if (!trigger.some(v => text.includes(v))) return
  
      const name = m.pushName || "Darling"
  
      const respon = [
  
  `╭─〔 ♡ × - vanXone </> 〕
  │
  │ Ara ara~
  │ ${name} memanggilku?
  │
  │ Ada yang bisa
  │ × - vanXone </> bantu?
  │
  ╰────────────`,
  
  `╭─〔 × - vanXone </> 〕
  │
  │ Fufu~
  │ Aku mendengar
  │ namaku disebut.
  │
  │ Halo ${name}.
  │
  ╰────────────`,
  
  `╭─〔 × - vanXone </> 〕
  │
  │ Eh?
  │ ${name} kangen aku ya?
  │
  │ Darling lucu~
  │
  ╰────────────`,
  
  `╭─〔 × - vanXone </> 〕
  │
  │ Ara ara~
  │ Jangan panggil aku
  │ sembarangan.
  │
  │ ...tapi kalau kamu
  │ boleh ${name}.
  │
  ╰────────────`,
  
  `╭─〔 × - vanXone </> 〕
  │
  │ Hmph!
  │ Siapa yang memanggil
  │ × - vanXone </>?
  │
  │ Oh ternyata kamu~
  │
  ╰────────────`,
  
  `╭─〔 × - vanXone </> 〕
  │
  │ Darling ${name}~
  │ Kamu memanggilku?
  │
  │ Aku datang ♡
  │
  ╰────────────`,
  
  `╭─〔 × - vanXone </> 〕
  │
  │ Fufu~
  │ Aku merasa
  │ seseorang menyebutku.
  │
  │ Hai ${name}.
  │
  ╰────────────`,
  
  `╭─〔 × - vanXone </> 〕
  │
  │ Eh ${name}!
  │ Kamu memanggil
  │ × - vanXone </>?
  │
  │ Aku disini~
  │
  ╰────────────`
  
  ]
  
      const random = respon[Math.floor(Math.random() * respon.length)]
  
      await sock.sendMessage(m.chat, { text: random }, { quoted: m })
  
  }
  
  Object.defineProperty(__vxExports, "config", { enumerable: true, get: () => pluginConfig });
  Object.defineProperty(__vxExports, "handler", { enumerable: true, get: () => handler });
  Object.defineProperty(__vxExports, "before", { enumerable: true, get: () => before });
  return __vxExports
})
