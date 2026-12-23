import {readdirSync, readFileSync, writeFileSync} from 'node:fs'

const files = ['./', 'manifest.webmanifest', '192.png', '512.png']
for (const file of readdirSync('dist/assets')) files.push('assets/' + file)
const settings = 'const CACHE = "skyday-' + Date.now() + '"\nconst FILES = ' + JSON.stringify(files) + '\n'
writeFileSync('dist/sw.js', settings + readFileSync('worker.js', 'utf8'))
