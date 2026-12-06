// =============================================================================
// CONFIGURAÇÃO DA PÁGINA PARA A GABY
// Edite apenas este arquivo para personalizar nomes, música, carta e fotos!
// =============================================================================

window.LOVE_CONFIG = {
  // Nome de quem recebe e de quem envia
  destinataria: "Gaby",
  remetente: "Com carinho, eu", // Troque pelo seu nome ou apelido

  // Tela inicial (Envelope lacrado)
  envelope: {
    etiqueta: "Uma pequena lembrança",
    para: "Para Gaby",
    instrucao: "Toque no selo para abrir",
    assinaturaFrente: "Feito pensando em você"
  },

  // Topo da página (depois que o envelope abre)
  cabecalho: {
    etiqueta: "Um cantinho só seu",
    titulo: "Meu amor, você deixa tudo mais bonito",
    subtitulo:
      "Guardei aqui uma música que tem a sua cara, algumas palavras sinceras e lembranças nossas que eu adoro revisitar."
  },

  // Música do Spotify
  // Como trocar: abra a música no Spotify > Compartilhar > Copiar link da música
  // e cole o link inteiro abaixo (pode ter /intl-pt/ e ?si=... sem problema!).
  musica: {
    etiqueta: "Nossa trilha sonora",
    tituloCard: "Dê o play antes de ler",
    descricao:
      "Coloquei essa música aqui porque ela me lembra o quanto é leve estar perto de você.",
    // Link real da música da Gaby no Spotify:
    spotifyUrl: "https://open.spotify.com/intl-pt/track/44pllb9f5QwcrD2kKc0gS0?si=b5bb6bdbc2ae41b3",
    textoBotao: "Abrir no Spotify"
  },

  // Carta principal (tom carinhoso e apaixonado de começo de história)
  carta: {
    data: "Feito especialmente para você",
    saudacao: "Oi, Gaby,",
    paragrafos: [
      "Eu queria fazer algo diferente, que durasse mais do que uma mensagem rápida no celular, só para você saber o quanto tem sido especial te conhecer e dividir momentos com você.",
      "Tem algo no seu jeito — no seu sorriso, na sua conversa e na leveza que você traz — que consegue melhorar o meu dia inteiro quase sem esforço. Quando estou com você, o tempo parece passar mais bonito e mais rápido do que eu gostaria.",
      "Eu adoro descobrir cada detalhe seu, rir das nossas conversas e guardar esses pequenos instantes que a gente já viveu. Você tem uma luz rara, daquelas que fazem a gente querer cuidar, admirar e ficar por perto.",
      "Que essa página seja só uma lembrança sincera de uma coisa bem simples: você é muito especial para mim, e eu fico feliz demais por ter você na minha vida."
    ],
    despedida: "Com todo o meu carinho,",
    assinatura: "Gui", // Troque se preferir outro nome/apelido
    ps: "P.S.: Obrigado por fazer cada momento nosso valer tanto a pena."
  },

  // Mural de fotos estilo Polaroid
  // Como trocar as fotos:
  // 1. Coloque suas fotos dentro da pasta "fotos" (ex: foto-1.jpg, foto-2.jpg...)
  // 2. Atualize o campo "arquivo" e a "legenda" abaixo.
  // Você pode adicionar ou remover itens dessa lista livremente!
  galeria: {
    etiqueta: "Nosso álbum",
    titulo: "Lembranças que eu guardo com carinho",
    subtitulo: "Toque em qualquer foto para ver de pertinho.",
    fotos: [
      {
        arquivo: "fotos/foto-1.jpg",
        legenda: "Um dos meus momentos favoritos com você",
        data: "Lembrança 01",
        fita: "rosa",
        formato: "horizontal",
        enquadramento: "20% center"
      },
      {
        arquivo: "fotos/foto-2.jpg",
        legenda: "Até nos dias de treino tudo fica melhor com você",
        data: "Lembrança 02",
        fita: "salvia",
        enquadramento: "center 32%"
      },
      {
        arquivo: "fotos/foto-3.jpg",
        legenda: "Esse jeitinho que desmonta qualquer dia difícil",
        data: "Lembrança 03",
        fita: "dourada",
        enquadramento: "center 28%"
      },
      {
        arquivo: "fotos/foto-4.jpg",
        legenda: "Nossas caretas e risadas que eu amo guardar",
        data: "Lembrança 04",
        fita: "rosa",
        formato: "horizontal",
        enquadramento: "center center"
      },
      {
        arquivo: "fotos/foto-5.jpg",
        legenda: "Onde o tempo sempre passa rápido demais",
        data: "Lembrança 05",
        fita: "dourada",
        enquadramento: "center 22%"
      },
      {
        arquivo: "fotos/foto-6.jpg",
        legenda: "Só o começo das memórias que ainda quero criar com você",
        data: "Lembrança 06",
        fita: "salvia",
        enquadramento: "center 25%"
      }
    ]
  },

  // Encerramento interativo no final da página
  rodape: {
    titulo: "Para lembrar sempre",
    texto:
      "Sempre que quiser sorrir um pouquinho, volte aqui — esse cantinho é seu.",
    botaoTexto: "Mandar mais flores e corações",
    mensagensDoces: [
      "Você é ainda mais especial do que imagina.",
      "Seu sorriso é a minha parte favorita do dia.",
      "Sorte a minha ter cruzado o seu caminho, Gaby.",
      "Cada momento ao seu lado vira uma memória bonita.",
      "Que ainda venham muitos outros registros nossos."
    ]
  }
};
