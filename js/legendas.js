// Dados, legendas, bilhetes e constantes configuráveis do Jardim da MiVivi

// André: número de WhatsApp carregado de js/config.local.js (ignorado pelo Git)
const WHATSAPP = (typeof window !== 'undefined' && window.JARDIM_CONFIG_LOCAL && typeof window.JARDIM_CONFIG_LOCAL.WHATSAPP_NUMERO === 'string')
  ? window.JARDIM_CONFIG_LOCAL.WHATSAPP_NUMERO.trim()
  : "";
const MENSAGEM_WHATSAPP = "Aceito o café";

const CONFIG = {
  WHATSAPP_NUMERO: WHATSAPP,
  WHATSAPP_MENSAGEM: MENSAGEM_WHATSAPP,
  DURACAO_FADE_MS: 600,
  // Coordenadas para o clima real via Open-Meteo (São Luís / MA)
  CLIMA_LAT: -2.5307,
  CLIMA_LON: -44.3068,
  CLIMA_CIDADE: "São Luís"
};

// Legendas sincronizadas com o áudio "Eres Tú" de Carla Morrison (24 segmentos com id, t e tEnd)
const LEGENDAS = [
  { id: "L01", t: 21.5, tEnd: 28.5, es: "Hoy desperté con ganas de besarte", pt: "Hoje acordei com vontade de te beijar" },
  { id: "L02", t: 28.5, tEnd: 32.7, es: "Tengo una sed de acariciarte", pt: "Tenho uma sede de te acariciar" },
  { id: "L03", t: 32.7, tEnd: 39.0, es: "Enredarme a ti y no soltarte", pt: "Me prender a ti e não te soltar" },
  { id: "L04", t: 39.0, tEnd: 46.0, es: "Eres tan embriagante", pt: "Você é tão embriagante" },
  { id: "L05", t: 46.0, tEnd: 52.7, es: "Eres tú, eres tú...", pt: "É você, é você...", refrao: true },
  { id: "L06", t: 52.7, tEnd: 59.2, es: "Quiero contemplarte sin contar el tiempo", pt: "Quero te contemplar sem contar o tempo" },
  { id: "L07", t: 59.2, tEnd: 65.9, es: "Dibujarte con mis puros recuerdos", pt: "Te desenhar com minhas puras lembranças" },
  { id: "L08", t: 65.9, tEnd: 71.1, es: "En mi mente marcarme tus labios, tus besos", pt: "Na minha mente guardar teus lábios, teus beijos" },
  { id: "L09", t: 71.1, tEnd: 77.8, es: "Estar aquí otro momento", pt: "Estar aqui mais um momento" },
  { id: "L10", t: 77.8, tEnd: 85.0, es: "Eres tú, eres tú, eres tú...", pt: "É você, é você, é você...", refrao: true },
  { id: "L11", t: 92.4, tEnd: 100.2, es: "Me encanta verte, tenerte, abrazarte", pt: "Eu amo te ver, te ter, te abraçar" },
  { id: "L12", t: 100.2, tEnd: 104.1, es: "Cuando estoy a un lado de ti", pt: "Quando estou ao teu lado" },
  { id: "L13", t: 104.1, tEnd: 107.6, es: "Todo lo bueno de mí florece...", pt: "Tudo que há de bom em mim florece..." },
  { id: "L14", t: 107.6, tEnd: 114.8, es: "Eres tú, ese imán de una preciosa energía", pt: "É você, esse ímã de uma linda energia" },
  { id: "L15", t: 114.8, tEnd: 122.9, es: "Es tu alma que envía señales a mi cuerpo", pt: "É a tua alma que envia sinais ao meu corpo" },
  { id: "L16", t: 122.9, tEnd: 129.9, es: "Porque este sigue pidiendo ese aroma de ti", pt: "Porque ele segue pedindo esse teu perfume" },
  { id: "L17", t: 129.9, tEnd: 138.6, es: "Que me invita al acecho", pt: "Que me convida a te querer mais" },
  { id: "L18", t: 138.6, tEnd: 146.5, es: "Eres tú, eres tú, eres tú...", pt: "É você, é você, é você...", refrao: true },
  { id: "L19", t: 164.6, tEnd: 168.1, es: "Tenemos planes diferentes", pt: "Temos planos diferentes" },
  { id: "L20", t: 168.1, tEnd: 171.7, es: "Pero tú siempre en mi mente", pt: "Mas você está sempre na minha mente" },
  { id: "L21", t: 171.7, tEnd: 176.2, es: "Pues mis venas tan sutilmente", pt: "Pois minhas veias tão sutilmente" },
  { id: "L22", t: 176.2, tEnd: 180.7, es: "Disfrutan tanto quererte", pt: "Desfrutam tanto de te querer" },
  { id: "L23", t: 180.7, tEnd: 194.6, es: "Eres tú, eres tú...", pt: "É você, é você...", refrao: true },
  { id: "L24", t: 194.6, tEnd: 215.0, es: "Eres tú, eres tú, eres tú...", pt: "É você, é você, é você...", refrao: true }
];

// 6 bilhetes para as flores-carta (cada um aparece uma única vez)
const BILHETES = [
  "Você tem um jeito leve que muda o compasso do meu dia.",
  "Guardei esse sorriso na memória antes mesmo de te ver hoje.",
  "Se eu pudesse escolher de novo, escolheria você em todas as vezes.",
  "O mundo lá fora corre rápido demais; com você, tudo ganha calma.",
  "Esse jardim não é nada comparado à flor que você é.",
  "Obrigado por ser exatamente quem você é para mim."
];

// Elogios rápidos do vaga-lume mensageiro e toques extras
const ELOGIOS_FLUTUANTES = [
  "seu sorriso",
  "seu jeito",
  "tão linda",
  "meu lugar favorito",
  "cheia de luz",
  "puro encanto"
];

// Mensagens configuráveis reveladas pelas constelações interativas no céu
const MENSAGENS_CONSTELACOES = [
  "Cada estrela ligada desenha um instante de calma ✨",
  "O céu do jardim brilha mais quando você o conecta 🌌",
  "Uma nova constelação nasceu sob o luar 💫"
];

// Bilhetes interativos configuráveis dos vaga-lumes mensageiros
const BILHETES_VAGALUMES = [
  "Um ponto de luz suave atravessando a noite ✨",
  "Pequenos brilhos também iluminam o jardim 💛",
  "Os vaga-lumes dançam no ritmo da sua brisa 🌿",
  "Cada luz acesa aqui é um convite à calma 🌙"
];

// Configuração personalizável da Fotografia Polaroid
const POLAROID_CONFIG = {
  titulo: "Jardim da MiVivi",
  dedicatoria: "Cultivado sob o luar 🌸",
  rodape: "Memory Edition"
};

// Carta Final de Recordação (conteúdo configurável — edite com suas palavras antes de presentear)
const CARTA_RECORDACAO = {
  titulo: "Carta de Recordação",
  subtitulo: "Um espaço guardado para voltar sempre que quiser",
  paragrafos: [
    "[Espaço configurável em js/legendas.js — escreva aqui o primeiro parágrafo da sua carta de recordação.]",
    "[Espaço configurável em js/legendas.js — escreva aqui o segundo parágrafo da sua carta de recordação.]"
  ],
  assinatura: "— Jardim da MiVivi"
};

// Dados das sementes (definem paleta, formato e clima do jardim)
const SEMENTES = {
  risada: {
    nome: "Risada",
    descricao: "Cores solares, brilho e energia leve",
    fraseFinal: "Você escolheu Risada. Eu já sabia.",
    paleta: ["#ffcfa6", "#ffe7a3", "#f4a9c4"],
    centro: "#ffb088",
    formato: "redondo",
    estilo: "risada"
  },
  cafe: {
    nome: "Café",
    descricao: "Tons calorosos e bruma aconchegante",
    fraseFinal: "Você escolheu Café. Sempre soube do seu gosto.",
    paleta: ["#ffe7a3", "#ffcfa6", "#d8b4e2"],
    centro: "#8d5b4c",
    formato: "misto",
    estilo: "cafe"
  },
  abraco: {
    nome: "Abraço",
    descricao: "Nuances suaves e pétalas ao vento",
    fraseFinal: "Você escolheu Abraço. O melhor refúgio de todos.",
    paleta: ["#c9b8ff", "#f4a9c4", "#ffcfa6"],
    centro: "#ffe7a3",
    formato: "fino",
    estilo: "abraco"
  }
};
