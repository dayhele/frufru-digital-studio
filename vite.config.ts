import mdx from '@mdx-js/rollup'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { insightPosts } from './src/lib/cms/mockData.ts'
import { archivePaths, pageInfo } from './src/lib/pageInfo.ts'

/** Social crawlers can read each public page's metadata without running the SPA. */
function socialPages(): Plugin {
  const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
  return {
    name: 'frufru-editorial-pages',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset' || typeof index.source !== 'string') return
      const template = index.source
      const paths = ['/', ...archivePaths, ...insightPosts.map(post => '/explorar/blog/' + post.slug)]
      for (const path of paths) {
        const info = pageInfo(path, false, insightPosts)
        const meta = Object.entries({ 'og:title': info.title, 'og:description': info.description, 'og:type': info.type })
          .map(([key, value]) => '<meta property="' + key + '" content="' + escape(value) + '" />').join('\n    ')
        const html = template.replace(/<title>.*?<\/title>/, '<title>' + escape(info.title) + '</title>')
          .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, '<meta name="description" content="' + escape(info.description) + '" />')
          .replace('</head>', meta + '\n  </head>')
        if (path === '/') index.source = html
        else this.emitFile({ type: 'asset', fileName: path.slice(1) + '/index.html', source: html })
      }
    },
  }
}

export default defineConfig({
  plugins: [
    // MDX precisa virar JSX antes do plugin do React (Fast Refresh incluso).
    { enforce: 'pre', ...mdx() },
    react({ include: /\.(mdx|js|jsx|ts|tsx)$/ }),
    tailwindcss(),
    socialPages(),
  ],
  resolve: {
    // Lê o alias "@/..." direto do tsconfig.json.
    tsconfigPaths: true,
  },
})
