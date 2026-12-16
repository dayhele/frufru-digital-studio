import type { InsightPost } from './cms/types.ts'

const pages = [
  ['/', 'Portfólio', 'Portfolio', 'Identidade visual, direção de arte e design digital de Dayhele.', 'Visual identity, art direction and digital design by Dayhele.'],
  ['/explorar', 'Arquivo Frufru', 'Frufru archive', 'Ideias, referências e experimentos do estúdio.', 'Ideas, references and experiments from the studio.'],
  ['/explorar/blog', 'Caderno do estúdio', 'Studio notebook', 'Artigos sobre processos criativos, design e referências visuais.', 'Articles on creative processes, design and visual references.'],
  ['/explorar/newsletter', 'Cartas do estúdio', 'Letters from the studio', 'Novidades, recursos e correspondência criativa por e-mail.', 'Studio news, creative resources and letters by email.'],
  ['/explorar/lab', 'LAB & Tools', 'LAB & Tools', 'Ferramentas e experimentos de design do Frufru.', 'Design tools and experiments from Frufru.'],
  ['/explorar/lab/packaging-studio','Packaging Studio','Packaging Studio','Experimente dobras de embalagem e exporte uma faca em SVG.','Try folding packaging in 3D and export the dieline as an SVG.'],
  ['/explorar/lab/mockups-psd','Mockups PSD','PSD mockups','Prévias dos packs de mockups em preparação.','Preview mockup packs currently in development.'],
]
export function pageInfo(path: string, en: boolean, posts: InsightPost[]) {
  const route = path.replace(/\/$/,'') || '/'
  const page = pages.find(([url]) => url === route)
  const post = posts.find(p => '/explorar/blog/' + p.slug === route)
  return {
    title: (post?.title || page?.[en ? 2 : 1] || (en ? 'Page not found' : 'Página não encontrada')) + ' · Frufru Digital Studio',
    description: post?.excerpt || page?.[en ? 4 : 3] || 'Frufru Digital Studio',
    type: post ? 'article' : 'website',
  }
}
export const archivePaths = pages.map(p => p[0]).filter(path => path !== '/')
