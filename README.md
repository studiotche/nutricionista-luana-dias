# Nutricionista Luana Dias — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Luana Dias** (CRN2 15866D), nutricionista em emagrecimento, nutrição esportiva e saúde da mulher em Gravataí/RS e on-line, com dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (o mesmo dos sites da Lenara Limberger, Talia Guimarães, Caroline Piacheski, Beatriz Oliveira e Izabel Campos), com a paleta tirada das fotos dela: verde-oliva amarronzado da jaqueta (`#57503A`; `#463F2D` nos blocos escuros), dourado-caramelo do bordado e da calça (`#84612F`; `#DCC193` sobre o oliva) e o creme quente da parede da foto do hero (`#F7F2EA` e `#EEE6D9`).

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

Não encontramos um logo dela publicado, então foi criado um logo tipográfico provisório: monograma "LD" e "Luana Dias" em Cormorant Garamond, "NUTRICIONISTA" em Cinzel, no oliva e dourado do uniforme. Se ela tiver um logo, vale substituir `logo-nutricionista-luana-dias.svg` (e a versão `-branco.svg`).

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

- Logo oficial, se existir.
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
