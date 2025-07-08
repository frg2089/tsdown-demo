import * as fs from 'node:fs'
import * as path from 'node:path'
import * as url from 'node:url'

import { defineConfig } from 'tsdown'
import AutoImport from 'unplugin-auto-import/rollup'
import Vue from 'unplugin-vue/rolldown'

const rootdir = import.meta.dirname
const srcdir = path.resolve(rootdir, 'src')
const distdir = path.resolve(rootdir, 'dist')
const componentsdir = path.resolve(srcdir, 'components')

const entries = await fs.promises.readdir(componentsdir).then(async dirs =>
  Object.fromEntries(
    await Promise.all(
      dirs.map(async dir => {
        const name = `${dir}.vue`
        const src = path.resolve(componentsdir, dir, name)
        return [dir, src]
      }),
    ),
  ),
)

export default defineConfig({
  entry: entries,
  format: ['esm'],
  dts: {
    vue: true,
  },
  plugins: [
    AutoImport({
      imports: ['vue'],
      dts: './obj/auto-imports.d.ts',
    }),
    Vue({ isProduction: true }),
  ],
  external: ['vue', '@vscode-elements/elements'],
})
