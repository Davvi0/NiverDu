---
name: Um filme sobre nós
description: Um curta íntimo com ritmo editorial e rolagem nativa.
colors:
  ink: "#11100f"
  midnight: "#0c1420"
  navy: "#101d30"
  petrol: "#172f3b"
  slate: "#293249"
  blue-light: "#a5bfd2"
  surface: "#22384a"
  wine: "#8a3e42"
  paper: "#d5c4ae"
  text: "#f5efe6"
  line: "#51463a"
  letter-paper: "#f5eddf"
  letter-scene: "#eee4d5"
  lily-ink: "#254e73"
typography:
  display:
    fontFamily: "Cormorant, Georgia, serif"
    fontSize: "clamp(62px,8.3vw,118px)"
    fontWeight: 400
    lineHeight: 0.97
    letterSpacing: "-.035em"
  headline:
    fontFamily: "Cormorant, Georgia, serif"
    fontSize: "clamp(46px,6.3vw,90px)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-.035em"
  title:
    fontFamily: "Cormorant, Georgia, serif"
    fontSize: "clamp(38px,4.4vw,64px)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-.035em"
  body:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "12px"
    lineHeight: 1.9
  label:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "9px"
    letterSpacing: ".2em"
rounded:
  square: "0"
  seal: "50%"
spacing:
  scene: "120px 8%"
  scene-mobile: "85px 7%"
  letter: "100px 70px 100px"
components:
  button-start:
    textColor: "{colors.text}"
    padding: "18px 0"
    rounded: "{rounded.square}"
  media-frame:
    backgroundColor: "#203d55"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
  letter:
    backgroundColor: "{colors.letter-paper}"
    textColor: "#30241f"
    padding: "{spacing.letter}"
    rounded: "{rounded.square}"
  wax-seal:
    backgroundColor: "{colors.wine}"
    textColor: "#f2d9c7"
    rounded: "{rounded.seal}"
    width: "57px"
    height: "57px"
  replay-launch:
    textColor: "{colors.text}"
    padding: "18px 0"
    rounded: "{rounded.square}"
  photo-stack:
    backgroundColor: "#e8dfcf"
    padding: "12px 12px 45px"
    rounded: "{rounded.square}"
---

# Design System: Um filme sobre nós

## Overview

**Creative North Star: "Um curta íntimo"**

Um curta íntimo com ritmo editorial e rolagem nativa. A direção combina fotografia analógica, cinema intimista e editoriais de luxo com uma retrospectiva de fotos inspirada no ritmo do Spotify Wrapped. A primeira impressão é simples: três frases e uma ação de entrada.

Azuis noturnos, petróleo e ardósia criam atmosferas variadas; papel bege, marfim e vinho mantêm calor nas superfícies íntimas. Movimento cinematográfico, pilhas de fotografias e lírios botânicos de traço fino são assinaturas implementadas em código, sem imagens de casal geradas por IA. Mídias pessoais ausentes permanecem placeholders identificados.

**Key Characteristics:**
- Serifa expressiva e legendas pequenas com tracking aberto.
- Atmosferas azuis escuras contrastadas com papel e vinho.
- Fotografias retangulares em pilhas e composições assimétricas.
- Movimento cinematográfico com alternativa manual para movimento reduzido.

## Colors

Os valores normativos estão no frontmatter; variações tonais de cena são intencionais.

### Primary
- **Azul noturno:** base do prólogo e da abertura.
- **Marinho:** atmosfera inicial da pilha de fotos.
- **Petróleo e ardósia:** atmosferas alternativas ao selecionar uma palavra.
- **Azul claro:** itálicos, sinais de interação e detalhes de leitura.

### Secondary
- **Vinho:** selo da carta e seleção de texto.

### Neutral
- **Tinta:** base global de fallback.
- **Cena da carta:** fundo creme #eee4d5, papel marfim #f5eddf e texto escuro. Apenas os lírios usam tinta azul #254e73 nesta seção.
- **Papel bege:** legendas, foco e detalhes de leitura.
- **Marfim:** texto principal.
- **Linha quente:** token legado de separadores.
- **Papel de carta:** superfície clara da carta aberta.

**The Personal Archive Rule.** Placeholders devem ser reconhecíveis; não usar fotografia sintética para substituir o arquivo pessoal.

## Typography

**Display Font:** Cormorant Garamond, registrada localmente como `Cormorant`, com Georgia e serif como fallback.
**Body Font:** Manrope, Arial e sans-serif. Ambas usam WOFF2 locais e `font-display: swap`.

Títulos usam peso (400), tracking (-.035em) e entrelinha próxima de (1). O prólogo começa com Manrope (12px), terminando em serifa itálica `clamp(38px,5.5vw,76px)`; no mobile, a frase final usa (42px). O título da abertura mantém a escala do frontmatter, reduzida para `clamp(58px,12vw,84px)` no mobile.

Palavras interativas da pilha usam a escala title; declarações usam `clamp(40px,4.7vw,65px)` e suas respostas `clamp(25px,3vw,40px)`. Legendas de stories usam `clamp(38px,5vw,80px)`, chegando a (44px) no mobile. A carta usa serifa (23px), entrelinha (1.6). Idade usa numerais tabulares serifados e relógio menor sem serifa.

## Layout

Rolagem vertical nativa entre cenas. Abertura em pelo menos (100svh), imagem à direita, título sobreposto e uma seta central de descoberta. O cabeçalho possui apenas wordmark e acesso à carta. Cenas usam o padding do frontmatter.

A pilha tem proporção (4:5), largura máxima (450px), grid (1.1fr .9fr) e gap (14%). A retrospectiva usa uma composição de lançamento e fotos sobrepostas; seu diálogo nativo ocupa (100dvh), com progressão no topo e controles nas bordas. Fotografias no player usam `contain`; composições alternadas adicionam bordas de papel e inclinação.

Até (700px), grids passam a uma coluna com margens de (7%); a pilha usa (80%) da largura e máximo (320px). Acima de (1500px), cenas consideram faixa central de (1300px). Player e controles acomodam safe areas. A página só trava a rolagem enquanto o diálogo está aberto.

## Elevation & Depth

Profundidade vem de fundos tonais, fotos sobrepostas, sombras físicas de papel e máscara de cinema. A pilha usa sombra `0 20px 40px #030b1540`; fotos de preview usam `0 15px 35px #06152240`. Envelope e carta preservam sombras quentes. O papel tem vinco central e lírios SVG autorais de traço fino, com desenho animado.

O prólogo revela as frases uma de cada vez, com opacidade linear de 2,1 s e início a cada 2,2 s; o botão continua disponível.

Movimento é parte da direção: saída do prólogo por recorte, abertura de máscaras superior/inferior, revelações de título, troca direcional de fotos, sublinhado compartilhado, acordeões e carta que se desdobra. Curvas normativas e durações estão no sidecar. Respeitar `prefers-reduced-motion`: transições espaciais somem, arrasto da pilha é desativado e stories começam pausados, com navegação manual disponível.

## Shapes

Cantos retos em fotos, papel e botões. O círculo é reservado ao selo; a aba do envelope é triangular. Pilhas usam rotação leve e bordas físicas de papel, sem virar cards de interface. Lírios são ilustrações vetoriais botânicas decorativas, não substitutos de fotos pessoais.

## Components

### Buttons

A entrada e o lançamento da retrospectiva usam texto de legenda, seta e linha inferior. Alvos principais têm pelo menos (44px). Hover reduz opacidade apenas com ponteiro preciso; estado ativo também reduz opacidade. Foco de botões e links usa contorno bege (2px), afastado (7px).

### Navigation

Cabeçalho absoluto com wordmark itálico e link da carta. A seta da abertura leva a “nosso jeito”; replay dos créditos retorna à abertura. Sem controle global de som.

### Our Way

Pilha interativa sem cronologia ou datas. Três palavras selecionáveis, com `aria-pressed`, trocam foto, descrição e atmosfera. Arrasto horizontal permite troca quando movimento é permitido; botões anterior/próximo permanecem disponíveis. Descrições anunciam atualização de forma discreta.

### Memories Stories

Retrospectiva em diálogo nativo, com progressão segmentada, cenas de cores variadas e legendas grandes. Fotos avançam em (7s); vídeos usam duração limitada a (30s). Tap nas laterais, swipe e setas mudam a cena; segurar pausa. Há controles de pausar/continuar, fechar, segmentos e replay final, além de teclado e retorno de foco. Documento oculto pausa progressão e vídeo. Movimento reduzido inicia em modo pausado.

### Love Notes

Palavras serifadas abrem declarações em acordeões independentes. Cada botão comunica expansão; um contador informa quantos motivos estão abertos. Linhas finas e sinais de mais/menos dão estrutura sem caixas.

### Letter

Envelope com aba articulada, selo vinho e lírios de traço fino. Ao abrir, o papel se desdobra por recorte e translação, seguido da escrita e desenho dos lírios. Largura máxima (650px); padding no frontmatter e (90px 28px 115px) no mobile. A gravação pessoal só aparece quando há arquivo configurado.

### Age

Idade em anos, meses e dias acompanhada de horas, minutos e segundos menores. Data confirmada fica no conteúdo, não nos tokens visuais. Algarismos tabulares evitam variações de largura; não apresentar como tempo de relacionamento.

## Do's and Don'ts

### Do:
- **Do** preservar a rolagem nativa, safe areas e preferência por movimento reduzido.
- **Do** manter as fontes locais e o contraste entre serifa expressiva e legenda contida.
- **Do** identificar mídia ausente e usar somente fotos e vídeos pessoais fornecidos.
- **Do** oferecer botões e teclado para interações que também aceitam gestos.

### Don't:
- **Don't** adicionar cards de interface, corações decorativos ou fotografias sintéticas.
- **Don't** inventar nomes, datas, lembranças ou o horário de nascimento.
- **Don't** reintroduzir cronologia de capítulos ou contador de relacionamento.
