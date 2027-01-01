import { readFile, rm, writeFile } from 'node:fs/promises'
import { render } from './dist-ssr/entry-server.js'

const page = await readFile('dist/index.html', 'utf8')
if (!page.includes('<!--app-->')) throw new Error('index.html is missing the <!--app--> marker')
await writeFile('dist/index.html', page.replace('<!--app-->', () => render()))
await rm('dist-ssr', { recursive: true })
