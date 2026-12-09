# Frufru Digital Studio

Frontend integrado com React, Vite, TypeScript estrito, Tailwind CSS v4 e React Three Fiber.

## Diretório correto

`/home/lucca/orca/frufru-digital-studio`

As alterações foram migradas do worktree criado por engano no repositório do portfólio. O portfólio permanece separado, no estado da câmera inclinada.

## Plano e estado da entrega

O plano técnico completo, critérios de aceite, inventário da migração e próximos passos estão em [PLAN.md](./PLAN.md).

**Estado: demonstração funcional, ainda não liberada para publicação comercial.** Hero com patinha interativa, portfólio, ferramentas, artigos, newsletter e contato integrados. Falta conteúdo comercial real, PSDs/ZIPs e endpoint de leads; o usuário confirmou que esses recursos ainda não existem.

## Comandos

Node.js 22.18+ ou 24+ para Vite e os testes nativos com importação de TypeScript.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
node --test tests/packaging.test.mjs
npm run preview
```

Build e três regressões de geometria aprovados. A verificação no Chromium cobriu desktop 1440×900 e mobile 390×844, dobras/SVG, MDX e fallbacks sem WebGL. O bundle Three/R3F é lazy e ainda gera aviso de chunk acima de 500 kB; não foi medida performance em celular físico.

## Configuração de leads

Copie `.env.example` para `.env.local` e configure `VITE_LEADS_ENDPOINT` somente quando houver um serviço real. Sem ele, o formulário informa que nada foi enviado, inclusive em desenvolvimento. Não há simulação de sucesso nem log de dados pessoais.

Não colocar códigos de desconto, segredos de autenticação ou chaves privilegiadas em variáveis `VITE_*`, que são públicas.

O serviço deve aceitar POST JSON com `kind` (`newsletter` ou `project-inquiry`), `email`, `consent`, `submittedAt` e campos opcionais `name`, `message`, `meta`. Precisa permitir a origem do site e o header `Content-Type` via CORS, validar dados/consentimento, controlar abuso e implementar a entrega de e-mails. Resposta HTTP 2xx significa solicitação recebida, não comprovação de e-mail entregue. O teste local exercitou 202, 422 e falha de rede; não comprova integração com um provedor de produção.

## Conteúdo

Os cases, números, depoimentos e recursos em `src/lib/cms/mockData.ts` são demonstrações, não resultados comerciais comprovados. Os mockups PSD não foram fornecidos. O plano registra como publicar os arquivos reais e habilitar downloads sem links quebrados.

## Navegação

O portfólio fica em /. Blog, Newsletter e LAB & Tools compartilham /explorar no mesmo domínio. O build gera entradas HTML com metadados para artigos e ferramentas.

### Subdomínios das ferramentas

O catálogo fica em `/explorar/lab`. Cada card abre a ferramenta na mesma aba, na raiz do seu subdomínio. Em desenvolvimento, use `packaging-studio.localhost:5173` e `mockups-psd.localhost:5173`. Os links antigos em `/explorar/lab/:slug` encaminham para o novo endereço.

Em produção, cadastre `packaging-studio.frufrudigital.com` e `mockups-psd.frufrudigital.com` na hospedagem, configure os registros DNS indicados pelo provedor e habilite HTTPS. Ambos servem o mesmo build em `dist/`. Para entregar os metadados específicos de cada ferramenta a leitores de compartilhamento, configure uma reescrita interna da raiz de cada *host* para `/explorar/lab/<slug>/index.html`, mantendo a URL pública em `/`. Sirva os assets pelos caminhos originais. Para outro domínio principal, defina `VITE_SITE_DOMAIN` antes do build.

## Hospedagem estática

Publique `dist/` após `npm run build`. Configure fallback de rotas de aplicação para `/index.html`, preservando assets existentes: `/explorar/blog/:slug` precisa abrir diretamente. O preview do Vite comprovou esse caminho local; o provedor final ainda não foi configurado.

## Limites

- O SVG usa milímetros e escala 1:1, mas é estudo geométrico sem compensação de espessura. Material, folgas, cola e arte-final exigem aprovação da gráfica.
- O resultado detalhado e a sequência para publicação estão em `PLAN.md`.
