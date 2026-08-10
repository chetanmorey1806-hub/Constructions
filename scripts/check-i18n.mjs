import * as site from '../src/data/site.js'
import { strings, languages } from '../src/i18n/strings.js'

const codes = languages.map((l) => l.code)
const problems = []
let checked = 0

const walk = (node, path) => {
  if (node == null || typeof node !== 'object') return
  if (Array.isArray(node)) return node.forEach((v, i) => walk(v, `${path}[${i}]`))
  // A translatable value is any object carrying an `en` string.
  if (typeof node.en === 'string') {
    checked++
    for (const c of codes) {
      if (typeof node[c] !== 'string' || !node[c].trim())
        problems.push(`${path} missing "${c}"`)
    }
    // Untranslated prose: hi/mr identical to the English AND containing letters
    // that should have been translated. Identifiers (GST no., codes) are exempt.
    const identical = node.hi === node.en && node.mr === node.en
    if (identical && /[a-z]{4,}/.test(node.en) && !/^[A-Z0-9 ]+$/.test(node.en))
      problems.push(`${path} looks untranslated (all three identical: "${node.en.slice(0, 40)}")`)
    return
  }
  Object.entries(node).forEach(([k, v]) => walk(v, `${path}.${k}`))
}

Object.entries(site).forEach(([k, v]) => typeof v !== 'function' && walk(v, k))

let strChecked = 0
Object.entries(strings).forEach(([k, v]) => {
  strChecked++
  for (const c of codes)
    if (typeof v[c] !== 'string' || !v[c].trim()) problems.push(`strings["${k}"] missing "${c}"`)
  // placeholder tokens must survive translation
  const tokens = (s) => (s.match(/\{\w+\}/g) || []).sort().join(',')
  for (const c of codes)
    if (tokens(v.en) !== tokens(v[c] || '')) problems.push(`strings["${k}"] placeholder mismatch in "${c}"`)
})

console.log(`languages: ${codes.join(', ')}`)
console.log(`site.js translatable values checked: ${checked}`)
console.log(`strings.js keys checked: ${strChecked}`)
if (problems.length) {
  console.log(`\n✗ ${problems.length} problems:`)
  problems.slice(0, 25).forEach((p) => console.log('  ' + p))
  process.exit(1)
}
console.log('\n✓ every translatable value has en + hi + mr, placeholders intact')
