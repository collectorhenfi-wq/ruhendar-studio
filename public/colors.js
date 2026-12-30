// 1.100+ Warna bernama untuk Ruhendar Studio & MCP
function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360
  s = Math.max(0, Math.min(100, s)) / 100
  l = Math.max(0, Math.min(100, l)) / 100
  const k = n => (n + h / 30) % 12
  const a = s * Math.min(l, 1 - l)
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))
  const toHex = x => Math.round(x * 255).toString(16).padStart(2, '0')
  return '#' + toHex(f(0)) + toHex(f(8)) + toHex(f(4))
}

const FAMILIES = [
  ['Merah', 0, 82],
  ['Merah Tua', 350, 74],
  ['Koral', 12, 85],
  ['Oranye', 26, 90],
  ['Amber', 38, 92],
  ['Emas', 48, 86],
  ['Kuning', 56, 92],
  ['Limau', 78, 78],
  ['Hijau Daun', 112, 68],
  ['Zamrud', 148, 70],
  ['Toska', 172, 74],
  ['Sian', 190, 84],
  ['Biru Langit', 206, 86],
  ['Biru Kobalt', 222, 82],
  ['Indigo', 244, 72],
  ['Ungu', 268, 72],
  ['Violet', 288, 70],
  ['Magenta', 316, 78],
  ['Merah Muda', 336, 84],
  ['Cokelat', 24, 48],
  ['Pasir', 38, 42],
  ['Netral', 220, 8],
]

const TONES = [
  ['Sangat Gelap', 12, 0],
  ['Gelap Dalam', 18, 2],
  ['Gelap', 24, 4],
  ['Pekat', 30, 5],
  ['Tua', 36, 4],
  ['Klasik', 42, 2],
  ['Standar', 48, 0],
  ['Cerah', 54, 4],
  ['Terang', 60, 4],
  ['Muda', 68, 0],
  ['Lembut', 76, -8],
  ['Pastel', 84, -14],
  ['Pucat', 91, -20],
]

const SHIFTS = [
  ['', 0, 0],
  ['Hangat', 5, 4],
  ['Dingin', -5, -4],
  ['Redup', 0, -28],
]

export const colors = []
const seen = new Set()

function pushColor(group, name, hex) {
  const h = hex.toLowerCase()
  if (seen.has(h)) return
  seen.add(h)
  colors.push({ group, name, hex: h })
}

// Warna ikonik studio & material populer di urutan atas
const FEATURED = [
  ['Ikonik', 'Krimson RuForma', '#e53955'],
  ['Ikonik', 'Koral Senja', '#ff806c'],
  ['Ikonik', 'Ungu Studio', '#6749ad'],
  ['Ikonik', 'Krem Hangat', '#fff0c8'],
  ['Ikonik', 'Obsidian', '#11121b'],
  ['Ikonik', 'Putih Salju', '#ffffff'],
  ['Ikonik', 'Hitam Karbon', '#0b0c10'],
  ['Ikonik', 'Perak Metalik', '#c8ceda'],
  ['Ikonik', 'Emas Murni', '#f5c542'],
  ['Ikonik', 'Tembaga', '#d97745'],
  ['Ikonik', 'Perunggu', '#a66e38'],
  ['Ikonik', 'Biru Roblox', '#2d63b8'],
  ['Ikonik', 'Hijau Celana', '#235946'],
  ['Ikonik', 'Kulit Dummy', '#f0c597'],
  ['Ikonik', 'Neon Sian', '#00f0ff'],
  ['Ikonik', 'Neon Pink', '#ff2a85'],
  ['Ikonik', 'Neon Hijau', '#39ff14'],
  ['Ikonik', 'Neon Ungu', '#b026ff'],
]
for (const [g, n, h] of FEATURED) pushColor(g, n, h)

for (const [family, hue, baseSat] of FAMILIES) {
  for (const [toneName, light, satDelta] of TONES) {
    for (const [shiftName, hueDelta, shiftSat] of SHIFTS) {
      const sat = family === 'Netral' ? Math.max(0, baseSat + (shiftName === 'Hangat' ? 4 : 0)) : Math.max(10, Math.min(100, baseSat + satDelta + shiftSat))
      const label = shiftName ? `${family} ${toneName} ${shiftName}` : `${family} ${toneName}`
      pushColor(family, label, hslToHex(hue + hueDelta, sat, light))
    }
  }
}

for(const [family,sat,light] of [['Aurora',92,59],['Permata',86,38],['Kabut',58,84],['Senja',74,67],['Samudra',69,29],['Listrik',100,50]]){
  for(let hue=0;hue<360;hue+=2)pushColor(family,`${family} ${hue}°`,hslToHex(hue,sat,light))
}
export const colorMap = new Map(colors.map(c => [c.name.toLowerCase(), c.hex]))
