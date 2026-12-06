# Página de Lembrança — Para Gaby

Uma página romântica no estilo **Álbum de Memórias / Scrapbook** (papel artesanal, envelope lacrado com selo de coração, player do Spotify, carta carinhosa, mural de Polaroids com lightbox e animações suaves de rosas e corações).

---

## Como ver a página agora

Basta abrir o arquivo `index.html` com dois cliques no navegador (Chrome, Edge, Safari, etc.).  
*(Se o player do Spotify não carregar quando aberto via `file://`, basta publicar online ou abrir em um servidor local — ao hospedar online ele funciona normalmente.)*

---

## Como personalizar tudo (em menos de 3 minutos)

Você só precisa editar o arquivo **`config.js`** e colocar suas fotos na pasta **`fotos/`**.

### 1. Colocar suas fotos reais
1. Copie as fotos de vocês para dentro da pasta `fotos/` (por exemplo: `foto-1.jpg`, `foto-2.jpg`, `foto-3.jpg`...).
2. Abra o arquivo `config.js`, encontre a seção `galeria.fotos` e atualize o nome do arquivo, a legenda e a data de cada foto:

```js
fotos: [
  {
    arquivo: "fotos/foto-1.jpg",
    legenda: "Nosso passeio favorito",
    data: "Novembro 2026",
    fita: "rosa" // opções: "rosa", "salvia", "dourada"
  },
  // Você pode adicionar quantas fotos quiser!
]
```

### 2. Trocar a música do Spotify
1. No app ou site do **Spotify**, abra a música que a Gaby gosta.
2. Clique em **Compartilhar → Copiar link da música**.
3. No arquivo `config.js`, cole o link no campo `musica.spotifyUrl`.
   - A página converte automaticamente o link para o player embutido e também atualiza o botão **"Abrir no Spotify"**.

### 3. Ajustar o texto da carta e sua assinatura
No mesmo `config.js`, edite:
- `carta.saudacao`
- `carta.paragrafos` (cada item entre aspas vira um parágrafo da carta)
- `carta.assinatura` e `carta.ps`

---

## Como publicar de graça para mandar o link para a Gaby

Como é um site estático leve (HTML, CSS e JS puros), não precisa instalar nada:

- **Netlify Drop (mais rápido — 30 segundos):**
  1. Acesse [app.netlify.com/drop](https://app.netlify.com/drop).
  2. Arraste a pasta `love_gaby` inteira para a tela.
  3. Pronto! Ele gera um link HTTPS na hora para você mandar pelo WhatsApp ou transformar em QR Code.
- **Vercel ou GitHub Pages:**
  - Basta subir esta pasta em um repositório do GitHub e ativar o **GitHub Pages** ou importar na **Vercel**.
