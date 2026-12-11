# Nutricionista Luana Dias — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Luana Dias** (CRN2 15866D), nutricionista em emagrecimento, nutrição esportiva e saúde da mulher em Gravataí/RS e on-line, com dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (o mesmo dos sites da Lenara Limberger, Talia Guimarães, Caroline Piacheski, Beatriz Oliveira e Izabel Campos), com a paleta do símbolo dela (os destaques do Instagram): verde-folha (`#4F7128` nos botões e destaques; `#3A5220` nos blocos escuros), o verde-limão da seta do símbolo (`#7FAE45`) e o verde-claro (`#C6DFA0`) sobre o verde escuro, sobre o creme quente da foto do hero (`#F8F7F1` e `#EEF2E4`).

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`. Fontes usadas:

- Perfil no Google ("Nutricionista Luana Dias"): endereço, telefone, horários, acessibilidade, formas de pagamento, nota 5,0 (86 avaliações), depoimentos e as fotos do consultório.
- Instagram [@nutri_luanadias](https://www.instagram.com/nutri_luanadias/): CRN, pós-graduações, atendimento em Gravataí e on-line, formação na Unisinos.

## Logo

Recriado em vetor a partir do símbolo dos destaques do Instagram dela: um "L" em verde-folha escuro e uma seta em verde-limão que, juntos, formam o "D". Ao lado, "Luana Dias" em Cormorant Garamond e "NUTRICIONISTA" em Cinzel. Se ela tiver os arquivos originais do logo, vale substituir `logo-nutricionista-luana-dias.svg` (e a versão `-branco.svg`).

## Imagens que mudam por cliente

Em `public/assets/images/`, todas em WebP:

| Imagem | Arquivo | Tamanho | Origem |
| --- | --- | --- | --- |
| Fundo do hero (desktop e celular) | `hero-luana-dias.webp` · `hero-mobile-luana-dias.webp` | 1920×1000 · 886×941 (recorte centrado nela, na resolução original, sem reduzir) | Foto dela de jaqueta com o monograma ao fundo, enviada pelo estúdio |
| Prévia de link (Open Graph) | `og-luana-dias.webp` | 1200×630 | Hero + logo |
| Sobre a profissional | `sobre-luana-dias.webp` | 920×1200 | Foto dela de vestido verde (Google) |
| Galeria (consultório) | `consultorio-luana-dias.webp` | 1160×760 | Foto dela à mesa (Google) |
| Galeria (formatura) | `formatura-luana-dias.webp` | 1160×760 | Foto da formatura, enviada pelo estúdio |
| Favicon | `favicon-luana-dias.webp` | 256×256 | Monograma do logo |

## Pendências antes da publicação definitiva

- Arquivos originais do logo, se existirem.
- O site antigo dela (nutricionistaluanadias.com.br), linkado no Google, não carregou: confirmar se o domínio deve apontar para este site.
- Confirmar um e-mail de contato.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main`.
