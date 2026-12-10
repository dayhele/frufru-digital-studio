# FruFru Digital Studio

- Este é o repositório de `dayhele/frufru-digital-studio`.
- Trabalhar em `/home/lucca/orca/frufru-digital-studio`, nunca no repositório `portfolio`.
- Stack aprovada: React + Vite + TypeScript estrito + Tailwind CSS v4 + React Three Fiber.
- A migração de Next.js foi iniciada; não reintroduzir App Router, `next/font`, `next/dynamic` ou dependências Next.
- Ler `PLAN.md` antes de continuar: ele registra o escopo completo, o estado parcial e a sequência de entrega.
- A implementação migrada ainda não está concluída. Não substituir componentes ausentes por stubs.
- Preservar os assets oficiais em `public/brand/` e usar os tokens definidos em `src/app/globals.css`.

## Apresentação dos projetos

- O modal de case de `src/components/PortfolioBento.tsx` segue o [modelo aprovado de Padoca Lunar](docs/referencias/apresentacao-dos-projetos.png).
- Preserve o cabeçalho com identificação e botão de fechar, a capa, a narrativa com resumo, desafio, solução e depoimento quando houver, e o bloco com métricas, entregas, paleta, galeria e CTA. Mantenha a composição em duas colunas no desktop, com leitura empilhada em telas estreitas, e a identidade visual de bordas e sombras do estúdio.
- Ao receber um pedido de alteração na seção Projetos, lembre o usuário do modelo aprovado antes de editar e explique o impacto esperado nos cartões da vitrine e na apresentação do case. Preserve o modelo por padrão e descreva na entrega qualquer mudança feita nele.
