# World of Warcraft 3.3.5a — Wrath of the Lich King · Site do Servidor

Site estático (HTML, CSS e JavaScript puro) para o servidor privado **World of Warcraft 3.3.5a — Wrath of the Lich King**, hospedado no GitHub Pages.

**Site online:** https://ronilsondesouza045-beep.github.io/wow-lich-king-335/

## Páginas

| Página | Conteúdo |
|---|---|
| `index.html` | Hero com arte real do Lich King, vídeo 3D de instalação, masmorras & raides, seção Dragões & Pandas, galeria de screenshots reais do servidor e apresentação do GMGuard |
| `download.html` | Downloads (Windows, Android WoWee, GMGuard), guia de instalação passo a passo, realmlist, requisitos e FAQ |
| `gmguard.html` | Página para GMs e donos de servidores: recursos do GMGuard, cards/tiles "Você está usando PQR / Hack", como funciona, limites e regras |
| `politica.html` | Termos de uso, privacidade (LGPD), política para GMs e donos de servidores, política anti-cheat (PQR/Hack), dados do GMGuard/Discord e DMCA |

## Como personalizar

Edite `assets/js/config.js`:

```js
window.WOW_CONFIG = {
  discordUrl: 'https://discord.gg/3b4Bhp7Yr',
  clientDownloadUrl: '...',       // link direto do cliente 3.3.5a (Mega/Drive/Releases)
  realmlistGuideUrl: '...',       // pacote de realmlist + guia
  androidApkUrl: '...',           // APK WoWee (Android arm64)
  androidDataUrl: '...',          // dados do jogo Android
  realmlist: 'set realmlist ...', // aparece na caixa de realmlist da página de download
};
```

Os botões com `data-cfg-link="chave"` e textos com `data-cfg-text="chave"` são atualizados automaticamente pelo `assets/js/main.js`.

## Estrutura

```
index.html
download.html
gmguard.html
politica.html
assets/
  css/style.css
  js/config.js
  js/main.js
  img/            (artes, dungeons, cards, screenshots, tiles, ícones, favicon)
  img/video/      (install-guide.mp4 1080p + poster.webp)
```

## Conteúdo e créditos

- **Screenshots:** capturas reais feitas no cliente 3.3.5a do servidor (personagem Roni e boss customizado Big Bad Bug), sem imagens geradas por IA.
- **Artes e ícones do universo Warcraft:** materiais públicos de fãs (Wowpedia/Fandom) e ícones de habilidades/itens do Wowhead/Zamimg; propriedade intelectual da Blizzard Entertainment, usados em contexto de fã-site sem fins comerciais.
- **Vídeo 3D (`install-guide.mp4`):** produzido a partir das artes e screenshots reais do projeto com Pillow + FFmpeg (sem IA generativa).
- **Cards/tiles do GMGuard:** composições com screenshots reais do servidor, ícones do jogo e tipografia própria.
- **Fontes:** Cinzel e Inter (Google Fonts).

## Aviso

Projeto de fãs e comunidade, sem afiliação, patrocínio ou aprovação da Blizzard Entertainment. World of Warcraft e Wrath of the Lich King são marcas da Blizzard Entertainment.

## Publicação

O site é publicado automaticamente pelo GitHub Pages a partir da branch `main` (raiz do repositório). O arquivo `.nojekyll` evita processamento desnecessário do Jekyll.

Release com o pacote de realmlist + guia: https://github.com/ronilsondesouza045-beep/wow-lich-king-335/releases
