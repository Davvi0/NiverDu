# Um filme sobre nós

Presente de aniversário em React, TypeScript, Vite, Tailwind e Framer Motion. Aplicação estática, com fontes e mídias locais.

## Rodar

```sh
npm install
npm run dev
```

Abra http://localhost:5173. No iPhone conectado à mesma rede, use o endereço Network informado pelo Vite; o servidor escuta em 0.0.0.0.

```sh
npm run build
npm run preview
npx playwright install chromium
npm test
```

## Personalizar

Edite `src/config/story.ts`: nome, `ourWay` (palavras e descrições), `memories`, títulos e textos das declarações, carta e créditos. Tudo entre colchetes é placeholder. Nove fotos e um vídeo enviados pelo usuário estão em `public/media/photos/` e `public/media/videos/` e já aparecem no site.

A data de nascimento confirmada é `2009-12-10`. `Age.tsx` calcula anos, meses e dias pelo calendário civil de `America/Sao_Paulo`; horas, minutos e segundos usam o início do dia como convenção, pois o horário de nascimento não foi informado. Não é um contador de relacionamento. Se alterar a data, atualize também sua apresentação textual em `Age.tsx`.

Copie fotos para `public/media/photos/`, vídeos para `public/media/videos/` e áudios para `public/media/audio/`. Referencie como `/media/photos/nome.webp`, sem `public`. Ausência ou erro de recurso mostra fallback identificado. Abertura e encerramento aceitam foto ou vídeo ambiente; vídeos pausam fora de vista ou com documento oculto e não iniciam automaticamente com movimento reduzido.

```ts
{ src: '/media/videos/memoria.mp4', kind: 'video', poster: '/media/photos/capa.webp', alt: 'Descrição da memória', caption: 'Legenda de vocês' }
```

Exporte Live Photos como MP4 H.264 com capa JPEG/WebP. O site não converte HEIC/MOV automaticamente. Prefira fotos com 1600–2000 px no lado maior, vídeos curtos em 720p/1080p e áudio MP3/AAC.

`soundtrack` recebe a música local; `voice`, a gravação da carta. Sem trilha, a experiência segue em silêncio. O toque em COMEÇAR inicializa Web Audio e faz fade de ganho 0 a 0.55 em 8 segundos; há fallback por volume do elemento quando Web Audio falha. Não existe toggle global de som. Falha ao iniciar mostra aviso com tentativa e dispensa. A gravação da carta reduz a trilha enquanto toca.

## Interações

A pilha “nosso jeito” aceita seleção de palavras, setas e arrasto; movimento reduzido mantém botões e desativa arrasto. A retrospectiva abre diálogo de tela cheia com progresso, avançar/voltar, pausar/continuar e fechar. Tap, swipe, segurar para pausar e teclado estão disponíveis. Fotos duram 7 segundos; vídeos têm duração limitada a 30 segundos. Documento oculto pausa o player; movimento reduzido começa pausado e permite navegação manual. O fim oferece replay. A carta abre com desdobramento, lírios SVG e revelação da escrita; declarações abrem individualmente.

## Verificação

Use os scripts acima para build e testes Playwright. Emulação não substitui Safari físico: confira safe areas, rotação, barras do navegador, gestos e reprodução dos arquivos reais num iPhone.

## Recursos

Nenhuma foto de casal, foto de banco ou imagem gerada por IA foi usada. Lírios botânicos são SVG autorais; granulação é ruído procedural estático. Cormorant Garamond e Manrope são locais sob SIL OFL, com licenças em `public/fonts/`.

## Publicar

O build fica em `dist/`, adequado a hospedagem estática. Para subdiretório, configure `base` no Vite e ajuste caminhos de mídia. O site não possui autenticação; escolha a hospedagem e compartilhamento considerando as fotos pessoais.
