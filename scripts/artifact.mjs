// Turns dist-single/index.html into a body fragment (title, meta, styles,
// markup and inline script) for hosts that supply their own <html>/<head>.
import { readFileSync, writeFileSync } from 'node:fs'

const html = readFileSync('dist-single/index.html', 'utf8')
const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? ''
const body = html.match(/<body>([\s\S]*?)<\/body>/)?.[1] ?? ''
const keep = head
  .replace(/<meta charset[^>]*>/i, '')
  .replace(/<meta name="viewport"[^>]*>/i, '')
  .trim()
writeFileSync('dist-single/artifact.html', `${keep}\n${body.trim()}\n`)
console.log('wrote dist-single/artifact.html')
