import type { InsightPost } from './cms/types.ts'

const pages = [
  ['/', 'Portfólio', 'Portfolio', 'Identidade visual, direção de arte e design digital de Dayhele.', 'Visual identity, art direction and digital design by Dayhele.'],
  ['/explorar', 'O universo FruFru', 'The FruFru universe', 'Ideias, referências e experimentos do estúdio.', 'Ideas, references and experiments from the studio.'],
  ['/explorar/blog', 'Caderno do estúdio', 'Studio notebook', 'Artigos sobre processos criativos, design e referências visuais.', 'Articles on creative processes, design and visual references.'],
  ['/explorar/newsletter', 'Cartas do estúdio', 'Letters from the studio', 'Novidades, recursos e correspondência criativa por e-mail.', 'Studio news, resources and creative correspondence by email.'],
  ['/explorar/lab', 'LAB & Tools', 'LAB & Tools', 'Ferramentas e experimentos de design do FruFru.', 'Design tools and experiments from FruFru.'],
  ['/explorar/lab/packaging-studio','Packaging Studio','Packaging Studio','Experimente dobras de embalagem e exporte uma faca em SVG.','Try packaging folds and export a vector dieline.'],
  ['/explorar/lab/mockups-psd','Mockups PSD','PSD mockups','Prévias dos packs de mockups em preparação.','Preview mockup packs currently in development.'],
]
export function pageInfo(path: string, en: boolean, posts: InsightPost[]) {
  const route = path.replace(/\/$/,'') || '/'
  const page = pages.find(([url]) => url === route)
  const post = posts.find(p => '/explorar/blog/' + p.slug === route)
  return {
    title: (post?.title || page?.[en ? 2 : 1] || (en ? 'Page not found' : 'Página não encontrada')) + ' · FruFru Digital Studio',
    description: post?.excerpt || page?.[en ? 4 : 3] || 'FruFru Digital Studio',
    type: post ? 'article' : 'website',
  }
}
export const archivePaths = pages.map(p => p[0]).filter(path => path !== '/')
