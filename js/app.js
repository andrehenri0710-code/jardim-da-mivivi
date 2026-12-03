// LÓGICA PRINCIPAL - JARDIM DA LAURA
(function () {
  'use strict';

  // --- Elementos do DOM ---
  const telaPortao = document.getElementById('tela-portao');
  const telaIntro = document.getElementById('tela-intro');
  const telaSemente = document.getElementById('tela-semente');
  const telaContato = document.getElementById('tela-contato');
  const telaJardim = document.getElementById('tela-jardim');

  const imgMascote = document.getElementById('img-mascote');
  const btnPortaoSim = document.getElementById('btn-portao-sim');
  const btnPortaoNao = document.getElementById('btn-portao-nao');

  // Elementos do 2FA Romântico
  const container2FA = document.getElementById('container-2fa');
  const passo2FA1 = document.getElementById('passo-2fa-1');
  const passo2FASobrenome = document.getElementById('passo-2fa-sobrenome');
  const passo2FA2 = document.getElementById('passo-2fa-2');
  const passo2FASucesso = document.getElementById('passo-2fa-sucesso');
  const blocoPortaoAutorizado = document.getElementById('bloco-portao-autorizado');
  const input2FANome = document.getElementById('input-2fa-nome');
  const btn2FANome = document.getElementById('btn-2fa-nome');
  const msgErro2FA1 = document.getElementById('msg-erro-2fa-1');
  const input2FASobrenome = document.getElementById('input-2fa-sobrenome');
  const btn2FASobrenome = document.getElementById('btn-2fa-sobrenome');
  const msgErro2FASobrenome = document.getElementById('msg-erro-2fa-sobrenome');
  const msgErro2FA2 = document.getElementById('msg-erro-2fa-2');
  const containerOpcoes2FA = document.getElementById('container-opcoes-2fa');
  const painelReinicioFake = document.getElementById('painel-reinicio-fake');
  const tituloAlertaReinicio = document.getElementById('titulo-alerta-reinicio');
  const textoAlertaReinicio = document.getElementById('texto-alerta-reinicio');
  const barraReinicioProgresso = document.getElementById('barra-reinicio-progresso');
  const contadorReinicio = document.getElementById('contador-reinicio');
  const subtitulo2FAPergunta = document.getElementById('subtitulo-2fa-pergunta');
  const btnProximoPasso1 = document.getElementById('btn-proximo-passo-1');
  const btnProximoPasso2 = document.getElementById('btn-proximo-passo-2');
  const btnProsseguirApresentacao = document.getElementById('btn-prosseguir-apresentacao');
  const btnReinicioManual = document.getElementById('btn-reinicio-manual');

  const cardAvisoNao = document.getElementById('card-aviso-nao');
  const textoAvisoNao = document.getElementById('texto-aviso-nao');
  const botoesCardEstado1 = document.getElementById('botoes-card-estado1');
  const botoesCardEstado2 = document.getElementById('botoes-card-estado2');

  const btnCardQueroVer = document.getElementById('btn-card-quero-ver');
  const btnCardAindaNao = document.getElementById('btn-card-ainda-nao');
  const btnCardVamosVer = document.getElementById('btn-card-vamos-ver');
  const btnCardVoltar = document.getElementById('btn-card-voltar');

  // Elementos Tela 1 extras (visitas)
  const subtituloPortaoVisita = document.getElementById('subtitulo-portao-visita');
  const btnAtalhoJardim = document.getElementById('btn-atalho-jardim');

  // Elementos Tela 2 (Intro / Making-of)
  const btnComecar = document.getElementById('btn-comecar');
  const blocoIntroInicial = document.getElementById('bloco-intro-inicial');
  const blocoFrasesMakingof = document.getElementById('bloco-frases-makingof');
  const fraseMakingof = document.getElementById('frase-makingof');
  const climaDedicatoria = document.getElementById('clima-dedicatoria');

  // Elementos Tela 3 & 4 (Primeiro Contato, Jardim, Música e Legendas)
  const botoesSemente = document.querySelectorAll('.card-semente');
  const areaToqueContato = document.getElementById('area-toque-contato');
  const luzPulso = document.getElementById('luz-pulso');
  const circuloProgresso = document.getElementById('circulo-progresso');
  const canvasJardim = document.getElementById('canvas-jardim');
  const modalBilhete = document.getElementById('modal-bilhete');
  const textoBilhete = document.getElementById('texto-bilhete');
  const btnFecharBilhete = document.getElementById('btn-fechar-bilhete');
  const indicadorCarta = document.getElementById('indicador-carta');
  const imgSeloAutor = document.getElementById('img-selo-autor');

  // Ponte instrumental & dica sutil
  const aberturaInstrumental = document.getElementById('abertura-instrumental');
  const dicaJardimInicial = document.getElementById('dica-jardim-inicial');

  // Elementos da Etapa 4 (Áudio, Controles, Legendas e Sync)
  const playerMusica = document.getElementById('player-musica');
  const linhaProgressoMusica = document.getElementById('linha-progresso-musica');
  const btnToggleMusica = document.getElementById('btn-toggle-musica');
  const btnToggleTraducao = document.getElementById('btn-toggle-traducao');

  // Player de Legendas Estilo Spotify
  const containerLetrasSpotify = document.getElementById('container-letras-spotify');
  const spotifyLyricsViewport = document.getElementById('spotify-lyrics-viewport');
  const trilhaLegendasSpotify = document.getElementById('trilha-legendas-spotify');
  const linhaLetraAnterior = document.getElementById('linha-letra-anterior');
  const textoEspanholAnterior = document.getElementById('texto-espanhol-anterior');
  const textoTraducaoAnterior = document.getElementById('texto-traducao-anterior');

  const linhaLetraAtual = document.getElementById('linha-letra-atual');
  const textoEspanholAtual = document.getElementById('texto-espanhol-atual');
  const textoTraducaoAtual = document.getElementById('texto-traducao-atual');

  const linhaLetraProxima = document.getElementById('linha-letra-proxima');
  const textoEspanholProxima = document.getElementById('texto-espanhol-proxima');

  const avisoAudioBloqueado = document.getElementById('aviso-audio-bloqueado');
  const btnDesbloquearAudio = document.getElementById('btn-desbloquear-audio');
  const avisoAudioErro = document.getElementById('aviso-audio-erro');
  const btnRetentarAudio = document.getElementById('btn-retentar-audio');

  const painelSync = document.getElementById('painel-sync');
  const textoSyncPrompt = document.getElementById('texto-sync-prompt');
  const btnMarcarSync = document.getElementById('btn-marcar-sync');
  const caixaResultadoSync = document.getElementById('caixa-resultado-sync');
  const textareaSyncResultado = document.getElementById('textarea-sync-resultado');
  const btnCopiarSync = document.getElementById('btn-copiar-sync');

  // Elementos da Etapa 5 (Ajuda, Final, Coleção e Café)
  const btnAjuda = document.getElementById('btn-ajuda');
  const modalAjuda = document.getElementById('modal-ajuda');
  const btnFecharAjuda = document.getElementById('btn-fechar-ajuda');

  const containerFinal = document.getElementById('container-final');
  const fraseSementeFinal = document.getElementById('frase-semente-final');
  const contadorFloresFinal = document.getElementById('contador-flores-final');
  const blocoPedidoCafe = document.getElementById('bloco-pedido-cafe');
  const triggerEasterEggCafe = document.getElementById('trigger-easter-egg-cafe');
  const formFlorLaura = document.getElementById('form-flor-laura');
  const inputFlorLaura = document.getElementById('input-flor-laura');
  const feedbackFlorLaura = document.getElementById('feedback-flor-laura');
  const btnResponderCafe = document.getElementById('btn-responder-cafe');
  const btnOuvirDeNovo = document.getElementById('btn-ouvir-de-novo');
  const btnLerCartasFinal = document.getElementById('btn-ler-cartas-final');
  const btnSalvarJardim = document.getElementById('btn-salvar-jardim');
  const btnSalvarJardimFinal = document.getElementById('btn-salvar-jardim-final');
  const btnModoContemplativo = document.getElementById('btn-modo-contemplativo');
  const btnSairContemplativo = document.getElementById('btn-sair-contemplativo');
  const statusInteracaoJardim = document.getElementById('status-interacao-jardim');
  const btnCartaRecordacao = document.getElementById('btn-carta-recordacao');
  const modalCartaRecordacao = document.getElementById('modal-carta-recordacao');
  const tituloCartaRecordacao = document.getElementById('titulo-carta-recordacao');
  const subtituloCartaRecordacao = document.getElementById('subtitulo-carta-recordacao');
  const corpoCartaRecordacao = document.getElementById('corpo-carta-recordacao');
  const resumoDescobertasRecordacao = document.getElementById('resumo-descobertas-recordacao');
  const assinaturaCartaRecordacao = document.getElementById('assinatura-carta-recordacao');
  const btnFecharCartaRecordacao = document.getElementById('btn-fechar-carta-recordacao');
  const btnExportarMemoria = document.getElementById('btn-exportar-memoria');
  const btnImportarMemoria = document.getElementById('btn-importar-memoria');
  const inputImportarMemoria = document.getElementById('input-importar-memoria');
  const feedbackMemoriaJson = document.getElementById('feedback-memoria-json');
  const previewMensagemWa = document.getElementById('preview-mensagem-wa');
  const btnContinuarExplorando = document.getElementById('btn-continuar-explorando');
  const btnReabrirDespedida = document.getElementById('btn-reabrir-despedida');
  const btnPainelAudio = document.getElementById('btn-painel-audio');
  const popoverAudio = document.getElementById('popover-audio');
  const btnAudioMusica = document.getElementById('btn-audio-musica');
  const btnAudioSfx = document.getElementById('btn-audio-sfx');
  const btnAudioSilenciarTudo = document.getElementById('btn-audio-silenciar-tudo');

  // Elementos da Cartinha da Vitória & Feedback ilimitado
  const textoCartinhaVitoria = document.getElementById('texto-cartinha-vitoria');
  const botoesOpcaoCafe = document.querySelectorAll('.btn-opcao-cafe');
  const btnEnviarCartinhaWa = document.getElementById('btn-enviar-cartinha-wa');
  const feedbackEnvioCartinha = document.getElementById('feedback-envio-cartinha');

  const canvasContato = document.getElementById('canvas-contato');
  const imgContatoPresenca = document.getElementById('img-contato-presenca');

  const modalCartaCompleta = document.getElementById('modal-carta-completa');
  const statusCartasColetadas = document.getElementById('status-cartas-coletadas');
  const listaCartasColetadas = document.getElementById('lista-cartas-coletadas');
  const btnFecharCartaCompleta = document.getElementById('btn-fechar-carta-completa');

  // Textos exatos
  const TEXTO_NAO_PERGUNTA = "Eu fiz pensando em você, meu anjo, tem certeza que não quer ver a apresentação?";
  const TEXTO_NAO_ESPERO = "Tudo bem. Eu espero.";

  // Frases da Etapa 2 em tom de carta íntima
  const FRASES_MAKING_OF = [
    "Eu queria te dar um jardim, mas flores comuns murcham rápido demais.",
    "Então cultivei este aqui, pétala por pétala, só para você.",
    "E escolhi uma canção que diz o que eu sinto melhor do que eu."
  ];

  const STORAGE_KEY_INTRO = 'jardim_laura_intro_vista';
  const STORAGE_KEY_VISITAS = 'jardim_laura_visitas';
  const STORAGE_KEY_ESCALA = 'jardim_escala_fonte';

  // --- Acessibilidade: Controle de Escala Visual (A- / A / A+) ---
  (function inicializarAcessibilidadeFonte() {
    const btnMenor = document.getElementById('btn-fonte-menor');
    const btnPadrao = document.getElementById('btn-fonte-padrao');
    const btnMaior = document.getElementById('btn-fonte-maior');

    function aplicarEscala(valor, botaoAtivo) {
      document.documentElement.style.setProperty('--escala-fonte', String(valor));
      try {
        localStorage.setItem(STORAGE_KEY_ESCALA, String(valor));
      } catch (e) {}
      [btnMenor, btnPadrao, btnMaior].forEach(b => {
        if (b) b.classList.remove('ajuste-ativo');
      });
      if (botaoAtivo) botaoAtivo.classList.add('ajuste-ativo');
    }

    try {
      const salva = parseFloat(localStorage.getItem(STORAGE_KEY_ESCALA) || '1');
      if (salva === 0.9) aplicarEscala(0.9, btnMenor);
      else if (salva === 1.18) aplicarEscala(1.18, btnMaior);
      else aplicarEscala(1, btnPadrao);
    } catch (e) {}

    if (btnMenor) btnMenor.addEventListener('click', () => aplicarEscala(0.9, btnMenor));
    if (btnPadrao) btnPadrao.addEventListener('click', () => aplicarEscala(1.0, btnPadrao));
    if (btnMaior) btnMaior.addEventListener('click', () => aplicarEscala(1.18, btnMaior));
  })();
  const STORAGE_KEY_PRIMEIRO_DIA = 'jardim_laura_primeiro_dia';
  const STORAGE_KEY_CARTAS = 'jardim_laura_cartas_lidas';

  function jaViuIntro() {
    try {
      return localStorage.getItem(STORAGE_KEY_INTRO) === 'true';
    } catch (e) {
      return false;
    }
  }

  function marcarIntroComoVista() {
    try {
      localStorage.setItem(STORAGE_KEY_INTRO, 'true');
    } catch (e) {}
  }

  function obterSaudacaoHorario() {
    const hora = new Date().getHours();
    if (hora >= 5 && hora < 12) return "Bom dia, meu anjo.";
    if (hora >= 12 && hora < 18) return "Boa tarde, meu anjo.";
    return "Boa noite, meu anjo.";
  }

  // Registra visitas e adapta saudação a partir da 2ª abertura
  (function inicializarMemoriaVisitas() {
    try {
      const visitasAntigas = parseInt(localStorage.getItem(STORAGE_KEY_VISITAS) || '0', 10);
      const visitasAtuais = visitasAntigas + 1;
      localStorage.setItem(STORAGE_KEY_VISITAS, String(visitasAtuais));

      if (!localStorage.getItem(STORAGE_KEY_PRIMEIRO_DIA)) {
        localStorage.setItem(STORAGE_KEY_PRIMEIRO_DIA, String(Date.now()));
      }

      if (visitasAtuais > 1) {
        const primeiroDiaMs = parseInt(localStorage.getItem(STORAGE_KEY_PRIMEIRO_DIA) || String(Date.now()), 10);
        const dias = Math.floor((Date.now() - primeiroDiaMs) / (1000 * 60 * 60 * 24));
        const sufixoDias = dias > 0 ? ` Nosso jardim já floresce há ${dias} ${dias === 1 ? 'dia' : 'dias'}.` : " Olha quem voltou pro nosso jardim.";
        if (subtituloPortaoVisita) {
          subtituloPortaoVisita.textContent = `${obterSaudacaoHorario()}${sufixoDias}`;
          subtituloPortaoVisita.classList.remove('mini-card-oculto');
        }
        if (btnAtalhoJardim) {
          btnAtalhoJardim.classList.remove('mini-card-oculto');
        }
      }
    } catch (e) {}
  })();

  // --- Fase Lunar Astronômica Real (0..1) + Clima Real (Open-Meteo, não bloqueante) ---
  let faseLunarAtual = 0.25;
  let estaChovendoLaFora = false;

  (function calcularFaseLunar() {
    const agora = Date.now();
    const luaNovaRef = Date.UTC(2000, 0, 6, 18, 14, 0);
    const cicloSinodico = 29.53058867 * 86400000;
    const idade = ((agora - luaNovaRef) % cicloSinodico + cicloSinodico) % cicloSinodico;
    faseLunarAtual = idade / cicloSinodico; // 0 = nova, 0.5 = cheia
  })();

  (function buscarClimaReal() {
    if (typeof fetch !== 'function' || typeof AbortController === 'undefined') return;
    const lat = (typeof CONFIG !== 'undefined' && typeof CONFIG.CLIMA_LAT === 'number') ? CONFIG.CLIMA_LAT : -23.5505;
    const lon = (typeof CONFIG !== 'undefined' && typeof CONFIG.CLIMA_LON === 'number') ? CONFIG.CLIMA_LON : -46.6333;
    const cidade = (typeof CONFIG !== 'undefined' && CONFIG.CLIMA_CIDADE) ? ` de ${CONFIG.CLIMA_CIDADE}` : '';

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=weather_code`, {
      signal: controller.signal
    })
      .then(res => res.ok ? res.json() : null)
      .then(dados => {
        clearTimeout(timeoutId);
        if (!dados || !dados.current || typeof dados.current.weather_code !== 'number') return;
        const code = dados.current.weather_code;
        const codigosChuva = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99];
        estaChovendoLaFora = codigosChuva.includes(code);

        if (climaDedicatoria) {
          climaDedicatoria.textContent = estaChovendoLaFora
            ? `Está chovendo aí fora${cidade}... trouxe a chuva calma pra regar as nossas flores.`
            : `Olhei para o céu${cidade} hoje e trouxe a lua exata desta noite para cá.`;
          climaDedicatoria.classList.remove('mini-card-oculto');
        }
      })
      .catch(() => {
        clearTimeout(timeoutId);
      });
  })();

  // --- Transição entre telas (Fade 600ms, inert e aria-hidden) ---
  function transicionarTela(telaSaindo, telaEntrando) {
    if (!telaSaindo || !telaEntrando || telaSaindo === telaEntrando) return;

    telaSaindo.classList.add('tela-saindo');
    telaSaindo.inert = true;
    telaSaindo.setAttribute('aria-hidden', 'true');

    setTimeout(() => {
      telaSaindo.classList.remove('tela-ativa', 'tela-saindo');

      telaEntrando.inert = false;
      telaEntrando.setAttribute('aria-hidden', 'false');
      telaEntrando.classList.add('tela-ativa');

      const appEl = document.getElementById('app');
      if (telaEntrando === telaJardim) {
        if (appEl) appEl.classList.add('viewport-jardim-amplo');
        setTimeout(() => {
          if (!loopJardimAtivo) {
            inicializarCanvasJardim();
          } else {
            redimensionarCanvas();
          }
        }, 60);
      } else {
        if (appEl) appEl.classList.remove('viewport-jardim-amplo');
      }
    }, 600);
  }

  // --- Funções da ETAPA 1 (Portão) ---
  function irParaTelaIntro() {
    // Pré-autoriza áudio em navegadores rígidos (iOS Safari)
    if (playerMusica) {
      try { playerMusica.load(); } catch (e) {}
    }

    // Reação imediata de felicidade com o novo GIF do André sorrindo
    if (imgMascote) {
      imgMascote.src = 'assets/img/icone-feliz.gif';
    }

    setTimeout(() => {
      transicionarTela(telaPortao, telaIntro);
    }, 400);
  }

  function ativarModoNao() {
    // Muda para ícone triste
    imgMascote.src = 'assets/img/icone-triste.gif';

    // Dispara animação de tremor uma vez
    imgMascote.classList.remove('anim-shake');
    // Força reflow
    void imgMascote.offsetWidth;
    imgMascote.classList.add('anim-shake');

    // Configura texto exato e botões do mini-card (Estado 1)
    textoAvisoNao.textContent = TEXTO_NAO_PERGUNTA;
    botoesCardEstado1.classList.remove('mini-card-oculto');
    botoesCardEstado2.classList.add('mini-card-oculto');
    cardAvisoNao.classList.remove('mini-card-oculto');
  }

  function mudarParaEsperar() {
    textoAvisoNao.textContent = TEXTO_NAO_ESPERO;
    botoesCardEstado1.classList.add('mini-card-oculto');
    botoesCardEstado2.classList.remove('mini-card-oculto');
  }

  function resetarPortao() {
    imgMascote.src = 'assets/img/icone-neutro.gif';
    cardAvisoNao.classList.add('mini-card-oculto');
    textoAvisoNao.textContent = TEXTO_NAO_PERGUNTA;
    botoesCardEstado1.classList.remove('mini-card-oculto');
    botoesCardEstado2.classList.add('mini-card-oculto');
  }

  // --- Funções do 2FA Romântico (Protocolo de Segurança com Golpe do Reinício Fake) ---
  const STORAGE_KEY_2FA = 'jardim_vitoria_2fa_ok';
  const STORAGE_KEY_2FA_RODADA = 'jardim_vitoria_2fa_rodada';
  let respostaConviteSelecionada = "Aceito, mas duvido você aguentar me olhar nos olhos por muito tempo sem ficar sem graça 😉";
  let rodada2FAAtual = 1;
  const alternativasTentadasRodada1 = new Set();
  let reiniciandoSistema = false;
  let timerIntervaloReboot = null;

  const INDISCRETAS_APELIDOS = {
    chato: "Olocooo... chato?! Um chato que passou semanas cultivando cada pétala desse jardim só pra te ver sorrir? Me respeita, MiVivi! Tenta outra.",
    riquinho: "Olocooo... riquinho?! Minha única riqueza aqui é o tempo que eu passo pensando em você... Mas o encontro eu pago mesmo assim! Errou!",
    anormal: "Olocooo... anormal?! Anormal é a velocidade que meu coração dispara quando vejo uma notificação sua. Não vem que não tem, credencial recusada!",
    amorzinho: "Olocooo... amorzinho até que é fofo, confesso que balancei... Mas você sabe MUITO BEM qual é o apelido que você usa quando quer me desconcertar de verdade!"
  };

  const OPCOES_RODADA_1 = [
    { valor: "chato", rotulo: "Chato" },
    { valor: "riquinho", rotulo: "Riquinho" },
    { valor: "anormal", rotulo: "Anormal" },
    { valor: "amorzinho", rotulo: "Meu Amorzinho" }
  ];

  const OPCOES_RODADA_2 = [
    { valor: "chato", rotulo: "Chato" },
    { valor: "riquinho", rotulo: "Riquinho" },
    { valor: "anormal", rotulo: "Anormal" },
    { valor: "momozinho", rotulo: "Momozinho", ouro: true }
  ];

  function renderizarOpcoes2FA(rodada) {
    if (!containerOpcoes2FA) return;
    containerOpcoes2FA.innerHTML = '';
    const opcoes = (rodada === 1) ? OPCOES_RODADA_1 : OPCOES_RODADA_2;

    opcoes.forEach(opc => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-secundario btn-opcao-2fa' + (opc.ouro ? ' opcao-momozinho-dourada' : '');
      btn.dataset.valor = opc.valor;
      btn.textContent = opc.rotulo;
      btn.addEventListener('click', () => processarCliqueOpcao2FA(opc.valor));
      containerOpcoes2FA.appendChild(btn);
    });
  }

  function processarCliqueOpcao2FA(valor) {
    if (reiniciandoSistema) return;

    if (valor === 'momozinho') {
      autenticar2FAComSucesso();
      return;
    }

    if (imgMascote) {
      imgMascote.src = 'assets/img/icone-triste.gif';
      imgMascote.classList.remove('anim-shake');
      void imgMascote.offsetWidth;
      imgMascote.classList.add('anim-shake');
    }

    const mensagem = INDISCRETAS_APELIDOS[valor] || "Olocooo, sou tudo isso pra você?! Tenta de novo!";
    if (msgErro2FA2) {
      msgErro2FA2.textContent = mensagem;
      msgErro2FA2.className = "msg-feedback-2fa msg-feedback-erro";
      msgErro2FA2.classList.remove('mini-card-oculto');
    }

    if (rodada2FAAtual === 1) {
      alternativasTentadasRodada1.add(valor);

      const btnClicado = containerOpcoes2FA ? containerOpcoes2FA.querySelector(`button[data-valor="${valor}"]`) : null;
      if (btnClicado) {
        btnClicado.classList.add('opcao-tentada');
      }

      // Quando ela tentar todas as alternativas da primeira rodada:
      if (alternativasTentadasRodada1.size >= OPCOES_RODADA_1.length) {
        setTimeout(() => {
          dispararAlertaSegurancaReinicio();
        }, 1200);
      }
    }
  }

  function dispararAlertaSegurancaReinicio() {
    reiniciandoSistema = true;
    if (tituloAlertaReinicio) {
      tituloAlertaReinicio.textContent = "ACESSO NEGADO";
    }
    if (textoAlertaReinicio) {
      textoAlertaReinicio.textContent = "Acesso negado, reiniciando a guia";
    }
    if (painelReinicioFake) {
      painelReinicioFake.classList.remove('mini-card-oculto');
    }

    let segundos = 5;
    if (contadorReinicio) {
      contadorReinicio.textContent = `Reiniciando em ${segundos} segundos...`;
    }
    if (barraReinicioProgresso) {
      barraReinicioProgresso.style.width = '0%';
    }

    if (timerIntervaloReboot) clearInterval(timerIntervaloReboot);

    timerIntervaloReboot = setInterval(() => {
      segundos--;
      const pct = Math.min(100, Math.round(((5 - segundos) / 5) * 100));
      if (barraReinicioProgresso) {
        barraReinicioProgresso.style.width = `${pct}%`;
      }

      if (segundos > 0) {
        if (contadorReinicio) {
          contadorReinicio.textContent = `Reiniciando em ${segundos} ${segundos === 1 ? 'segundo' : 'segundos'}...`;
        }
      } else {
        clearInterval(timerIntervaloReboot);
        timerIntervaloReboot = null;
        if (contadorReinicio) {
          contadorReinicio.textContent = "Reiniciando guia agora...";
        }
        recarregarPaginaComAlternativaCorreta();
      }
    }, 1000);
  }

  function recarregarPaginaComAlternativaCorreta() {
    if (timerIntervaloReboot) {
      clearInterval(timerIntervaloReboot);
      timerIntervaloReboot = null;
    }
    try {
      sessionStorage.setItem(STORAGE_KEY_2FA_RODADA, '2');
    } catch (e) {}
    window.location.reload();
  }

  function verificarNome2FA() {
    if (!input2FANome) return;
    const digitado = input2FANome.value.trim().toLowerCase();
    if (!digitado) {
      if (msgErro2FA1) {
        msgErro2FA1.textContent = "Digite seu primeiro nome para continuar...";
        msgErro2FA1.className = "msg-feedback-2fa msg-feedback-erro";
        msgErro2FA1.classList.remove('mini-card-oculto');
      }
      return;
    }

    const normalizado = digitado.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    // Aceita qualquer variação de Vitória, Vivi, MiVivi ou Laura
    if (normalizado.includes('vitoria') || normalizado.includes('vivi') || normalizado.includes('laura')) {
      if (msgErro2FA1) {
        msgErro2FA1.textContent = "Primeiro nome confirmado com sucesso! ✨";
        msgErro2FA1.className = "msg-feedback-2fa msg-feedback-sucesso";
        msgErro2FA1.classList.remove('mini-card-oculto');
      }
      tocarGotaDeOrvalho();

      if (imgMascote) {
        imgMascote.src = 'assets/img/icone-feliz.gif';
      }

      // Permite que ela leia no tempo dela e clique para avançar
      if (btnProximoPasso1) {
        btnProximoPasso1.classList.remove('mini-card-oculto');
        btnProximoPasso1.focus();
      }
    } else {
      if (imgMascote) {
        imgMascote.src = 'assets/img/icone-triste.gif';
        imgMascote.classList.remove('anim-shake');
        void imgMascote.offsetWidth;
        imgMascote.classList.add('anim-shake');
      }
      if (msgErro2FA1) {
        msgErro2FA1.textContent = "Acesso negado! Este jardim pertence exclusivamente a uma pessoa especial...";
        msgErro2FA1.className = "msg-feedback-2fa msg-feedback-erro";
        msgErro2FA1.classList.remove('mini-card-oculto');
      }
    }
  }

  function avancarParaPassoSobrenome() {
    tocarGotaDeOrvalho();
    if (passo2FA1) passo2FA1.classList.add('mini-card-oculto');
    if (passo2FASobrenome) passo2FASobrenome.classList.remove('mini-card-oculto');
    if (input2FASobrenome) input2FASobrenome.focus();
  }

  function verificarSobrenome2FA() {
    if (!input2FASobrenome) return;
    const digitado = input2FASobrenome.value.trim();
    if (!digitado) {
      if (msgErro2FASobrenome) {
        msgErro2FASobrenome.textContent = "Digite seu sobrenome para validar seu acesso...";
        msgErro2FASobrenome.className = "msg-feedback-2fa msg-feedback-erro";
        msgErro2FASobrenome.classList.remove('mini-card-oculto');
      }
      return;
    }

    if (msgErro2FASobrenome) {
      msgErro2FASobrenome.textContent = "Sobrenome confirmado com sucesso! ✨";
      msgErro2FASobrenome.className = "msg-feedback-2fa msg-feedback-sucesso";
      msgErro2FASobrenome.classList.remove('mini-card-oculto');
    }
    tocarGotaDeOrvalho();

    if (imgMascote) {
      imgMascote.src = 'assets/img/icone-feliz.gif';
    }

    // Permite que ela leia o feedback e avance no tempo dela
    if (btnProximoPasso2) {
      btnProximoPasso2.classList.remove('mini-card-oculto');
      btnProximoPasso2.focus();
    }
  }

  function avancarParaPassoApelidos() {
    tocarGotaDeOrvalho();
    if (passo2FASobrenome) passo2FASobrenome.classList.add('mini-card-oculto');
    if (passo2FA2) passo2FA2.classList.remove('mini-card-oculto');
    renderizarOpcoes2FA(1);
  }

  function autenticar2FAComSucesso() {
    tocarGotaDeOrvalho();
    try {
      localStorage.setItem(STORAGE_KEY_2FA, 'true');
      sessionStorage.removeItem(STORAGE_KEY_2FA_RODADA);
    } catch (e) {}

    if (passo2FA2) passo2FA2.classList.add('mini-card-oculto');
    if (passo2FASucesso) passo2FASucesso.classList.remove('mini-card-oculto');

    if (imgMascote) {
      imgMascote.src = 'assets/img/icone-feliz.gif';
    }

    // Mantém na tela para leitura completa e sem pressa
    if (btnProsseguirApresentacao) {
      btnProsseguirApresentacao.focus();
    }
  }

  function entrarNaApresentacao() {
    tocarGotaDeOrvalho();
    if (container2FA) container2FA.classList.add('mini-card-oculto');
    if (blocoPortaoAutorizado) blocoPortaoAutorizado.classList.remove('mini-card-oculto');
  }

  function inicializar2FA() {
    // Garante que o 2FA SEMPRE seja exibido na abertura da tela, sem pular
    if (container2FA) container2FA.classList.remove('mini-card-oculto');
    if (blocoPortaoAutorizado) blocoPortaoAutorizado.classList.add('mini-card-oculto');

    let rodadaSalva = null;
    try {
      rodadaSalva = sessionStorage.getItem(STORAGE_KEY_2FA_RODADA);
    } catch (e) {}

    if (rodadaSalva === '2') {
      rodada2FAAtual = 2;
      // Ao recarregar a página após o alerta, a alternativa correta ("Momozinho") aparece imediatamente
      if (passo2FA1) passo2FA1.classList.add('mini-card-oculto');
      if (passo2FASobrenome) passo2FASobrenome.classList.add('mini-card-oculto');
      if (passo2FA2) passo2FA2.classList.remove('mini-card-oculto');
      if (passo2FASucesso) passo2FASucesso.classList.add('mini-card-oculto');
      if (painelReinicioFake) painelReinicioFake.classList.add('mini-card-oculto');

      if (subtitulo2FAPergunta) {
        subtitulo2FAPergunta.textContent = "Qual é o apelido que você usa para me provocar e que eu finjo que não gosto, mas adoro?";
      }
      if (msgErro2FA2) {
        msgErro2FA2.textContent = "Sistema reiniciado com novas credenciais carregadas.";
        msgErro2FA2.className = "msg-feedback-2fa msg-feedback-sucesso";
        msgErro2FA2.classList.remove('mini-card-oculto');
      }
      if (imgMascote) {
        imgMascote.src = 'assets/img/icone-neutro.gif';
      }
      renderizarOpcoes2FA(2);
    } else {
      rodada2FAAtual = 1;
      alternativasTentadasRodada1.clear();
      if (passo2FA1) passo2FA1.classList.remove('mini-card-oculto');
      if (passo2FASobrenome) passo2FASobrenome.classList.add('mini-card-oculto');
      if (passo2FA2) passo2FA2.classList.add('mini-card-oculto');
      if (passo2FASucesso) passo2FASucesso.classList.add('mini-card-oculto');
      renderizarOpcoes2FA(1);
    }

    // Aba 1: Primeiro Nome
    if (btn2FANome && input2FANome) {
      btn2FANome.addEventListener('click', verificarNome2FA);
      input2FANome.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          verificarNome2FA();
        }
      });
    }
    if (btnProximoPasso1) {
      btnProximoPasso1.addEventListener('click', avancarParaPassoSobrenome);
    }

    // Aba 2: Sobrenome
    if (btn2FASobrenome && input2FASobrenome) {
      btn2FASobrenome.addEventListener('click', verificarSobrenome2FA);
      input2FASobrenome.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          verificarSobrenome2FA();
        }
      });
    }
    if (btnProximoPasso2) {
      btnProximoPasso2.addEventListener('click', avancarParaPassoApelidos);
    }

    // Modal de Reinício Manual: botão para recarregar imediatamente
    if (btnReinicioManual) {
      btnReinicioManual.addEventListener('click', recarregarPaginaComAlternativaCorreta);
    }

    // Aba 4: Entrar na Apresentação no tempo dela
    if (btnProsseguirApresentacao) {
      btnProsseguirApresentacao.addEventListener('click', entrarNaApresentacao);
    }
  }

  // --- Funções da ETAPA 2 (Tela 2: Iniciar + Making-of) ---
  let indiceFraseAtual = 0;
  let timerFrase = null;
  let timerTrocaFrase = null;
  let animacaoCancelada = false;

  function concluirIntro() {
    if (timerFrase) {
      clearTimeout(timerFrase);
      timerFrase = null;
    }
    if (timerTrocaFrase) {
      clearTimeout(timerTrocaFrase);
      timerTrocaFrase = null;
    }
    marcarIntroComoVista();
    // Gancho para a Etapa 3: transiciona para a tela de semente
    transicionarTela(telaIntro, telaSemente);
  }

  function exibirFrase(index) {
    if (animacaoCancelada) return;

    if (index >= FRASES_MAKING_OF.length) {
      concluirIntro();
      return;
    }

    indiceFraseAtual = index;
    fraseMakingof.textContent = FRASES_MAKING_OF[index];
    fraseMakingof.classList.add('visivel');

    // Fica visível por ~5400ms para leitura calma e acolhedora, depois desvanece
    timerFrase = setTimeout(() => {
      fraseMakingof.classList.remove('visivel');
      
      // Aguarda 800ms do fade out e avança suavemente para a próxima
      timerTrocaFrase = setTimeout(() => {
        exibirFrase(index + 1);
      }, 800);
    }, 5400);
  }

  // Toque suave em qualquer ponto da tela avança para a próxima frase sem pular a história
  function proximaFraseManual() {
    if (blocoFrasesMakingof.classList.contains('mini-card-oculto')) return;
    if (timerFrase) {
      clearTimeout(timerFrase);
      timerFrase = null;
    }
    if (timerTrocaFrase) {
      clearTimeout(timerTrocaFrase);
      timerTrocaFrase = null;
    }
    fraseMakingof.classList.remove('visivel');
    timerTrocaFrase = setTimeout(() => {
      exibirFrase(indiceFraseAtual + 1);
    }, 380);
  }

  function iniciarMakingOf() {
    animacaoCancelada = false;
    indiceFraseAtual = 0;

    // Oculta bloco de boas-vindas inicial e exibe o bloco das frases
    blocoIntroInicial.classList.add('mini-card-oculto');
    blocoFrasesMakingof.classList.remove('mini-card-oculto');

    exibirFrase(0);
  }

  // --- ETAPA 3: SEMENTE, PRIMEIRO CONTATO E JARDIM ---
  let sementeEscolhida = (typeof SEMENTES !== 'undefined' && SEMENTES.risada) ? SEMENTES.risada : {
    nome: "Risada",
    paleta: ["#ffcfa6", "#ffe7a3", "#f4a9c4"],
    centro: "#ffb088",
    formato: "redondo",
    fraseFinal: "Você escolheu Risada. Eu já sabia."
  };

  // --- Romantic Audio Engine (Bus Master SFX com ADSR, Filtro Suave e Controle de Picos) ---
  const STORAGE_KEY_AUDIO_PREF = 'jardim_audio_prefs_v1';
  let musicaLigada = true;
  let sfxLigado = true;
  let sfxBusCache = null;
  let ultimoSfxTimestamp = 0;

  (function carregarPreferenciasAudio() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_AUDIO_PREF);
      if (raw) {
        const p = JSON.parse(raw);
        if (typeof p.musica === 'boolean') musicaLigada = p.musica;
        if (typeof p.sfx === 'boolean') sfxLigado = p.sfx;
      }
    } catch (e) {}
  })();

  function salvarPreferenciasAudio() {
    try {
      localStorage.setItem(STORAGE_KEY_AUDIO_PREF, JSON.stringify({ musica: musicaLigada, sfx: sfxLigado }));
    } catch (e) {}
  }

  function obterBarramentoSfx() {
    const ctxA = inicializarAudioContext();
    if (!ctxA) return null;
    if (ctxA.state === 'suspended') {
      try { ctxA.resume(); } catch (e) {}
    }
    if (sfxBusCache && sfxBusCache.ctx === ctxA) {
      return sfxBusCache;
    }
    const filtro = ctxA.createBiquadFilter();
    filtro.type = 'lowpass';
    filtro.frequency.setValueAtTime(1850, ctxA.currentTime);
    filtro.Q.setValueAtTime(0.65, ctxA.currentTime);

    const compressor = ctxA.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-18, ctxA.currentTime);
    compressor.knee.setValueAtTime(18, ctxA.currentTime);
    compressor.ratio.setValueAtTime(4, ctxA.currentTime);
    compressor.attack.setValueAtTime(0.01, ctxA.currentTime);
    compressor.release.setValueAtTime(0.18, ctxA.currentTime);

    const masterGain = ctxA.createGain();
    masterGain.gain.setValueAtTime(sfxLigado ? 0.85 : 0.0001, ctxA.currentTime);

    filtro.connect(compressor);
    compressor.connect(masterGain);
    masterGain.connect(ctxA.destination);

    sfxBusCache = { ctx: ctxA, input: filtro, masterGain };
    return sfxBusCache;
  }

  function atualizarControlesAudioUI() {
    if (playerMusica) {
      playerMusica.muted = !musicaLigada;
    }
    if (sfxBusCache && sfxBusCache.ctx && sfxBusCache.masterGain) {
      const t = sfxBusCache.ctx.currentTime;
      sfxBusCache.masterGain.gain.cancelScheduledValues(t);
      sfxBusCache.masterGain.gain.setTargetAtTime(sfxLigado ? 0.85 : 0.0001, t, 0.04);
    }
    if (btnAudioMusica) {
      btnAudioMusica.setAttribute('aria-pressed', musicaLigada ? 'true' : 'false');
      btnAudioMusica.textContent = musicaLigada ? '🎵 Música: ligada' : '🎵 Música: desligada';
    }
    if (btnAudioSfx) {
      btnAudioSfx.setAttribute('aria-pressed', sfxLigado ? 'true' : 'false');
      btnAudioSfx.textContent = sfxLigado ? '✨ Efeitos: ligados' : '✨ Efeitos: desligados';
    }
    if (btnPainelAudio) {
      const tudoMudo = !musicaLigada && !sfxLigado;
      btnPainelAudio.textContent = tudoMudo ? '🔇' : '🔊';
      btnPainelAudio.setAttribute('aria-label', tudoMudo ? 'Som silenciado — abrir controles de áudio' : 'Controles de música e efeitos sonoros');
    }
  }

  function tocarNotaPianoSuave(freq, atrasoSec, duracaoSec, picoGanho) {
    if (!sfxLigado) return;
    try {
      const bus = obterBarramentoSfx();
      if (!bus) return;
      const ctxA = bus.ctx;
      const t0 = ctxA.currentTime + (atrasoSec || 0);
      const dur = Math.max(0.25, duracaoSec || 0.85);
      const pico = Math.min(0.055, picoGanho || 0.032);

      // Fundamental quente (sine) + 2º harmônico suave (triangle) em 18%
      const osc1 = ctxA.createOscillator();
      const osc2 = ctxA.createOscillator();
      const g1 = ctxA.createGain();
      const g2 = ctxA.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, t0);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, t0);

      // Envelope ADSR delicado (ataque 22ms sem clique, decay suave, release natural)
      g1.gain.setValueAtTime(0.0001, t0);
      g1.gain.linearRampToValueAtTime(pico, t0 + 0.022);
      g1.gain.exponentialRampToValueAtTime(pico * 0.35, t0 + 0.22);
      g1.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      g2.gain.setValueAtTime(0.0001, t0);
      g2.gain.linearRampToValueAtTime(pico * 0.18, t0 + 0.018);
      g2.gain.exponentialRampToValueAtTime(0.0001, t0 + dur * 0.55);

      osc1.connect(g1);
      osc2.connect(g2);
      g1.connect(bus.input);
      g2.connect(bus.input);

      osc1.start(t0);
      osc2.start(t0);
      osc1.stop(t0 + dur + 0.04);
      osc2.stop(t0 + dur + 0.04);
    } catch (e) {}
  }

  // 1. Seleção de Sementes com acorde de piano suave (ADSR + filtro)
  function tocarAcordeSemente(chave) {
    if (!sfxLigado) return;
    const acordes = {
      risada: [523.25, 659.25, 783.99],
      cafe: [261.63, 329.63, 392.0],
      abraco: [349.23, 440.0, 523.25]
    };
    const notas = acordes[chave] || acordes.risada;
    notas.forEach((freq, idx) => {
      tocarNotaPianoSuave(freq, idx * 0.09, 1.1, 0.03);
    });
  }

  botoesSemente.forEach(botao => {
    botao.addEventListener('click', () => {
      const chave = botao.getAttribute('data-semente');
      if (typeof SEMENTES !== 'undefined' && SEMENTES[chave]) {
        sementeEscolhida = SEMENTES[chave];
        agendarSalvarMemoria();
      }
      tocarAcordeSemente(chave);
      transicionarTela(telaSemente, telaContato);
      iniciarLoopContato();
    });
  });

  // 2. Primeiro Contato (Segurar dedo, raízes de luz + presença suave + batimento sonoro/tátil)
  const CIRC_ANEL = 439.82; // 2 * PI * 70
  let progressoContato = 0;
  let segurandoContato = false;
  let contatoConcluido = false;
  let timerVibracao = null;
  let ultimoTempoContato = performance.now();
  let ctxContato = null;

  function renderizarRaizesContato(prog) {
    if (!canvasContato) return;
    if (!ctxContato) ctxContato = canvasContato.getContext('2d');
    const rect = canvasContato.getBoundingClientRect();
    const dprC = Math.min(window.devicePixelRatio || 1, 2);
    if (canvasContato.width !== Math.round(rect.width * dprC) || canvasContato.height !== Math.round(rect.height * dprC)) {
      canvasContato.width = Math.round(rect.width * dprC);
      canvasContato.height = Math.round(rect.height * dprC);
    }
    ctxContato.setTransform(dprC, 0, 0, dprC, 0, 0);
    ctxContato.clearRect(0, 0, rect.width, rect.height);

    if (prog <= 0.01) return;

    const cx = rect.width * 0.5;
    const cy = rect.height * 0.54;
    const alcanceMax = Math.max(rect.width, rect.height) * 0.55;
    const ramos = 10;

    ctxContato.save();
    for (let i = 0; i < ramos; i++) {
      const ang = (i / ramos) * Math.PI * 2 + 0.2;
      const dist = alcanceMax * prog;
      const endX = cx + Math.cos(ang) * dist;
      const endY = cy + Math.sin(ang) * dist;
      const ctrlX = cx + Math.cos(ang + 0.25) * dist * 0.55;
      const ctrlY = cy + Math.sin(ang + 0.25) * dist * 0.55;

      ctxContato.strokeStyle = i % 2 === 0
        ? `rgba(244, 169, 196, ${0.12 + prog * 0.35})`
        : `rgba(255, 231, 163, ${0.1 + prog * 0.3})`;
      ctxContato.lineWidth = 1.4;
      ctxContato.beginPath();
      ctxContato.moveTo(cx, cy);
      ctxContato.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
      ctxContato.stroke();

      ctxContato.fillStyle = `rgba(255, 231, 163, ${prog * 0.65})`;
      ctxContato.beginPath();
      ctxContato.arc(endX, endY, 1.8, 0, Math.PI * 2);
      ctxContato.fill();
    }
    ctxContato.restore();
  }

  function tocarPulsoSubGrave(freqInicio, freqFim, atrasoSec) {
    if (!sfxLigado) return;
    try {
      const bus = obterBarramentoSfx();
      if (!bus) return;
      const ctxA = bus.ctx;
      const t0 = ctxA.currentTime + atrasoSec;
      const osc = ctxA.createOscillator();
      const gain = ctxA.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freqInicio, t0);
      osc.frequency.exponentialRampToValueAtTime(freqFim, t0 + 0.14);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.055, t0 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
      osc.connect(gain);
      gain.connect(bus.input);
      osc.start(t0);
      osc.stop(t0 + 0.2);
    } catch (e) {}
  }

  function vibrarBatida() {
    // Vibração física (Android) + batimento cardíaco sonoro quentinho (iPhone & Android)
    try {
      if ('vibrate' in navigator) {
        navigator.vibrate([60, 90, 60]);
      }
    } catch (e) {}
    tocarPulsoSubGrave(72, 42, 0);
    tocarPulsoSubGrave(64, 38, 0.16);
  }

  function iniciarVibracao() {
    vibrarBatida();
    if (timerVibracao) clearInterval(timerVibracao);
    timerVibracao = setInterval(vibrarBatida, 640);
  }

  function pararVibracao() {
    if (timerVibracao) {
      clearInterval(timerVibracao);
      timerVibracao = null;
    }
    try {
      if ('vibrate' in navigator) {
        navigator.vibrate(0);
      }
    } catch (e) {}
  }

  function atualizarAnelContato(timestamp) {
    if (contatoConcluido) return;

    const delta = timestamp - ultimoTempoContato;
    ultimoTempoContato = timestamp;

    if (segurandoContato) {
      // Completa em 3 segundos (3000 ms)
      progressoContato = Math.min(1, progressoContato + delta / 3000);
      if (progressoContato >= 1) {
        finalizarContato();
        return;
      }
    } else {
      // Se soltar, desce devagar em cerca de 1,5 segundos (1500 ms)
      progressoContato = Math.max(0, progressoContato - delta / 1500);
    }

    if (circuloProgresso) {
      const offset = CIRC_ANEL * (1 - progressoContato);
      circuloProgresso.style.strokeDashoffset = offset;
    }

    if (!prefereReducaoMovimento()) {
      renderizarRaizesContato(progressoContato);
    }

    requestAnimationFrame(atualizarAnelContato);
  }

  function iniciarLoopContato() {
    progressoContato = 0;
    segurandoContato = false;
    contatoConcluido = false;
    if (circuloProgresso) {
      circuloProgresso.style.strokeDashoffset = CIRC_ANEL;
    }
    if (imgContatoPresenca) imgContatoPresenca.classList.remove('visivel');
    ultimoTempoContato = performance.now();
    requestAnimationFrame(atualizarAnelContato);
  }

  function iniciarToqueContato(e) {
    if (contatoConcluido) return;
    if (e && e.cancelable) e.preventDefault();
    segurandoContato = true;
    if (luzPulso) luzPulso.classList.add('ativo');
    if (imgContatoPresenca) imgContatoPresenca.classList.add('visivel');
    iniciarVibracao();
  }

  function finalizarToqueContato() {
    if (contatoConcluido) return;
    segurandoContato = false;
    if (luzPulso) luzPulso.classList.remove('ativo');
    if (imgContatoPresenca) imgContatoPresenca.classList.remove('visivel');
    pararVibracao();
  }

  // --- ETAPA 4: MÚSICA, CONTROLES, LEGENDAS E MODO ?SYNC ---
  let duracaoMusica = 230.4; // Duração real da gravação local (230,43s) para fallback
  let relogioInternoId = null;
  let syncAudioIntervalId = null;
  let tempoAtualSimulado = 0;
  let audioFalhou = false;
  let indiceLegendaAtiva = -1;
  let emInterludioLegenda = false;
  let sequenciaSyncLegenda = 0;
  let timerEntradaPt = null;

  // --- ETAPA 5: FINAL, AJUDA, CARTAS COLECIONÁVEIS E REVISÃO ---
  let timerAparicaoCafe = null;
  let musicaTerminada = false;
  let primeiraFlorUsuarioPlantada = false;
  let hintInicialExibida = false;
  let pensamentoLaura = '';

  const cartasColetadas = (function carregarCartasSalvas() {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY_CARTAS);
      const parsed = salvo ? JSON.parse(salvo) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  })();

  function salvarCartasColetadas() {
    try {
      localStorage.setItem(STORAGE_KEY_CARTAS, JSON.stringify(cartasColetadas));
    } catch (e) {}
    agendarSalvarMemoria();
  }

  // Cadência de encerramento breve e acolhedora (substitui o drone contínuo incômodo por acorde suave com fade natural de 3,8s)
  let padNodes = null;
  function iniciarPadNoturno() {
    if (!sfxLigado || (playerMusica && playerMusica.muted)) return;
    // Arpejo delicado de encerramento em Aadd9 que dissolve naturalmente em silêncio acolhedor
    const notasEncerramento = [220.0, 277.18, 329.63, 493.88];
    notasEncerramento.forEach((freq, idx) => {
      tocarNotaPianoSuave(freq, idx * 0.22, 2.8, 0.024);
    });
  }

  function pararPadNoturno() {
    padNodes = null;
  }

  function mostrarPonteInstrumental(currentTime) {
    if (!aberturaInstrumental) return;
    if (currentTime >= 1.5 && currentTime < 9.5) {
      aberturaInstrumental.textContent = "Feche os olhos um instante e ouça o violão...";
      aberturaInstrumental.classList.remove('mini-card-oculto');
      aberturaInstrumental.classList.add('visivel');
    } else if (currentTime >= 9.5 && currentTime < 19.5) {
      aberturaInstrumental.textContent = "O jardim inteiro espera pelo seu toque.";
      aberturaInstrumental.classList.add('visivel');
    } else {
      aberturaInstrumental.classList.remove('visivel');
    }

    // Dica silenciosa de micro-onboarding até o primeiro toque ou 20s
    if (dicaJardimInicial && !primeiraFlorUsuarioPlantada) {
      if (currentTime >= 2.5 && currentTime < 19.5 && !hintInicialExibida) {
        dicaJardimInicial.classList.remove('mini-card-oculto');
        void dicaJardimInicial.offsetWidth;
        dicaJardimInicial.classList.add('visivel');
      } else if (currentTime >= 19.5) {
        dicaJardimInicial.classList.remove('visivel');
        hintInicialExibida = true;
      }
    }
  }

  function ocultarDicaOnboarding() {
    primeiraFlorUsuarioPlantada = true;
    hintInicialExibida = true;
    if (dicaJardimInicial) {
      dicaJardimInicial.classList.remove('visivel');
      setTimeout(() => dicaJardimInicial.classList.add('mini-card-oculto'), 800);
    }
  }

  function finalizar() {
    musicaTerminada = true;
    // 1. Céu fica no amanhecer completo
    setProgresso(1);

    // Dispara uma estrela cadente cruzando o céu no amanhecer + pad sonoro acolhedor
    dispararEstrelaCadente();
    iniciarPadNoturno();

    // Linha de progresso no fim
    if (linhaProgressoMusica) {
      linhaProgressoMusica.style.width = '100%';
    }

    // 2. Legendas e ponte instrumental somem com fade suave e timers são cancelados
    cancelarTimerEntradaPt();
    pararPollSyncAudio();
    pararRelogioInternoFallback();
    if (aberturaInstrumental) aberturaInstrumental.classList.remove('visivel');
    
    if (containerLetrasSpotify) {
      containerLetrasSpotify.style.opacity = '0';
      containerLetrasSpotify.style.transition = 'opacity 1s ease';
    }

    // 3. Exibe container final em sequência com fade lento
    if (containerFinal) {
      containerFinal.classList.remove('mini-card-oculto');
    }

    // a) Frase da semente escolhida
    if (fraseSementeFinal) {
      fraseSementeFinal.textContent = (sementeEscolhida && sementeEscolhida.fraseFinal)
        ? sementeEscolhida.fraseFinal
        : "Você escolheu com o coração. Eu já sabia.";
      fraseSementeFinal.classList.add('visivel');
    }

    // b) Em seguida, fixa na tela o mascote com café e a pergunta
    if (timerAparicaoCafe) clearTimeout(timerAparicaoCafe);
    timerAparicaoCafe = setTimeout(() => {
      if (contadorFloresFinal) {
        contadorFloresFinal.textContent = `Você fez desabrochar ${contadorFlores} flores hoje 🌸`;
      }

      const imgCafe = document.getElementById('img-mascote-cafe');
      if (imgCafe) {
        imgCafe.src = 'assets/img/icone-cafe.gif';
      }

      if (blocoPedidoCafe) {
        blocoPedidoCafe.classList.remove('mini-card-oculto');
        void blocoPedidoCafe.offsetWidth; // força reflow
        blocoPedidoCafe.classList.add('visivel');
      }

      // Configura botão WhatsApp se o número estiver preenchido
      configurarBotaoWhatsApp();
    }, 2400);

    if (typeof window.JardimApp !== 'undefined' && typeof window.JardimApp.aoFinalizar === 'function') {
      window.JardimApp.aoFinalizar();
    }
  }

  function obterNumeroWhatsApp() {
    if (typeof window !== 'undefined' && window.JARDIM_CONFIG_LOCAL && typeof window.JARDIM_CONFIG_LOCAL.WHATSAPP_NUMERO === 'string' && window.JARDIM_CONFIG_LOCAL.WHATSAPP_NUMERO.trim().length > 0) {
      return window.JARDIM_CONFIG_LOCAL.WHATSAPP_NUMERO.trim();
    }
    if (typeof WHATSAPP === 'string' && WHATSAPP.trim().length > 0) {
      return WHATSAPP.trim();
    }
    if (typeof CONFIG !== 'undefined' && CONFIG.WHATSAPP_NUMERO && CONFIG.WHATSAPP_NUMERO.trim().length > 0) {
      return CONFIG.WHATSAPP_NUMERO.trim();
    }
    return "";
  }

  function textoWhatsAppValido(texto) {
    // Com a flag u, um par UTF-16 válido é lido como um único ponto de código.
    return !/[\uD800-\uDFFF\uFFFD]/u.test(texto);
  }

  function montarLinkWhatsApp(numero, mensagem) {
    return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  }

  function configurarBotaoWhatsApp() {
    const numeroWa = obterNumeroWhatsApp();

    if (numeroWa.length > 0 && btnResponderCafe) {
      const baseMsg = (typeof MENSAGEM_WHATSAPP !== 'undefined' && MENSAGEM_WHATSAPP)
        ? MENSAGEM_WHATSAPP
        : "Aceito o café";
      const msgTexto = pensamentoLaura
        ? `${baseMsg} — "${pensamentoLaura}"`
        : baseMsg;
      if (textoWhatsAppValido(msgTexto)) {
        btnResponderCafe.href = montarLinkWhatsApp(numeroWa, msgTexto);
        btnResponderCafe.classList.remove('mini-card-oculto');
        return;
      }
    }
    if (btnResponderCafe) {
      btnResponderCafe.removeAttribute('href');
      btnResponderCafe.classList.add('mini-card-oculto');
    }
  }

  if (formFlorLaura && inputFlorLaura) {
    formFlorLaura.addEventListener('submit', (e) => {
      e.preventDefault();
      const texto = inputFlorLaura.value.trim();
      if (!texto) return;

      pensamentoLaura = texto;
      plantarFlorDaLaura(texto);
      configurarBotaoWhatsApp();
      tocarGotaDeOrvalho();

      if (contadorFloresFinal) {
        contadorFloresFinal.textContent = `Você fez desabrochar ${contadorFlores} flores hoje 🌸`;
      }
      if (feedbackFlorLaura) {
        feedbackFlorLaura.textContent = 'Sua flor nasceu no jardim e foi guardada na sua lembrança 🌸';
        feedbackFlorLaura.classList.remove('mini-card-oculto');
      }
      inputFlorLaura.value = '';
      formFlorLaura.classList.add('mini-card-oculto');
    });
  }

  let previaEditadaManualmente = false;

  function montarMensagemWhatsAppEditavel(textoLivre) {
    if (!textoLivre.trim()) return '';
    const agora = new Date();
    const dataHoraHoje = agora.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }) +
      ' às ' + agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    return `🌸 Jardim da MiVivi 🌸\n\n` +
      `${textoLivre}\n\n` +
      `🌱 Flores cultivadas hoje: ${contadorFlores}\n` +
      `🕒 ${dataHoraHoje}`;
  }

  // --- Recado 100% Opcional com Pré-visualização Editável ---
  if (textoCartinhaVitoria) {
    textoCartinhaVitoria.addEventListener('input', function() {
      this.style.height = 'auto';
      this.style.height = Math.max(96, this.scrollHeight + 4) + 'px';
      if (previewMensagemWa && !previaEditadaManualmente) {
        previewMensagemWa.value = montarMensagemWhatsAppEditavel(this.value);
      }
    });
  }

  if (previewMensagemWa) {
    previewMensagemWa.addEventListener('input', () => {
      previaEditadaManualmente = previewMensagemWa.value.trim().length > 0;
    });
  }

  // Continuar explorando o jardim sem precisar responder
  if (btnContinuarExplorando) {
    btnContinuarExplorando.addEventListener('click', () => {
      if (containerFinal) containerFinal.classList.add('mini-card-oculto');
      if (btnReabrirDespedida) btnReabrirDespedida.classList.remove('mini-card-oculto');
      tocarGotaDeOrvalho();
      anunciarInteracaoJardim('Você voltou a explorar o jardim livremente.');
    });
  }

  if (btnReabrirDespedida) {
    btnReabrirDespedida.addEventListener('click', () => {
      if (containerFinal) containerFinal.classList.remove('mini-card-oculto');
      btnReabrirDespedida.classList.add('mini-card-oculto');
      tocarGotaDeOrvalho();
    });
  }

  // Controles independentes de Música e Efeitos Sonoros (Popover no canto inferior esquerdo)
  if (btnPainelAudio && popoverAudio) {
    btnPainelAudio.addEventListener('click', () => {
      const abrindo = popoverAudio.classList.contains('mini-card-oculto');
      popoverAudio.classList.toggle('mini-card-oculto', !abrindo);
      btnPainelAudio.setAttribute('aria-expanded', abrindo ? 'true' : 'false');
    });
  }
  if (btnAudioMusica) {
    btnAudioMusica.addEventListener('click', () => {
      musicaLigada = !musicaLigada;
      salvarPreferenciasAudio();
      atualizarControlesAudioUI();
    });
  }
  if (btnAudioSfx) {
    btnAudioSfx.addEventListener('click', () => {
      sfxLigado = !sfxLigado;
      salvarPreferenciasAudio();
      atualizarControlesAudioUI();
      if (sfxLigado) tocarNotaPianoSuave(659.25, 0, 0.5, 0.025);
    });
  }
  if (btnAudioSilenciarTudo) {
    btnAudioSilenciarTudo.addEventListener('click', () => {
      musicaLigada = false;
      sfxLigado = false;
      salvarPreferenciasAudio();
      atualizarControlesAudioUI();
    });
  }
  atualizarControlesAudioUI();

  // Prevenção de oclusão por teclado virtual no celular (Scroll suave ao focar)
  [input2FANome, input2FASobrenome, textoCartinhaVitoria, previewMensagemWa].forEach(el => {
    if (el) {
      el.addEventListener('focus', () => {
        setTimeout(() => {
          try {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          } catch (e) {}
        }, 280);
      });
    }
  });

  if (btnEnviarCartinhaWa) {
    btnEnviarCartinhaWa.addEventListener('click', () => {
      const textoBase = textoCartinhaVitoria ? textoCartinhaVitoria.value : '';
      const textoPrevia = previewMensagemWa ? previewMensagemWa.value : '';
      const temPrevia = textoPrevia.trim().length > 0;
      const msgFormatada = temPrevia ? textoPrevia : montarMensagemWhatsAppEditavel(textoBase);

      // Nunca atribui sentimentos ou respostas automáticas quando o recado está vazio
      if (!msgFormatada) {
        if (feedbackEnvioCartinha) {
          feedbackEnvioCartinha.textContent = 'Se quiser enviar um recado, escreva suas palavras acima — ou continue explorando o jardim sem pressa 🌸';
          feedbackEnvioCartinha.classList.remove('mini-card-oculto');
        }
        if (textoCartinhaVitoria) textoCartinhaVitoria.focus();
        return;
      }

      if (!textoWhatsAppValido(msgFormatada)) {
        if (feedbackEnvioCartinha) {
          feedbackEnvioCartinha.textContent = 'Há um caractere inválido no recado. Revise a prévia antes de abrir o WhatsApp.';
          feedbackEnvioCartinha.classList.remove('mini-card-oculto');
        }
        const campoRecado = temPrevia ? previewMensagemWa : textoCartinhaVitoria;
        if (campoRecado) campoRecado.focus();
        return;
      }

      if (previewMensagemWa && !temPrevia) {
        previewMensagemWa.value = msgFormatada;
      }

      const numeroWa = obterNumeroWhatsApp();

      // Salva recado localmente
      try {
        const textoLocal = textoBase.trim() && textoWhatsAppValido(textoBase) ? textoBase : msgFormatada;
        localStorage.setItem('jardim_cartinha_vitoria', textoLocal);
      } catch (e) {}

      tocarGotaDeOrvalho();

      if (!numeroWa) {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(msgFormatada).catch(() => {});
          }
        } catch (err) {}
        if (feedbackEnvioCartinha) {
          feedbackEnvioCartinha.textContent = 'Seu recado foi guardado no jardim! Configure o WhatsApp local para abrir o envio direto. 💌';
          feedbackEnvioCartinha.classList.remove('mini-card-oculto');
        }
        return;
      }

      if (feedbackEnvioCartinha) {
        feedbackEnvioCartinha.textContent = 'Mensagem pronta no WhatsApp com as suas palavras 💌';
        feedbackEnvioCartinha.classList.remove('mini-card-oculto');
      }

      const urlWa = montarLinkWhatsApp(numeroWa, msgFormatada);
      // Abertura blindada para Safari/iOS e navegadores móveis sem bloqueio de pop-up
      try {
        const linkTemp = document.createElement('a');
        linkTemp.href = urlWa;
        linkTemp.target = '_blank';
        linkTemp.rel = 'noopener noreferrer';
        document.body.appendChild(linkTemp);
        linkTemp.click();
        setTimeout(() => {
          if (linkTemp.parentNode) linkTemp.parentNode.removeChild(linkTemp);
        }, 200);
      } catch (err) {
        window.location.href = urlWa;
      }
    });
  }

  function reiniciarJardimEMusica() {
    musicaTerminada = false;
    pararPadNoturno();
    // Cancela todos os timers de sincronização e transições pendentes antes de reiniciar
    cancelarTimerEntradaPt();
    pararPollSyncAudio();
    pararRelogioInternoFallback();
    // Esconde tela final e botão de reabrir despedida
    if (timerAparicaoCafe) clearTimeout(timerAparicaoCafe);
    if (containerFinal) containerFinal.classList.add('mini-card-oculto');
    if (btnReabrirDespedida) btnReabrirDespedida.classList.add('mini-card-oculto');
    if (fraseSementeFinal) fraseSementeFinal.classList.remove('visivel');
    if (blocoPedidoCafe) {
      blocoPedidoCafe.classList.remove('visivel');
      blocoPedidoCafe.classList.add('mini-card-oculto');
    }

    // Reinicia contadores de legendas e linha de progresso
    indiceLegendaAtiva = -1;
    emInterludioLegenda = false;
    if (linhaProgressoMusica) linhaProgressoMusica.style.width = '0%';
    setProgresso(0);

    if (containerLetrasSpotify) {
      containerLetrasSpotify.style.opacity = '1';
      if (textoEspanholAnterior) textoEspanholAnterior.textContent = '';
      if (textoTraducaoAnterior) textoTraducaoAnterior.textContent = '';
      if (textoEspanholAtual) {
        textoEspanholAtual.textContent = '';
        textoEspanholAtual.classList.remove('visivel');
      }
      if (textoTraducaoAtual) {
        textoTraducaoAtual.textContent = '';
        textoTraducaoAtual.classList.remove('visivel');
      }
      if (textoEspanholProxima) textoEspanholProxima.textContent = '';
      atualizarEstadoTrilhaSpotify(-1, 0, true);
    }

    // Reinicia áudio sem recarregar e sem limpar as flores já plantadas
    if (playerMusica && !audioFalhou) {
      playerMusica.currentTime = 0;
      const playProm = playerMusica.play();
      if (playProm !== undefined) {
        playProm.catch(() => {
          avisoAudioBloqueado.classList.remove('mini-card-oculto');
        });
      }
    } else {
      iniciarRelogioInternoFallback();
    }
  }

  if (btnOuvirDeNovo) {
    btnOuvirDeNovo.addEventListener('click', reiniciarJardimEMusica);
  }

  // Modal Colecionável: Todas as Cartas Coletadas
  function abrirCartaCompleta() {
    if (!modalCartaCompleta || !listaCartasColetadas) return;
    const total = typeof BILHETES !== 'undefined' ? BILHETES.length : 6;
    const faltam = Math.max(0, total - cartasColetadas.length);

    if (statusCartasColetadas) {
      statusCartasColetadas.textContent = faltam === 0
        ? `Você encontrou todas as ${total} cartas!`
        : `${cartasColetadas.length} de ${total} encontradas — ainda há ${faltam} flor(es) brilhante(s) no jardim.`;
    }

    listaCartasColetadas.innerHTML = '';
    if (cartasColetadas.length === 0) {
      const li = document.createElement('li');
      li.className = 'carta-faltante';
      li.textContent = 'Toque nas flores com aura brilhante pelo jardim para abrir suas cartas.';
      listaCartasColetadas.appendChild(li);
    } else {
      cartasColetadas.forEach((texto, idx) => {
        const li = document.createElement('li');
        li.textContent = `${idx + 1}. ${texto}`;
        listaCartasColetadas.appendChild(li);
      });
    }

    modalCartaCompleta.classList.remove('mini-card-oculto');
    modalCartaCompleta.setAttribute('aria-hidden', 'false');
    if (btnFecharCartaCompleta) btnFecharCartaCompleta.focus();
  }

  function fecharCartaCompleta() {
    if (!modalCartaCompleta) return;
    modalCartaCompleta.classList.add('mini-card-oculto');
    modalCartaCompleta.setAttribute('aria-hidden', 'true');
  }

  if (btnLerCartasFinal) btnLerCartasFinal.addEventListener('click', abrirCartaCompleta);
  if (btnFecharCartaCompleta) btnFecharCartaCompleta.addEventListener('click', fecharCartaCompleta);

  // Easter Egg no avatar do café final: troca para André com café blush / tímido
  let timerEasterEggCafe = null;
  if (triggerEasterEggCafe) {
    triggerEasterEggCafe.addEventListener('click', () => {
      const imgCafe = document.getElementById('img-mascote-cafe');
      if (imgCafe) {
        if (timerEasterEggCafe) clearTimeout(timerEasterEggCafe);
        imgCafe.src = 'assets/img/icone-cafe-blush.gif';
        tocarGotaDeOrvalho();
        try { if ('vibrate' in navigator) navigator.vibrate([35, 40, 35]); } catch (e) {}

        if (typeof adicionarElogioFlutuante === 'function') {
          const rect = imgCafe.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top - 12;
          adicionarElogioFlutuante(cx, cy, '💕 *tímido*');
        }

        timerEasterEggCafe = setTimeout(() => {
          imgCafe.src = 'assets/img/icone-cafe.gif';
        }, 2200);
        descobertasMemoria.easterEggCafe = true;
        agendarSalvarMemoria();
      }

      // Abre também o bilhete com o P.S. carinhoso
      if (textoBilhete && modalBilhete) {
        if (indicadorCarta) indicadorCarta.textContent = 'P.S. secreto do André';
        textoBilhete.textContent = 'Eu testei isso aqui mil vezes sorrindo, só imaginando a sua reação ao abrir.';
        modalBilhete.classList.remove('mini-card-oculto');
        modalBilhete.setAttribute('aria-hidden', 'false');
        if (btnFecharBilhete) btnFecharBilhete.focus();
      }
    });
  }

  // Ajuda / Informações (?)
  if (btnAjuda && modalAjuda && btnFecharAjuda) {
    btnAjuda.addEventListener('click', () => {
      modalAjuda.classList.remove('mini-card-oculto');
      btnFecharAjuda.focus();
    });

    btnFecharAjuda.addEventListener('click', () => {
      modalAjuda.classList.add('mini-card-oculto');
      btnAjuda.focus();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!modalAjuda.classList.contains('mini-card-oculto')) {
          modalAjuda.classList.add('mini-card-oculto');
          btnAjuda.focus();
        }
        if (modalCartaCompleta && !modalCartaCompleta.classList.contains('mini-card-oculto')) {
          fecharCartaCompleta();
        }
      }
    });
  }

  function cancelarTimerEntradaPt() {
    sequenciaSyncLegenda++;
    if (timerEntradaPt) {
      clearTimeout(timerEntradaPt);
      timerEntradaPt = null;
    }
  }

  function pararRelogioInternoFallback() {
    if (relogioInternoId) {
      clearInterval(relogioInternoId);
      relogioInternoId = null;
    }
  }

  function pararPollSyncAudio() {
    if (syncAudioIntervalId) {
      clearInterval(syncAudioIntervalId);
      syncAudioIntervalId = null;
    }
  }

  function iniciarPollSyncAudio() {
    // Garante fonte única de sincronização ativa (HTMLMediaElement.currentTime)
    pararRelogioInternoFallback();
    pararPollSyncAudio();
    if (!playerMusica) return;
    syncAudioIntervalId = setInterval(() => {
      if (!playerMusica || playerMusica.paused || playerMusica.ended || document.hidden) {
        pararPollSyncAudio();
        return;
      }
      const dur = (Number.isFinite(playerMusica.duration) && playerMusica.duration > 0)
        ? playerMusica.duration
        : duracaoMusica;
      duracaoMusica = dur;
      processarAtualizacaoTempo(playerMusica.currentTime, dur);
    }, 60);
  }

  // Fallback com relógio interno baseado em performance.now() (sem drift) caso o arquivo de áudio falhe
  function iniciarRelogioInternoFallback() {
    pararPollSyncAudio();
    pararRelogioInternoFallback();
    audioFalhou = true;
    tempoAtualSimulado = 0;
    const inicioMs = performance.now();

    relogioInternoId = setInterval(() => {
      tempoAtualSimulado = (performance.now() - inicioMs) / 1000;
      processarAtualizacaoTempo(tempoAtualSimulado, duracaoMusica);

      if (tempoAtualSimulado >= duracaoMusica) {
        pararRelogioInternoFallback();
        finalizar();
      }
    }, 100);
  }

  // --- Trilha Vertical Estilo Spotify (adaptada conceitualmente de lyric-scroll [MIT] e lyr-ix [MIT]) ---
  let itensTrilhaSpotify = [];
  let trilhaSpotifyMontada = false;

  function montarTrilhaLegendasSpotify() {
    if (trilhaSpotifyMontada || !trilhaLegendasSpotify || typeof LEGENDAS === 'undefined' || !Array.isArray(LEGENDAS)) return;
    trilhaLegendasSpotify.textContent = '';
    itensTrilhaSpotify = LEGENDAS.map((seg, idx) => {
      const li = document.createElement('li');
      li.className = 'spotify-lyric-item';
      li.dataset.index = String(idx);
      if (seg.id) li.dataset.id = seg.id;

      const pEs = document.createElement('p');
      pEs.className = 'spotify-lyric-es';
      pEs.textContent = seg.es;

      const pPt = document.createElement('p');
      pPt.className = 'spotify-lyric-pt';
      pPt.textContent = seg.pt;

      li.appendChild(pEs);
      li.appendChild(pPt);
      trilhaLegendasSpotify.appendChild(li);
      return li;
    });
    trilhaSpotifyMontada = true;
  }

  function posicionarTrilhaSpotify(indiceAlvo, imediato) {
    if (!trilhaLegendasSpotify || !spotifyLyricsViewport || itensTrilhaSpotify.length === 0) return;
    const idxSeguro = Math.max(0, Math.min(itensTrilhaSpotify.length - 1, indiceAlvo));
    const el = itensTrilhaSpotify[idxSeguro];
    if (!el) return;

    const alturaViewport = spotifyLyricsViewport.clientHeight || 220;
    const ancoraTopo = Math.round(alturaViewport * 0.32); // inspirado em readScrollRatio (lyr-ix [MIT])
    const offset = Math.max(0, el.offsetTop - ancoraTopo);

    if (imediato || prefereReducaoMovimento()) {
      trilhaLegendasSpotify.classList.add('sem-transicao');
      trilhaLegendasSpotify.style.transform = `translateY(${-offset}px)`;
      void trilhaLegendasSpotify.offsetHeight;
      trilhaLegendasSpotify.classList.remove('sem-transicao');
    } else {
      trilhaLegendasSpotify.style.transform = `translateY(${-offset}px)`;
    }
  }

  function atualizarEstadoTrilhaSpotify(indiceAtivo, proximoIdx, imediato) {
    montarTrilhaLegendasSpotify();
    if (!spotifyLyricsViewport) return;

    const tocando = Boolean(playerMusica && !playerMusica.paused && !playerMusica.ended) || Boolean(relogioInternoId);
    spotifyLyricsViewport.dataset.tocando = tocando ? 'true' : 'false';

    if (indiceAtivo === -1) {
      spotifyLyricsViewport.dataset.estado = 'instrumental';
      itensTrilhaSpotify.forEach((li, idx) => {
        li.classList.remove('linha-ativa', 'linha-proxima', 'linha-passada');
        if (idx < proximoIdx) li.classList.add('linha-passada');
      });
      posicionarTrilhaSpotify(Math.min(proximoIdx, Math.max(0, itensTrilhaSpotify.length - 1)), imediato);
      return;
    }

    spotifyLyricsViewport.dataset.estado = 'ativo';
    itensTrilhaSpotify.forEach((li, idx) => {
      li.classList.remove('linha-ativa', 'linha-proxima', 'linha-passada');
      if (idx < indiceAtivo) {
        li.classList.add('linha-passada');
      } else if (idx === indiceAtivo) {
        li.classList.add('linha-ativa');
      } else if (idx === indiceAtivo + 1) {
        li.classList.add('linha-proxima');
      }
    });
    posicionarTrilhaSpotify(indiceAtivo, imediato);
  }

  function limparExibicaoLegendas(proximaLinhaEs, proximoIdx) {
    cancelarTimerEntradaPt();
    if (textoEspanholAnterior) textoEspanholAnterior.textContent = '';
    if (textoTraducaoAnterior) textoTraducaoAnterior.textContent = '';
    if (textoEspanholAtual) {
      textoEspanholAtual.textContent = '';
      textoEspanholAtual.classList.remove('visivel');
    }
    if (textoTraducaoAtual) {
      textoTraducaoAtual.textContent = '';
      textoTraducaoAtual.classList.remove('visivel');
    }
    if (textoEspanholProxima) {
      textoEspanholProxima.textContent = proximaLinhaEs || '';
    }
    atualizarEstadoTrilhaSpotify(-1, typeof proximoIdx === 'number' ? proximoIdx : 0, true);
  }

  function processarAtualizacaoTempo(currentTime, duration, opcoes) {
    if (!duration || isNaN(duration) || duration <= 0) duration = 230.4;
    const progresso = Math.max(0, Math.min(1, currentTime / duration));

    // Atualiza linha fina no topo
    if (linhaProgressoMusica) {
      linhaProgressoMusica.style.width = (progresso * 100).toFixed(2) + '%';
    }

    // Atualiza iluminação do céu e vaga-lumes
    setProgresso(progresso);

    // Atualiza ponte poética nos primeiros 20s antes da primeira estrofe
    mostrarPonteInstrumental(currentTime);

    // Sincroniza legendas usando o tempo real do áudio como referência principal
    sincronizarLegendas(currentTime, opcoes);
  }

  function sincronizarLegendas(currentTime, opcoes) {
    if (typeof LEGENDAS === 'undefined' || !Array.isArray(LEGENDAS) || LEGENDAS.length === 0) return;
    const imediato = Boolean(opcoes && opcoes.imediato);

    // Encontra o segmento ativo respeitando intervalo [t, tEnd)
    let indiceEncontrado = -1;
    let proximoIndice = 0;
    for (let i = 0; i < LEGENDAS.length; i++) {
      const seg = LEGENDAS[i];
      if (currentTime >= seg.t) {
        proximoIndice = i + 1;
        const fim = (typeof seg.tEnd === 'number' && seg.tEnd > seg.t)
          ? seg.tEnd
          : (i + 1 < LEGENDAS.length ? LEGENDAS[i + 1].t : duracaoMusica);
        if (currentTime < fim) {
          indiceEncontrado = i;
        } else {
          indiceEncontrado = -1;
        }
      } else {
        proximoIndice = i;
        break;
      }
    }

    // Antes da 1ª legenda, em interlúdios instrumentais ou no silêncio final: limpa tela sem congelar
    if (indiceEncontrado === -1) {
      if (indiceLegendaAtiva !== -1 || !emInterludioLegenda) {
        indiceLegendaAtiva = -1;
        emInterludioLegenda = true;
        const proxEs = (proximoIndice < LEGENDAS.length) ? LEGENDAS[proximoIndice].es : '';
        limparExibicaoLegendas(proxEs, proximoIndice);
      } else if (spotifyLyricsViewport) {
        const tocando = Boolean(playerMusica && !playerMusica.paused && !playerMusica.ended) || Boolean(relogioInternoId);
        spotifyLyricsViewport.dataset.tocando = tocando ? 'true' : 'false';
      }
      return;
    }

    if (indiceEncontrado !== indiceLegendaAtiva || emInterludioLegenda) {
      emInterludioLegenda = false;
      indiceLegendaAtiva = indiceEncontrado;
      const linhaAnterior = indiceLegendaAtiva > 0 ? LEGENDAS[indiceLegendaAtiva - 1] : null;
      const linhaNova = LEGENDAS[indiceLegendaAtiva];
      const linhaProxima = (indiceLegendaAtiva + 1 < LEGENDAS.length) ? LEGENDAS[indiceLegendaAtiva + 1] : null;

      // Atualiza a trilha visual estilo Spotify (rolagem GPU sem reflow, ES + PT sempre pareados)
      atualizarEstadoTrilhaSpotify(indiceLegendaAtiva, indiceLegendaAtiva + 1, imediato);

      // 1. Linha anterior cronológica (precisa mesmo após seek para frente ou para trás)
      if (textoEspanholAnterior) {
        textoEspanholAnterior.textContent = linhaAnterior ? linhaAnterior.es : '';
      }
      if (textoTraducaoAnterior) {
        textoTraducaoAnterior.textContent = linhaAnterior ? linhaAnterior.pt : '';
      }

      // 2. Linha atual: fade-in gracioso com destaque cinematográfico
      if (textoEspanholAtual) {
        textoEspanholAtual.classList.remove('visivel');
        textoEspanholAtual.textContent = linhaNova.es;
        void textoEspanholAtual.offsetWidth; // força reflow para disparar transição
        textoEspanholAtual.classList.add('visivel');
      }

      // A cada linha nova na reprodução natural nasce uma flor sozinha e uma onda suave no lago
      if (!imediato && larguraCanvas > 0) {
        const margem = 24;
        const xAleatorio = Math.random() * (larguraCanvas - margem * 2) + margem;
        plantarFlor(xAleatorio);
        criarOndulacaoAgua(xAleatorio);
      }

      // Clímax de refrão: todas as flores brilham e soltam brisa de pétalas
      if (!imediato && linhaNova.refrao && typeof dispararBrisaDeRefrao === 'function') {
        dispararBrisaDeRefrao();
      }

      // 3. Tradução: imediata após seek/reduced-motion ou 350ms depois com proteção contra callbacks obsoletos
      cancelarTimerEntradaPt();
      const tokenAtual = sequenciaSyncLegenda;
      if (textoTraducaoAtual) {
        if (imediato || prefereReducaoMovimento()) {
          textoTraducaoAtual.textContent = linhaNova.pt;
          textoTraducaoAtual.classList.add('visivel');
        } else {
          textoTraducaoAtual.classList.remove('visivel');
          timerEntradaPt = setTimeout(() => {
            timerEntradaPt = null;
            if (tokenAtual !== sequenciaSyncLegenda) return;
            if (playerMusica && playerMusica.paused && !audioFalhou) return;
            textoTraducaoAtual.textContent = linhaNova.pt;
            textoTraducaoAtual.classList.add('visivel');
          }, 350);
        }
      }

      // 4. Prévia sutil da próxima linha (estilo Spotify para ritmo contínuo)
      if (textoEspanholProxima) {
        textoEspanholProxima.textContent = linhaProxima ? linhaProxima.es : '';
      }
    } else if (textoTraducaoAtual && !textoTraducaoAtual.classList.contains('visivel') &&
               (imediato || (!timerEntradaPt && (audioFalhou || (playerMusica && !playerMusica.paused))))) {
      // Um pause, waiting ou ocultação pode cancelar a tradução sem mudar o segmento.
      cancelarTimerEntradaPt();
      textoTraducaoAtual.textContent = LEGENDAS[indiceEncontrado].pt;
      textoTraducaoAtual.classList.add('visivel');
    }
  }

  // --- Web Audio API: Analisador reativo (em HTTP/HTTPS) + Gotas de Orvalho ---
  let audioCtx = null;
  let analyserNode = null;
  let dataArrayAudio = null;
  let webAudioConectado = false;

  function inicializarAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function conectarAnalisadorReativo() {
    // Segurança: só conecta MediaElementSource sobre http/https para nunca silenciar em file://
    if (webAudioConectado || !playerMusica || !window.location.protocol.startsWith('http')) return;
    try {
      const ctxA = inicializarAudioContext();
      if (!ctxA) return;
      const source = ctxA.createMediaElementSource(playerMusica);
      analyserNode = ctxA.createAnalyser();
      analyserNode.fftSize = 128;
      analyserNode.smoothingTimeConstant = 0.88;
      source.connect(analyserNode);
      analyserNode.connect(ctxA.destination);
      dataArrayAudio = new Uint8Array(analyserNode.frequencyBinCount);
      webAudioConectado = true;
    } catch (e) {
      webAudioConectado = false;
    }
  }

  let energiaSuave = 0.12;
  let energiaAgudaSuave = 0.1;
  let ultimoPulsoOnda = 0;

  function atualizarEnergiaMusical(timestamp) {
    let alvo = 0.12 + 0.08 * Math.sin(timestamp * 0.0016);
    let alvoAgudo = 0.1 + 0.06 * Math.cos(timestamp * 0.0021);

    if (webAudioConectado && analyserNode && dataArrayAudio && playerMusica && !playerMusica.paused) {
      analyserNode.getByteFrequencyData(dataArrayAudio);
      let somaGraves = 0;
      let somaAgudos = 0;
      for (let i = 0; i < 8; i++) somaGraves += dataArrayAudio[i];
      for (let i = 8; i < 24 && i < dataArrayAudio.length; i++) somaAgudos += dataArrayAudio[i];
      alvo = Math.min(1, (somaGraves / 8) / 210);
      alvoAgudo = Math.min(1, (somaAgudos / 16) / 160);
    }

    // Envelope de veludo: sobe suave e desce devagar para jamais tremer/piscar
    const fator = alvo > energiaSuave ? 0.075 : 0.025;
    energiaSuave += (alvo - energiaSuave) * fator;
    energiaAgudaSuave += (alvoAgudo - energiaAgudaSuave) * 0.05;

    // Dispara uma ondulação suave no lago quando houver um pico vocal com cooldown de 2.4s
    if (energiaSuave > 0.48 && timestamp - ultimoPulsoOnda > 2400 && larguraCanvas > 0) {
      ultimoPulsoOnda = timestamp;
      criarOndulacaoAgua(larguraCanvas * (0.25 + Math.random() * 0.5));
    }
    return energiaSuave;
  }

  function tocarGotaDeOrvalho() {
    if (!sfxLigado) return;
    // Toca notinha suave somente quando a música acabou ou não está tocando
    if (playerMusica && !playerMusica.paused && !musicaTerminada && !audioFalhou) return;
    const agoraMs = Date.now();
    if (agoraMs - ultimoSfxTimestamp < 75) return; // evita reprodução simultânea excessiva
    ultimoSfxTimestamp = agoraMs;
    const notas = [523.25, 587.33, 659.25, 783.99, 880.0];
    const freq = notas[Math.floor(Math.random() * notas.length)];
    tocarNotaPianoSuave(freq, 0, 0.8, 0.028);
  }

  let timerVolumeFade = null;
  function fadeVolumeEntrada() {
    if (!playerMusica) return;
    if (timerVolumeFade) clearInterval(timerVolumeFade);
    playerMusica.volume = 0;
    let vol = 0;
    timerVolumeFade = setInterval(() => {
      vol = Math.min(1, vol + 0.05);
      if (playerMusica) playerMusica.volume = vol;
      if (vol >= 1) {
        clearInterval(timerVolumeFade);
        timerVolumeFade = null;
      }
    }, 100);
  }

  function iniciarMusica() {
    if (!playerMusica) return;
    musicaTerminada = false;
    conectarAnalisadorReativo();

    playerMusica.currentTime = 0;
    fadeVolumeEntrada();
    const promessaPlay = playerMusica.play();

    if (promessaPlay !== undefined) {
      promessaPlay
        .then(() => {
          avisoAudioBloqueado.classList.add('mini-card-oculto');
        })
        .catch(() => {
          // Autoplay bloqueado pelo navegador
          avisoAudioBloqueado.classList.remove('mini-card-oculto');
        });
    }
  }

  // Compõe uma Fotografia Polaroid delicada com data, total de flores, dedicatória configurável e selo pixel art
  function gerarPostalCanvas() {
    const wSrc = canvasJardim.width;
    const hSrc = canvasJardim.height;
    const escala = Math.max(1, wSrc / 380);
    const pad = Math.round(24 * escala);
    const rodape = Math.round(118 * escala);
    const postal = document.createElement('canvas');
    postal.width = wSrc + pad * 2;
    postal.height = hSrc + pad + rodape;
    const pctx = postal.getContext('2d');

    // Papel Polaroid delicado em marfim suave com borda sutil
    pctx.fillStyle = '#faf4ea';
    pctx.fillRect(0, 0, postal.width, postal.height);
    pctx.strokeStyle = 'rgba(138, 108, 148, 0.28)';
    pctx.lineWidth = Math.max(2, Math.round(1.5 * escala));
    pctx.strokeRect(4, 4, postal.width - 8, postal.height - 8);

    // Sombra suave da foto do jardim dentro da moldura Polaroid
    pctx.fillStyle = 'rgba(13, 15, 31, 0.14)';
    pctx.fillRect(pad + 2, pad + 3, wSrc, hSrc);

    // Desenha o jardim cultivado dentro da janela da Polaroid
    pctx.drawImage(canvasJardim, pad, pad);
    pctx.strokeStyle = 'rgba(27, 20, 48, 0.25)';
    pctx.lineWidth = Math.max(1, Math.round(1 * escala));
    pctx.strokeRect(pad, pad, wSrc, hSrc);

    // Textos manuscritos configuráveis na margem inferior da Polaroid
    const cfgPol = (typeof POLAROID_CONFIG !== 'undefined' && POLAROID_CONFIG) ? POLAROID_CONFIG : {};
    const tituloPol = cfgPol.titulo || 'Jardim da MiVivi';
    const dedicatoriaPol = cfgPol.dedicatoria || 'Cultivado sob o luar 🌸';
    const centroX = postal.width / 2;
    const baseTextoY = pad + hSrc + Math.round(36 * escala);
    const dataHoje = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
    const fraseSemente = pensamentoLaura
      ? `“${pensamentoLaura}”`
      : ((sementeEscolhida && sementeEscolhida.fraseFinal) ? sementeEscolhida.fraseFinal : dedicatoriaPol);

    pctx.textAlign = 'center';
    pctx.fillStyle = '#1b1430';
    pctx.font = `italic 700 ${Math.round(17 * escala)}px "Cormorant Garamond", Georgia, serif`;
    pctx.fillText(`${tituloPol}  •  ${contadorFlores} flores`, centroX, baseTextoY);

    pctx.fillStyle = '#4a3560';
    pctx.font = `italic 600 ${Math.round(12.5 * escala)}px "Cormorant Garamond", Georgia, serif`;
    pctx.fillText(fraseSemente, centroX, baseTextoY + Math.round(24 * escala));

    pctx.fillStyle = '#6c5882';
    pctx.font = `italic ${Math.round(10.5 * escala)}px "Cormorant Garamond", Georgia, serif`;
    pctx.fillText(`${dedicatoriaPol}  •  ${dataHoje}`, centroX, baseTextoY + Math.round(46 * escala));

    // Selo pixel art discreto no canto inferior direito da Polaroid (quando carregado)
    if (imgSeloAutor && imgSeloAutor.complete && imgSeloAutor.naturalWidth > 0) {
      const seloSize = Math.round(32 * escala);
      pctx.save();
      pctx.imageSmoothingEnabled = false;
      pctx.drawImage(imgSeloAutor, postal.width - pad - seloSize, postal.height - Math.round(16 * escala) - seloSize, seloSize, seloSize);
      pctx.restore();
    }

    return postal;
  }

  function baixarPngFallback(canvasAlvo) {
    const dataUrl = (canvasAlvo || canvasJardim).toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'jardim-da-mivivi.png';
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function salvarFotoDoJardim() {
    if (!canvasJardim) return;
    const postal = gerarPostalCanvas();
    try {
      if (navigator.share && postal.toBlob) {
        postal.toBlob((blob) => {
          if (!blob) {
            baixarPngFallback(postal);
            return;
          }
          const arquivo = new File([blob], 'jardim-da-mivivi.png', { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [arquivo] })) {
            navigator.share({
              files: [arquivo],
              title: 'Jardim da MiVivi',
              text: 'O jardim que o André fez para a MiVivi 🌸'
            }).catch(() => {
              baixarPngFallback(postal);
            });
          } else {
            baixarPngFallback(postal);
          }
        }, 'image/png');
      } else {
        baixarPngFallback(postal);
      }
    } catch (err) {
      baixarPngFallback(postal);
    }
  }

  if (btnSalvarJardim) btnSalvarJardim.addEventListener('click', salvarFotoDoJardim);
  if (btnSalvarJardimFinal) btnSalvarJardimFinal.addEventListener('click', salvarFotoDoJardim);

  // Ouvintes de eventos do áudio (tempo real do HTMLMediaElement como referência principal)
  if (playerMusica) {
    playerMusica.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(playerMusica.duration) && playerMusica.duration > 0) {
        duracaoMusica = playerMusica.duration;
      }
    });

    playerMusica.addEventListener('timeupdate', () => {
      const dur = (Number.isFinite(playerMusica.duration) && playerMusica.duration > 0)
        ? playerMusica.duration
        : duracaoMusica;
      duracaoMusica = dur;
      processarAtualizacaoTempo(playerMusica.currentTime, dur);
    });

    playerMusica.addEventListener('seeking', () => {
      cancelarTimerEntradaPt();
    });

    playerMusica.addEventListener('seeked', () => {
      cancelarTimerEntradaPt();
      const dur = (Number.isFinite(playerMusica.duration) && playerMusica.duration > 0)
        ? playerMusica.duration
        : duracaoMusica;
      duracaoMusica = dur;
      processarAtualizacaoTempo(playerMusica.currentTime, dur, { imediato: true });
    });

    playerMusica.addEventListener('playing', () => {
      pararRelogioInternoFallback();
      audioFalhou = false;
      const dur = (Number.isFinite(playerMusica.duration) && playerMusica.duration > 0)
        ? playerMusica.duration
        : duracaoMusica;
      duracaoMusica = dur;
      processarAtualizacaoTempo(playerMusica.currentTime, dur);
      iniciarPollSyncAudio();
    });

    playerMusica.addEventListener('pause', () => {
      pararPollSyncAudio();
      cancelarTimerEntradaPt();
    });

    playerMusica.addEventListener('waiting', () => {
      pararPollSyncAudio();
      cancelarTimerEntradaPt();
    });

    playerMusica.addEventListener('ended', () => {
      pararPollSyncAudio();
      cancelarTimerEntradaPt();
      finalizar();
    });

    playerMusica.addEventListener('error', () => {
      pararPollSyncAudio();
      cancelarTimerEntradaPt();
      avisoAudioErro.classList.remove('mini-card-oculto');
      iniciarRelogioInternoFallback();
    });
  }

  // Ressincronização imediata ao retornar do background / tela bloqueada (visibilitychange) + suspensão do loop Canvas
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pararPollSyncAudio();
      cancelarTimerEntradaPt();
      if (rafJardimId) {
        cancelAnimationFrame(rafJardimId);
        rafJardimId = null;
      }
      return;
    }
    retomarLoopJardimSeNecessario();
    if (!telaJardim || !telaJardim.classList.contains('tela-ativa') || musicaTerminada) return;
    if (playerMusica && !audioFalhou) {
      const dur = (Number.isFinite(playerMusica.duration) && playerMusica.duration > 0)
        ? playerMusica.duration
        : duracaoMusica;
      duracaoMusica = dur;
      processarAtualizacaoTempo(playerMusica.currentTime, dur, { imediato: true });
      if (!playerMusica.paused && !playerMusica.ended) {
        iniciarPollSyncAudio();
      }
    }
  });

  // Botões de Desbloqueio e Retentativa de Áudio
  btnDesbloquearAudio.addEventListener('click', () => {
    avisoAudioBloqueado.classList.add('mini-card-oculto');
    if (playerMusica) {
      playerMusica.play().catch(() => {});
    }
  });

  btnRetentarAudio.addEventListener('click', () => {
    avisoAudioErro.classList.add('mini-card-oculto');
    if (playerMusica) {
      playerMusica.load();
      playerMusica.play().catch(() => {
        iniciarRelogioInternoFallback();
      });
    }
  });

  // Botão Silenciar Música (se presente)
  if (btnToggleMusica) {
    btnToggleMusica.addEventListener('click', () => {
      if (!playerMusica) return;
      playerMusica.muted = !playerMusica.muted;
      if (playerMusica.muted) {
        btnToggleMusica.textContent = 'música: desligada';
      } else {
        btnToggleMusica.textContent = 'música: ligada';
      }
    });
  }

  // Botão Tradução (se presente)
  if (btnToggleTraducao) {
    btnToggleTraducao.addEventListener('click', () => {
      if (!containerLetrasSpotify) return;
      const estaOculta = containerLetrasSpotify.classList.toggle('traducao-oculta');
      if (estaOculta) {
        btnToggleTraducao.textContent = 'tradução: desligada';
      } else {
        btnToggleTraducao.textContent = 'tradução: ligada';
      }
    });
  }

  // --- MODO ?sync PARA O ANDRÉ SINCRONIZAR TEMPOS ---
  const paramsUrl = new URLSearchParams(window.location.search);
  const temParamSync = paramsUrl.has('sync');
  const listaLinhasSync = typeof LEGENDAS !== 'undefined' ? LEGENDAS : [];
  const numeroTemposDivergente = listaLinhasSync.some(l => !l || typeof l.t !== 'number' || isNaN(l.t));
  const modoSyncAtivo = temParamSync || numeroTemposDivergente;

  let indiceSyncAtual = 0;
  const temposGravados = [];

  if (modoSyncAtivo && painelSync) {
    painelSync.classList.remove('mini-card-oculto');
    atualizarPromptSync();

    btnMarcarSync.addEventListener('click', marcarPontoSync);

    btnCopiarSync.addEventListener('click', () => {
      if (textareaSyncResultado) {
        textareaSyncResultado.select();
        navigator.clipboard.writeText(textareaSyncResultado.value).then(() => {
          btnCopiarSync.textContent = 'Copiado!';
          setTimeout(() => { btnCopiarSync.textContent = 'Copiar tempos'; }, 2000);
        });
      }
    });
  }

  function atualizarPromptSync() {
    if (!textoSyncPrompt) return;
    if (indiceSyncAtual < listaLinhasSync.length) {
      const linha = listaLinhasSync[indiceSyncAtual];
      textoSyncPrompt.textContent = `Toque quando começar a linha ${indiceSyncAtual + 1}/${listaLinhasSync.length}: "${linha.es}"`;
    } else {
      textoSyncPrompt.textContent = "Sincronização concluída!";
      btnMarcarSync.classList.add('mini-card-oculto');
      caixaResultadoSync.classList.remove('mini-card-oculto');
      gerarResultadoSync();
    }
  }

  function marcarPontoSync() {
    if (indiceSyncAtual >= listaLinhasSync.length) return;

    const tempoAtual = playerMusica ? playerMusica.currentTime : tempoAtualSimulado;
    const tempoArredondado = Math.round(tempoAtual * 10) / 10;
    
    temposGravados.push({
      t: tempoArredondado,
      es: listaLinhasSync[indiceSyncAtual].es,
      pt: listaLinhasSync[indiceSyncAtual].pt
    });

    indiceSyncAtual++;
    atualizarPromptSync();
  }

  function gerarResultadoSync() {
    if (!textareaSyncResultado) return;
    let saida = "const LEGENDAS = [\n";
    temposGravados.forEach((item, idx) => {
      saida += `  { t: ${item.t.toFixed(1)}, es: ${JSON.stringify(item.es)}, pt: ${JSON.stringify(item.pt)} }`;
      if (idx < temposGravados.length - 1) saida += ",";
      saida += "\n";
    });
    saida += "];";
    textareaSyncResultado.value = saida;
  }

  function finalizarContato() {
    contatoConcluido = true;
    segurandoContato = false;
    pararVibracao();
    if (luzPulso) luzPulso.classList.remove('ativo');
    if (circuloProgresso) circuloProgresso.style.strokeDashoffset = 0;

    // Chama início da música
    if (typeof window.iniciarMusica === 'function') {
      window.iniciarMusica();
    } else {
      iniciarMusica();
    }

    // Transiciona para o jardim, explode partículas douradas e planta a primeira flor
    transicionarTela(telaContato, telaJardim);
    setTimeout(() => {
      inicializarCanvasJardim();
      dispararExplosaoLuz();
      // Primeira flor bem no centro
      const largura = canvasJardim.clientWidth || 360;
      plantarFlor(largura * 0.5, true);
    }, 600);
  }

  if (areaToqueContato) {
    areaToqueContato.addEventListener('pointerdown', iniciarToqueContato);
    window.addEventListener('pointerup', finalizarToqueContato);
    window.addEventListener('pointercancel', finalizarToqueContato);
    
    // Suporte para teclado (Enter / Espaço)
    areaToqueContato.addEventListener('keydown', (e) => {
      if ((e.key === ' ' || e.key === 'Enter') && !segurandoContato) {
        iniciarToqueContato();
      }
    });
    areaToqueContato.addEventListener('keyup', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        finalizarToqueContato();
      }
    });
  }

  // 3. JARDIM EM CANVAS (Com Lua Real, Constelações, Clima, Espelho d'Água e Paralaxe)
  let ctx = null;
  let larguraCanvas = 0;
  let alturaCanvas = 0;
  let dpr = 1;
  const flores = [];
  let contadorFlores = 0;
  let progressoCeu = 0; // 0 (noite) a 1 (amanhecer)
  let estrelasFixas = [];
  let estrelasUsuario = [];
  let vagaLumes = [];
  let vagaLumeMensageiro = null;
  let petalasAoVento = [];
  let gotasChuva = [];
  let particulasExplosao = [];
  let brumaCafe = [];
  let textosFlutuantes = [];
  let loopJardimAtivo = false;
  let bilhetesRestantes = typeof BILHETES !== 'undefined'
    ? BILHETES.filter(b => !cartasColetadas.includes(b))
    : [];
  let parallaxAlvoX = 0;
  let parallaxAlvoY = 0;
  let parallaxX = 0;
  let parallaxY = 0;

  const prefereReducaoMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Paralaxe 3D via giroscópio (sem pedir permissão bloqueante) e fallback por mouse
  window.addEventListener('deviceorientation', (e) => {
    if (prefereReducaoMovimento()) return;
    if (typeof e.gamma === 'number' && typeof e.beta === 'number') {
      parallaxAlvoX = Math.max(-14, Math.min(14, e.gamma * 0.4));
      parallaxAlvoY = Math.max(-10, Math.min(10, (e.beta - 45) * 0.25));
    }
  }, { passive: true });

  function dispararExplosaoLuz() {
    particulasExplosao = [];
    const cx = (larguraCanvas || 360) * 0.5;
    const cy = (alturaCanvas || 640) * 0.45;
    const cores = ['#ffe7a3', '#f4a9c4', '#c9b8ff'];
    for (let i = 0; i < 30; i++) {
      const ang = (Math.PI * 2 * i) / 30 + Math.random() * 0.3;
      const vel = 55 + Math.random() * 140;
      particulasExplosao.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * vel,
        vy: Math.sin(ang) * vel - 30,
        r: 1.8 + Math.random() * 2.5,
        cor: cores[i % cores.length],
        alpha: 1,
        vida: 1.4 + Math.random() * 0.6
      });
    }
  }

  function adicionarElogioFlutuante(x, y, texto) {
    const lista = (typeof ELOGIOS_FLUTUANTES !== 'undefined' && ELOGIOS_FLUTUANTES.length > 0)
      ? ELOGIOS_FLUTUANTES
      : ["seu sorriso", "tão linda", "cheia de luz"];
    const frase = texto || lista[Math.floor(Math.random() * lista.length)];
    textosFlutuantes.push({
      x: x,
      y: y,
      texto: frase,
      alpha: 1,
      vy: -24
    });
  }

  let resizeObserverJardim = null;
  let resizeRafId = null;
  let rafJardimId = null;
  let ultimoResizeW = 0;
  let ultimoResizeH = 0;
  let ultimoResizeDpr = 0;
  let nuvensDiscretas = [];
  let vegetacaoMargem = [];
  let polenLunar = [];
  let cacheGradientesJardim = null;
  let nivelQualidadeGrafica = 1;
  let emaFrameMs = 16.6;

  function atualizarCacheGradientesJardim() {
    if (!ctx || larguraCanvas <= 0 || alturaCanvas <= 0) return;
    const hillY0 = alturaCanvas - 104;
    const gradColina = ctx.createLinearGradient(0, hillY0 - 25, 0, alturaCanvas);
    gradColina.addColorStop(0, 'rgba(23, 16, 42, 0.72)');
    gradColina.addColorStop(1, 'rgba(10, 8, 20, 0.94)');

    const gradChao = ctx.createLinearGradient(0, alturaCanvas - 85, 0, alturaCanvas);
    gradChao.addColorStop(0, '#1b1430');
    gradChao.addColorStop(0.45, '#121024');
    gradChao.addColorStop(1, '#080a16');

    const gradNeblinaFundo = ctx.createLinearGradient(0, alturaCanvas - 150, 0, alturaCanvas - 72);
    gradNeblinaFundo.addColorStop(0, 'transparent');
    gradNeblinaFundo.addColorStop(0.55, 'rgba(201, 184, 255, 0.055)');
    gradNeblinaFundo.addColorStop(1, 'transparent');

    const gradNeblinaAgua = ctx.createLinearGradient(0, alturaCanvas - 96, 0, alturaCanvas - 42);
    gradNeblinaAgua.addColorStop(0, 'transparent');
    gradNeblinaAgua.addColorStop(0.55, 'rgba(201, 184, 255, 0.05)');
    gradNeblinaAgua.addColorStop(1, 'transparent');

    cacheGradientesJardim = { gradColina, gradChao, gradNeblinaFundo, gradNeblinaAgua };
  }

  function retomarLoopJardimSeNecessario() {
    if (loopJardimAtivo && !rafJardimId && !document.hidden) {
      ultimoTimestampJardim = performance.now();
      rafJardimId = requestAnimationFrame(renderizarJardim);
    }
  }

  function inicializarCanvasJardim() {
    if (!canvasJardim) return;
    ctx = canvasJardim.getContext('2d');
    redimensionarCanvas();

    if (!resizeObserverJardim) {
      const agendarResize = () => {
        if (resizeRafId) cancelAnimationFrame(resizeRafId);
        resizeRafId = requestAnimationFrame(() => {
          resizeRafId = null;
          redimensionarCanvas();
        });
      };

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserverJardim = new ResizeObserver(agendarResize);
        resizeObserverJardim.observe(canvasJardim);
      } else {
        resizeObserverJardim = { fallback: true };
        window.addEventListener('resize', agendarResize);
      }
    }

    // Gera estrelas orgânicas do céu com variação de cor e cintilação individual
    const coresEstrela = ['#ffffff', '#fff4d8', '#dfd7ff', '#ffffff'];
    estrelasFixas = [];
    for (let i = 0; i < 54; i++) {
      estrelasFixas.push({
        x: Math.random(),
        y: Math.random() * 0.62,
        r: Math.random() * 1.45 + 0.55,
        alpha: Math.random() * 0.55 + 0.35,
        cor: coresEstrela[i % coresEstrela.length],
        twinkleSpeed: 0.0012 + Math.random() * 0.0022,
        twinklePhase: Math.random() * Math.PI * 2
      });
    }

    // Bancos de nuvens noturnas discretas sob o luar (pré-alocados)
    nuvensDiscretas = [
      { x: 0.16, y: 0.16, rx: 115, ry: 22, vx: 0.000018, alpha: 0.036 },
      { x: 0.58, y: 0.12, rx: 145, ry: 26, vx: 0.000014, alpha: 0.032 },
      { x: 0.84, y: 0.24, rx: 120, ry: 20, vx: 0.000021, alpha: 0.038 },
      { x: 0.34, y: 0.29, rx: 95, ry: 18, vx: 0.000016, alpha: 0.028 }
    ];

    // Vegetação orgânica da margem com fases individuais de vento procedural
    vegetacaoMargem = [];
    for (let i = 0; i < 28; i++) {
      vegetacaoMargem.push({
        xNorm: (i + 0.3 + Math.random() * 0.4) / 28,
        altura: 11 + Math.random() * 14,
        curva: (Math.random() - 0.5) * 9,
        fase: Math.random() * Math.PI * 2,
        largura: 1.1 + Math.random() * 0.9
      });
    }

    // Pólen luminoso discreto subindo suavemente do jardim
    polenLunar = [];
    for (let i = 0; i < 14; i++) {
      polenLunar.push({
        x: Math.random(),
        y: 0.55 + Math.random() * 0.35,
        vy: -0.00014 - Math.random() * 0.00016,
        fase: Math.random() * Math.PI * 2,
        r: 1.0 + Math.random() * 1.1,
        cor: i % 2 === 0 ? '#ffe7a3' : '#d6c8ff'
      });
    }

    // Gera vaga-lumes
    vagaLumes = [];
    for (let i = 0; i < 18; i++) {
      vagaLumes.push({
        x: Math.random(),
        y: Math.random() * 0.7 + 0.15,
        vx: (Math.random() - 0.5) * 0.0004,
        vy: (Math.random() - 0.5) * 0.0003,
        r: Math.random() * 2 + 1.5,
        fase: Math.random() * Math.PI * 2
      });
    }

    // Vaga-lume mensageiro especial (interativo)
    vagaLumeMensageiro = {
      x: 0.72,
      y: 0.42,
      vx: -0.00028,
      vy: 0.00018,
      fase: 0
    };

    // Pétalas delicadas flutuando ao vento (mais abundantes se semente for Abraço)
    const qtdPetalas = (sementeEscolhida && sementeEscolhida.estilo === 'abraco') ? 15 : 8;
    petalasAoVento = [];
    for (let i = 0; i < qtdPetalas; i++) {
      petalasAoVento.push({
        x: Math.random(),
        y: Math.random() * 0.7,
        vx: 0.00025 + Math.random() * 0.00035,
        vy: 0.00012 + Math.random() * 0.0002,
        size: 3.5 + Math.random() * 3,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: 0.015 + Math.random() * 0.025,
        color: Math.random() > 0.5 ? '#f4a9c4' : '#c9b8ff',
        alpha: 0.4 + Math.random() * 0.35
      });
    }

    // Bruma quente do chão para semente Café
    brumaCafe = [];
    for (let i = 0; i < 14; i++) {
      brumaCafe.push({
        x: Math.random(),
        y: 0.75 + Math.random() * 0.18,
        vy: -0.00025 - Math.random() * 0.0002,
        r: 2 + Math.random() * 3,
        alpha: 0.15 + Math.random() * 0.2
      });
    }

    // Gotas de chuva poéticas (ativas caso Open-Meteo detecte chuva real)
    gotasChuva = [];
    for (let i = 0; i < 32; i++) {
      gotasChuva.push({
        x: Math.random(),
        y: Math.random(),
        vy: 0.008 + Math.random() * 0.005,
        len: 10 + Math.random() * 8
      });
    }

    if (!loopJardimAtivo) {
      loopJardimAtivo = true;
      restaurarEstadoMemoriaNoCanvas();
      if (!document.hidden) {
        rafJardimId = requestAnimationFrame(renderizarJardim);
      }
    }
  }

  function redimensionarCanvas() {
    if (!canvasJardim || !ctx) return;
    const dprAtual = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvasJardim.getBoundingClientRect();
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (w <= 0 || h <= 0) return;

    const bufW = Math.round(w * dprAtual);
    const bufH = Math.round(h * dprAtual);
    if (w === ultimoResizeW && h === ultimoResizeH && dprAtual === ultimoResizeDpr &&
        canvasJardim.width === bufW && canvasJardim.height === bufH) {
      return;
    }

    const alturaMudou = h !== ultimoResizeH;
    ultimoResizeW = w;
    ultimoResizeH = h;
    ultimoResizeDpr = dprAtual;
    dpr = dprAtual;
    larguraCanvas = w;
    alturaCanvas = h;

    canvasJardim.width = bufW;
    canvasJardim.height = bufH;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    atualizarCacheGradientesJardim();

    // Recalcula o chão das flores já plantadas quando a altura muda e reposiciona trilha Spotify
    if (alturaMudou && flores.length > 0) {
      for (let i = 0; i < flores.length; i++) {
        flores[i].groundY = obterChaoY(flores[i].x);
      }
    }
    if (indiceLegendaAtiva >= 0) {
      posicionarTrilhaSpotify(indiceLegendaAtiva, true);
    }
  }

  // Chão em curva suave ascendente (formando uma colina romântica ao luar)
  function obterChaoY(x) {
    const relX = (larguraCanvas > 0) ? (x / larguraCanvas) : 0.5;
    return alturaCanvas - 68 - Math.sin(relX * Math.PI) * 14;
  }

  let brilhoRefrao = 0;
  let constelacaoCoracaoAtiva = false;
  let progressoCoracao = 0;

  function dispararBrisaDeRefrao() {
    brilhoRefrao = 1;
    for (let i = 0; i < flores.length; i++) {
      flores[i].swayImpulse = (i % 2 === 0 ? 1 : -1) * 0.08;
    }
    // Pétalas extras dançando no refrão
    if (larguraCanvas > 0 && petalasAoVento.length > 0) {
      for (let i = 0; i < 4; i++) {
        particulasExplosao.push({
          x: Math.random() * larguraCanvas,
          y: alturaCanvas * (0.2 + Math.random() * 0.4),
          vx: 18 + Math.random() * 25,
          vy: -12 + Math.random() * 20,
          r: 2.2,
          cor: i % 2 === 0 ? '#f4a9c4' : '#ffe7a3',
          alpha: 0.85,
          vida: 1.8
        });
      }
    }
  }

  function plantarFlor(x, forcadaPrimeira = false) {
    contadorFlores++;
    const isCarta = (!forcadaPrimeira && contadorFlores % 4 === 0);

    // Formato da pétala
    let formato = sementeEscolhida.formato || 'redondo';
    if (formato === 'misto') {
      formato = Math.random() > 0.5 ? 'redondo' : 'fino';
    }

    // Variedade botânica: normal, dupla ou glicínia lilás (como a arte do André!)
    const sortTipo = Math.random();
    let tipoBotanico = 'normal';
    if (!forcadaPrimeira) {
      if (sortTipo > 0.78) tipoBotanico = 'glicinia';
      else if (sortTipo > 0.52) tipoBotanico = 'dupla';
    }

    // Paleta
    const cores = sementeEscolhida.paleta || ["#f4a9c4", "#ffcfa6", "#c9b8ff"];
    const corPetala = cores[Math.floor(Math.random() * cores.length)];
    const corCentro = sementeEscolhida.centro || "#ffe7a3";

    const alturaAlvo = 88 + Math.random() * 88;
    const numPetalas = 5 + Math.floor(Math.random() * 5);
    const raioCabeca = 13 + Math.random() * 7;

    const novaFlor = {
      x: x,
      groundY: obterChaoY(x),
      targetHeight: alturaAlvo,
      currentHeight: 0,
      bloomProgress: 0,
      petalCount: numPetalas,
      petalColor: corPetala,
      centerColor: corCentro,
      petalShape: formato,
      tipoBotanico: tipoBotanico,
      temBotao: (!forcadaPrimeira && Math.random() > 0.55),
      headRadius: raioCabeca,
      isCarta: isCarta,
      cartaLida: false,
      bilheteTexto: null,
      bilheteNum: 0,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.8 + Math.random() * 0.6,
      swayImpulse: 0,
      opacity: 1,
      morrendo: false,
      headX: x,
      headY: obterChaoY(x)
    };

    flores.push(novaFlor);
    agendarSalvarMemoria();

    // Faíscas extras ao plantar na semente Risada
    if (sementeEscolhida && sementeEscolhida.estilo === 'risada' && !forcadaPrimeira) {
      for (let k = 0; k < 5; k++) {
        particulasExplosao.push({
          x: x,
          y: obterChaoY(x) - 20,
          vx: (Math.random() - 0.5) * 60,
          vy: -40 - Math.random() * 50,
          r: 1.8,
          cor: '#ffe7a3',
          alpha: 0.9,
          vida: 0.9
        });
      }
    }

    // Limite máximo de 70 flores: a mais antiga começa a desvanecer
    if (flores.length > 70) {
      const maisAntiga = flores.find(f => !f.morrendo);
      if (maisAntiga) {
        maisAntiga.morrendo = true;
      }
    }
  }

  // Flor dourada especial com a própria mensagem da Laura
  function plantarFlorDaLaura(texto) {
    contadorFlores++;
    const xCentro = (larguraCanvas || 360) * 0.5;
    flores.push({
      x: xCentro,
      groundY: obterChaoY(xCentro),
      targetHeight: 162,
      currentHeight: 0,
      bloomProgress: 0,
      petalCount: 8,
      petalColor: '#ffe7a3',
      centerColor: '#f4a9c4',
      petalShape: 'redondo',
      tipoBotanico: 'dupla',
      temBotao: true,
      headRadius: 21,
      isCarta: true,
      cartaLida: false,
      bilheteTexto: `Você plantou: “${texto}”`,
      bilheteNum: 0,
      swayPhase: 0,
      swaySpeed: 0.9,
      swayImpulse: 0,
      opacity: 1,
      morrendo: false,
      headX: xCentro,
      headY: obterChaoY(xCentro)
    });
    adicionarElogioFlutuante(xCentro, (alturaCanvas || 640) * 0.55, `“${texto}”`);
    agendarSalvarMemoria();
  }

  // 4. Modal Bilhete para Flor-Carta (cada flor guarda sua própria carta fixa!)
  function abrirBilhete(flor) {
    const total = typeof BILHETES !== 'undefined' ? BILHETES.length : 6;
    let bilhete = "";
    let rotulo = "";

    if (flor && flor.bilheteTexto) {
      bilhete = flor.bilheteTexto;
      rotulo = flor.bilheteNum > 0 ? `Carta ${flor.bilheteNum} de ${total} (já aberta)` : 'Sua flor no jardim';
      flor.cartaLida = true;
    } else if (bilhetesRestantes.length > 0) {
      bilhete = bilhetesRestantes.shift();
      cartasColetadas.push(bilhete);
      salvarCartasColetadas();
      const num = cartasColetadas.length;
      rotulo = `Carta ${num} de ${total}`;
      if (flor) {
        flor.bilheteTexto = bilhete;
        flor.bilheteNum = num;
        flor.cartaLida = true;
      }
    } else {
      const listaExtra = (typeof ELOGIOS_FLUTUANTES !== 'undefined' && ELOGIOS_FLUTUANTES.length > 0)
        ? ELOGIOS_FLUTUANTES : ["Você deixa tudo mais bonito."];
      const elogio = listaExtra[Math.floor(Math.random() * listaExtra.length)];
      bilhete = `Você já encontrou todas as ${total} cartas... mas não canso de lembrar: ${elogio}.`;
      rotulo = 'Lembrança extra';
      if (flor) {
        flor.bilheteTexto = bilhete;
        flor.cartaLida = true;
      }
    }

    if (indicadorCarta) indicadorCarta.textContent = rotulo;
    textoBilhete.textContent = bilhete;
    modalBilhete.classList.remove('mini-card-oculto');
    modalBilhete.setAttribute('aria-hidden', 'false');
    btnFecharBilhete.focus();
  }

  function fecharBilheteModal() {
    modalBilhete.classList.add('mini-card-oculto');
    modalBilhete.setAttribute('aria-hidden', 'true');
  }

  btnFecharBilhete.addEventListener('click', fecharBilheteModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBilhete.classList.contains('mini-card-oculto')) {
      fecharBilheteModal();
    }
  });

  // Toque / Clique no Canvas (Flores-Carta, Vaga-lume Mensageiro, Lua, Estrelas ou Plantio)
  let ultimoToqueLua = 0;
  let conexoesConstelacao = [];
  let estrelaSelecionadaIdx = -1;
  let indiceMensagemConstelacao = 0;
  let indiceBilheteVagalume = 0;
  let ponteiroJardimX = null;
  let ponteiroJardimY = null;
  let ponteiroJardimAtivo = false;
  let modoContemplativoAtivo = false;

  function anunciarInteracaoJardim(texto) {
    if (statusInteracaoJardim && texto) {
      statusInteracaoJardim.textContent = '';
      setTimeout(() => {
        if (statusInteracaoJardim) statusInteracaoJardim.textContent = texto;
      }, 20);
    }
  }

  function tocarHarmoniaConstelacao() {
    if (!sfxLigado) return;
    const notas = [523.25, 659.25, 783.99, 1046.5];
    notas.forEach((freq, idx) => {
      tocarNotaPianoSuave(freq, idx * 0.075, 0.95, 0.026);
    });
  }

  function alternarModoContemplativo(forcarEstado) {
    const appEl = document.getElementById('app');
    if (!appEl) return false;
    modoContemplativoAtivo = (typeof forcarEstado === 'boolean') ? forcarEstado : !modoContemplativoAtivo;
    appEl.classList.toggle('modo-contemplativo', modoContemplativoAtivo);
    if (btnModoContemplativo) {
      btnModoContemplativo.setAttribute('aria-pressed', modoContemplativoAtivo ? 'true' : 'false');
      btnModoContemplativo.setAttribute('aria-label', modoContemplativoAtivo ? 'Desativar modo contemplativo' : 'Ativar modo contemplativo');
    }
    if (btnSairContemplativo) {
      btnSairContemplativo.classList.toggle('mini-card-oculto', !modoContemplativoAtivo);
      if (modoContemplativoAtivo) {
        btnSairContemplativo.focus();
      } else if (btnModoContemplativo) {
        btnModoContemplativo.focus();
      }
    }
    anunciarInteracaoJardim(modoContemplativoAtivo ? 'Modo contemplativo ativado. Pressione Escape ou M para mostrar controles.' : 'Controles restaurados.');
    return modoContemplativoAtivo;
  }

  if (btnModoContemplativo) {
    btnModoContemplativo.addEventListener('click', () => alternarModoContemplativo());
  }
  if (btnSairContemplativo) {
    btnSairContemplativo.addEventListener('click', () => alternarModoContemplativo(false));
  }

  function interagirComVagalumeMensageiro(vx, vy) {
    if (!vagaLumeMensageiro) return null;
    const xPos = (typeof vx === 'number') ? vx : (vagaLumeMensageiro.x * (larguraCanvas || 360) + parallaxX * 1.1);
    const yPos = (typeof vy === 'number') ? vy : (vagaLumeMensageiro.y * (alturaCanvas || 640) + parallaxY * 1.1);
    const lista = (typeof BILHETES_VAGALUMES !== 'undefined' && Array.isArray(BILHETES_VAGALUMES) && BILHETES_VAGALUMES.length > 0)
      ? BILHETES_VAGALUMES
      : (typeof ELOGIOS_FLUTUANTES !== 'undefined' ? ELOGIOS_FLUTUANTES : ['✨']);
    const mensagem = lista[indiceBilheteVagalume % lista.length];
    indiceBilheteVagalume++;

    try { if ('vibrate' in navigator) navigator.vibrate(25); } catch (err) {}
    tocarGotaDeOrvalho();
    adicionarElogioFlutuante(xPos, Math.max(48, yPos - 14), mensagem);
    anunciarInteracaoJardim(mensagem);
    descobertasMemoria.vagalumeInteracoes++;
    agendarSalvarMemoria();

    // Pequeno burst de partículas douradas na pirueta do vaga-lume
    if (!prefereReducaoMovimento()) {
      for (let k = 0; k < 7; k++) {
        const ang = (k / 7) * Math.PI * 2;
        particulasExplosao.push({
          x: xPos,
          y: yPos,
          vx: Math.cos(ang) * (24 + Math.random() * 24),
          vy: Math.sin(ang) * (24 + Math.random() * 24),
          r: 1.8,
          cor: k % 2 === 0 ? '#ffe7a3' : '#f4a9c4',
          alpha: 0.9,
          vida: 0.85
        });
      }
      vagaLumeMensageiro.impulsoPirueta = 1;
    }
    return mensagem;
  }

  function conectarOuAcenderEstrela(clickX, clickY) {
    const baseX = clickX - parallaxX * 0.35;
    const baseY = clickY - parallaxY * 0.35;

    // Verifica se o toque/clique atingiu uma estrela existente para conectar manualmente
    let idxExistente = -1;
    for (let i = 0; i < estrelasUsuario.length; i++) {
      const e = estrelasUsuario[i];
      if (Math.hypot(e.x - baseX, e.y - baseY) <= 26) {
        idxExistente = i;
        break;
      }
    }

    let novaConexaoCriada = false;
    if (idxExistente !== -1) {
      if (estrelaSelecionadaIdx !== -1 && estrelaSelecionadaIdx !== idxExistente) {
        const jaConectada = conexoesConstelacao.some(
          c => (c.a === estrelaSelecionadaIdx && c.b === idxExistente) || (c.a === idxExistente && c.b === estrelaSelecionadaIdx)
        );
        if (!jaConectada) {
          conexoesConstelacao.push({ a: estrelaSelecionadaIdx, b: idxExistente, progresso: 0 });
          novaConexaoCriada = true;
        }
      }
      estrelaSelecionadaIdx = idxExistente;
    } else {
      const novoIdx = estrelasUsuario.length;
      estrelasUsuario.push({
        x: baseX,
        y: baseY,
        r: 2.2 + Math.random() * 1.2,
        brilho: 1
      });

      // Conecta automaticamente à estrela selecionada/anterior se estiver em alcance razoável
      const alvoConexao = (estrelaSelecionadaIdx >= 0 && estrelaSelecionadaIdx < novoIdx)
        ? estrelaSelecionadaIdx
        : (novoIdx > 0 ? novoIdx - 1 : -1);
      if (alvoConexao !== -1) {
        const prev = estrelasUsuario[alvoConexao];
        if (Math.hypot(prev.x - baseX, prev.y - baseY) <= 185) {
          conexoesConstelacao.push({ a: alvoConexao, b: novoIdx, progresso: 0 });
          novaConexaoCriada = true;
        }
      }
      estrelaSelecionadaIdx = novoIdx;

      if (estrelasUsuario.length === 7 && !constelacaoCoracaoAtiva) {
        constelacaoCoracaoAtiva = true;
        progressoCoracao = 0;
        const msgCoracao = (typeof MENSAGENS_CONSTELACOES !== 'undefined' && MENSAGENS_CONSTELACOES.length > 0)
          ? MENSAGENS_CONSTELACOES[MENSAGENS_CONSTELACOES.length - 1]
          : 'Constelação completa sob o luar ✨';
        adicionarElogioFlutuante(larguraCanvas * 0.5, alturaCanvas * 0.24, msgCoracao);
        anunciarInteracaoJardim(msgCoracao);
        tocarHarmoniaConstelacao();
      }

      if (estrelasUsuario.length > 24) {
        estrelasUsuario.shift();
        conexoesConstelacao = conexoesConstelacao
          .map(c => ({ a: c.a - 1, b: c.b - 1, progresso: c.progresso }))
          .filter(c => c.a >= 0 && c.b >= 0);
        estrelaSelecionadaIdx = Math.max(-1, estrelaSelecionadaIdx - 1);
      }
    }

    if (novaConexaoCriada && conexoesConstelacao.length > 0 && conexoesConstelacao.length % 3 === 0) {
      const msgs = (typeof MENSAGENS_CONSTELACOES !== 'undefined' && Array.isArray(MENSAGENS_CONSTELACOES) && MENSAGENS_CONSTELACOES.length > 0)
        ? MENSAGENS_CONSTELACOES
        : ['Constelação iluminada ✨'];
      const msg = msgs[indiceMensagemConstelacao % msgs.length];
      indiceMensagemConstelacao++;
      adicionarElogioFlutuante(Math.max(90, Math.min((larguraCanvas || 360) - 90, clickX)), Math.max(58, clickY + 22), msg);
      anunciarInteracaoJardim(msg);
      tocarHarmoniaConstelacao();
      descobertasMemoria.constelacoesCompletas++;
    } else {
      tocarGotaDeOrvalho();
    }

    agendarSalvarMemoria();
    return { estrelas: estrelasUsuario.length, conexoes: conexoesConstelacao.length };
  }

  // Atalhos de teclado acessíveis quando o jardim está ativo (M, Escape, E, V, F)
  window.addEventListener('keydown', (e) => {
    if (!telaJardim || !telaJardim.classList.contains('tela-ativa')) return;
    const tag = (document.activeElement && document.activeElement.tagName) ? document.activeElement.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea') return;
    const modalAberto = (modalBilhete && !modalBilhete.classList.contains('mini-card-oculto')) ||
      (modalCartaCompleta && !modalCartaCompleta.classList.contains('mini-card-oculto')) ||
      (modalAjuda && !modalAjuda.classList.contains('mini-card-oculto'));
    if (modalAberto) return;

    if (e.key === 'Escape' && modoContemplativoAtivo) {
      alternarModoContemplativo(false);
    } else if (e.key === 'm' || e.key === 'M') {
      alternarModoContemplativo();
    } else if (e.key === 'e' || e.key === 'E') {
      const x = (larguraCanvas || 360) * (0.2 + Math.random() * 0.6);
      const y = (alturaCanvas || 640) * (0.14 + Math.random() * 0.22);
      conectarOuAcenderEstrela(x, y);
    } else if (e.key === 'v' || e.key === 'V') {
      interagirComVagalumeMensageiro();
    } else if (e.key === 'f' || e.key === 'F') {
      const x = 32 + Math.random() * Math.max(40, (larguraCanvas || 360) - 64);
      plantarFlor(x);
      tocarGotaDeOrvalho();
    }
  });

  if (canvasJardim) {
    canvasJardim.addEventListener('pointerdown', (e) => {
      if (!modalBilhete.classList.contains('mini-card-oculto')) return;
      if (modalCartaCompleta && !modalCartaCompleta.classList.contains('mini-card-oculto')) return;

      ocultarDicaOnboarding();

      const rect = canvasJardim.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      // 1. Verifica toque na Lua (duplo toque revela P.S. secreto)
      const luaX = larguraCanvas * 0.82 + parallaxX * 0.35;
      const luaY = alturaCanvas * 0.18 + parallaxY * 0.35;
      if (Math.hypot(clickX - luaX, clickY - luaY) <= 34) {
        const agora = Date.now();
        if (agora - ultimoToqueLua < 500) {
          adicionarElogioFlutuante(luaX - 30, luaY + 38, "você é meu luar ❤️");
          ultimoToqueLua = 0;
          descobertasMemoria.luaSecreta = true;
          agendarSalvarMemoria();
        } else {
          ultimoToqueLua = agora;
        }
        return;
      }

      // 2. Verifica se tocou no vaga-lume mensageiro especial (interativo durante todo o jardim)
      if (vagaLumeMensageiro) {
        const vx = vagaLumeMensageiro.x * larguraCanvas + parallaxX * 1.1;
        const vy = vagaLumeMensageiro.y * alturaCanvas + parallaxY * 1.1;
        if (Math.hypot(clickX - vx, clickY - vy) <= 42) {
          interagirComVagalumeMensageiro(vx, vy);
          return;
        }
      }

      // 3. Verifica se tocou em alguma flor-carta viva
      let florCartaClicada = null;
      for (let i = flores.length - 1; i >= 0; i--) {
        const f = flores[i];
        if (f.isCarta && f.bloomProgress > 0.4 && f.opacity > 0.5) {
          const dist = Math.hypot(clickX - f.headX, clickY - f.headY);
          if (dist <= 36) {
            florCartaClicada = f;
            break;
          }
        }
      }

      if (florCartaClicada) {
        try {
          if ('vibrate' in navigator) navigator.vibrate(40);
        } catch (err) {}
        abrirBilhete(florCartaClicada);
      } else if (clickY < alturaCanvas * 0.42) {
        // 4. Toque na parte alta do céu acende ou conecta estrelas de constelação
        conectarOuAcenderEstrela(clickX, clickY);
      } else {
        // 5. Planta flor no ponto tocado com leve variação orgânica para não sobrepor
        const margem = 24;
        const jitterX = (Math.random() - 0.5) * 20;
        const xSeguro = Math.max(margem, Math.min(larguraCanvas - margem, clickX + jitterX));
        plantarFlor(xSeguro);
        tocarGotaDeOrvalho();
      }
    });

    // Efeito de Brisa ao arrastar o dedo (Wind Trail) + Paralaxe suave por mouse + resposta dos vaga-lumes
    let arrastandoDedo = false;
    canvasJardim.addEventListener('pointerdown', (e) => {
      arrastandoDedo = true;
      ponteiroJardimAtivo = true;
      const rect = canvasJardim.getBoundingClientRect();
      ponteiroJardimX = (e.clientX - rect.left) / (larguraCanvas || 1);
      ponteiroJardimY = (e.clientY - rect.top) / (alturaCanvas || 1);
    });
    window.addEventListener('pointerup', () => { arrastandoDedo = false; ponteiroJardimAtivo = false; });
    window.addEventListener('pointercancel', () => { arrastandoDedo = false; ponteiroJardimAtivo = false; });

    canvasJardim.addEventListener('pointermove', (e) => {
      const rect = canvasJardim.getBoundingClientRect();
      const moveX = e.clientX - rect.left;
      const moveY = e.clientY - rect.top;
      ponteiroJardimX = moveX / (larguraCanvas || 1);
      ponteiroJardimY = moveY / (alturaCanvas || 1);
      ponteiroJardimAtivo = true;

      if (!prefereReducaoMovimento() && (e.pointerType === 'mouse' || e.pointerType === 'touch')) {
        const ampX = e.pointerType === 'touch' ? 8 : 12;
        const ampY = e.pointerType === 'touch' ? 5 : 8;
        parallaxAlvoX = ((moveX / (larguraCanvas || 1)) - 0.5) * ampX;
        parallaxAlvoY = ((moveY / (alturaCanvas || 1)) - 0.5) * ampY;
      }

      if (!arrastandoDedo || flores.length === 0) return;
      for (let i = 0; i < flores.length; i++) {
        const f = flores[i];
        const dist = Math.abs(moveX - f.x);
        if (dist < 48) {
          f.swayImpulse = (moveX > f.x ? 1 : -1) * 0.14;
        }
      }
    });
  }

  // 5. Função de Céu / Amanhecer e Estrela Cadente
  let estrelaCadente = null;

  function dispararEstrelaCadente() {
    estrelaCadente = {
      x: 0.1 * (larguraCanvas || 360),
      y: 0.08 * (alturaCanvas || 640),
      vx: 360,
      vy: 160,
      alpha: 1,
      vida: 1.1
    };
  }

  function setProgresso(p) {
    progressoCeu = Math.max(0, Math.min(1, p));
  }

  // Ondulações concêntricas de luz na água sincronizadas com a música/estrofes
  const ondulacoesAgua = [];
  function criarOndulacaoAgua(x) {
    if (ondulacoesAgua.length > 6) ondulacoesAgua.shift();
    ondulacoesAgua.push({
      x: x,
      rx: 6,
      ry: 1.8,
      alpha: 0.45
    });
  }

  // Lua Cinematográfica com Offscreen Composite (parte sombreada transparente ao céu real)
  let luaOffscreen = null;
  let luaFaseRenderizada = -1;

  function prepararSpriteLua(raio, fase) {
    const tamanho = Math.ceil(raio * 2 + 8);
    if (!luaOffscreen) {
      luaOffscreen = document.createElement('canvas');
    }
    luaOffscreen.width = tamanho;
    luaOffscreen.height = tamanho;
    const lctx = luaOffscreen.getContext('2d');
    const c = tamanho / 2;

    // Disco lunar com degradê marfim -> dourado suave
    const gradDisco = lctx.createRadialGradient(c - raio * 0.25, c - raio * 0.25, raio * 0.1, c, c, raio);
    gradDisco.addColorStop(0, '#fff9eb');
    gradDisco.addColorStop(0.65, '#ffe7a3');
    gradDisco.addColorStop(1, '#f4d58d');
    lctx.fillStyle = gradDisco;
    lctx.beginPath();
    lctx.arc(c, c, raio, 0, Math.PI * 2);
    lctx.fill();

    // Textura delicada de crateras lunares
    lctx.fillStyle = 'rgba(186, 148, 96, 0.14)';
    lctx.beginPath(); lctx.arc(c - raio * 0.3, c - raio * 0.15, raio * 0.18, 0, Math.PI * 2); lctx.fill();
    lctx.beginPath(); lctx.arc(c + raio * 0.2, c + raio * 0.25, raio * 0.13, 0, Math.PI * 2); lctx.fill();
    lctx.beginPath(); lctx.arc(c - raio * 0.05, c + raio * 0.35, raio * 0.09, 0, Math.PI * 2); lctx.fill();

    // Recorte real da fase lunar usando destination-out (fica transparente ao céu atrás!)
    if (Math.abs(fase - 0.5) > 0.05) {
      lctx.globalCompositeOperation = 'destination-out';
      const offsetSombra = Math.cos(fase * Math.PI * 2) * raio * 1.15;
      // Borda levemente suave na sombra lunar
      const gradSombra = lctx.createRadialGradient(
        c + offsetSombra, c, raio * 0.72,
        c + offsetSombra, c, raio * 1.04
      );
      gradSombra.addColorStop(0, 'rgba(0,0,0,1)');
      gradSombra.addColorStop(0.88, 'rgba(0,0,0,0.96)');
      gradSombra.addColorStop(1, 'rgba(0,0,0,0)');
      lctx.fillStyle = gradSombra;
      lctx.beginPath();
      lctx.arc(c + offsetSombra, c, raio * 1.04, 0, Math.PI * 2);
      lctx.fill();
      lctx.globalCompositeOperation = 'source-over';
    }
    luaFaseRenderizada = fase;
  }

  function desenharLuaReal(x, y, raio, fase, timestamp, reducedMotion) {
    if (!luaOffscreen || Math.abs(luaFaseRenderizada - fase) > 0.01) {
      prepararSpriteLua(raio, fase);
    }

    const opacidadeLua = Math.max(0.32, 1 - progressoCeu * 0.62);
    const respiro = reducedMotion ? 1 : (1 + Math.sin(timestamp * 0.0009) * 0.035);

    ctx.save();
    ctx.globalAlpha = opacidadeLua;

    // 1. Coroa atmosférica fixa e sedosa (creme -> lilás -> transparente, sem tremor!)
    const coroaRaio = raio * 3.1 * respiro;
    const gradCoroa = ctx.createRadialGradient(x, y, raio * 0.3, x, y, coroaRaio);
    gradCoroa.addColorStop(0, 'rgba(255, 243, 204, 0.22)');
    gradCoroa.addColorStop(0.45, 'rgba(201, 184, 255, 0.09)');
    gradCoroa.addColorStop(1, 'transparent');
    ctx.fillStyle = gradCoroa;
    ctx.beginPath();
    ctx.arc(x, y, coroaRaio, 0, Math.PI * 2);
    ctx.fill();

    // 2. Luar cinéreo (earthshine bem sutil de 7% na parte escura da esfera)
    ctx.fillStyle = 'rgba(243, 233, 220, 0.07)';
    ctx.beginPath();
    ctx.arc(x, y, raio, 0, Math.PI * 2);
    ctx.fill();

    // 3. Sprite iluminado da lua com recorte transparente perfeito
    const half = luaOffscreen.width / 2;
    ctx.drawImage(luaOffscreen, x - half, y - half);

    // 4. Duas estrelinhas companheiras perto da lua
    const pulsoEstrela = reducedMotion ? 0.8 : (0.55 + 0.45 * Math.sin(timestamp * 0.0022));
    ctx.fillStyle = '#fff5d6';
    ctx.globalAlpha = opacidadeLua * pulsoEstrela * 0.75;
    ctx.beginPath(); ctx.arc(x - raio * 1.9, y + raio * 0.8, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + raio * 1.4, y - raio * 1.5, 1.1, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  // Aurora Poética no Céu que respira suavemente com o volume real da música
  function desenharAuroraMusical(timestamp, energia, energiaAguda, reducedMotion) {
    const intensidade = 0.045 + energia * 0.12;
    const onda1 = reducedMotion ? 0 : Math.sin(timestamp * 0.0005) * 22;
    const onda2 = reducedMotion ? 0 : Math.cos(timestamp * 0.0004) * 18;

    ctx.save();
    // Fita lilás suave
    const gradA = ctx.createLinearGradient(0, alturaCanvas * 0.12, 0, alturaCanvas * 0.55);
    gradA.addColorStop(0, 'transparent');
    gradA.addColorStop(0.45, `rgba(201, 184, 255, ${intensidade})`);
    gradA.addColorStop(0.75, `rgba(244, 169, 196, ${intensidade * 0.65 + energiaAguda * 0.04})`);
    gradA.addColorStop(1, 'transparent');

    ctx.fillStyle = gradA;
    ctx.beginPath();
    ctx.moveTo(0, alturaCanvas * 0.25 + onda1);
    ctx.bezierCurveTo(
      larguraCanvas * 0.35, alturaCanvas * 0.14 - onda2,
      larguraCanvas * 0.65, alturaCanvas * 0.36 + onda1,
      larguraCanvas, alturaCanvas * 0.22 - onda2
    );
    ctx.lineTo(larguraCanvas, alturaCanvas * 0.54);
    ctx.bezierCurveTo(
      larguraCanvas * 0.6, alturaCanvas * 0.44 + onda2,
      larguraCanvas * 0.3, alturaCanvas * 0.56 - onda1,
      0, alturaCanvas * 0.48
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Animação Principal do Jardim (Single requestAnimationFrame)
  let ultimoTimestampJardim = performance.now();

  function renderizarJardim(timestamp) {
    // Suspende renderização em background para economizar bateria/CPU
    if (document.hidden) {
      rafJardimId = null;
      return;
    }

    const rawFrameMs = Math.max(1, timestamp - ultimoTimestampJardim);
    ultimoTimestampJardim = timestamp;
    const delta = Math.min(0.05, rawFrameMs / 1000);

    // Qualidade gráfica adaptativa (mantém 60 FPS sustentados em dispositivos móveis modestos)
    if (rawFrameMs < 120) {
      emaFrameMs = emaFrameMs * 0.92 + rawFrameMs * 0.08;
      if (emaFrameMs > 24 && nivelQualidadeGrafica > 0.65) {
        nivelQualidadeGrafica = 0.65;
      } else if (emaFrameMs < 18 && nivelQualidadeGrafica < 1) {
        nivelQualidadeGrafica = 1;
      }
    }

    const reducedMotion = prefereReducaoMovimento();
    const energiaMusical = reducedMotion ? 0.1 : atualizarEnergiaMusical(timestamp);
    const ventoGlobal = reducedMotion ? 0 : (Math.sin(timestamp * 0.0011) * 0.65 + Math.cos(timestamp * 0.00065) * 0.35);

    if (!reducedMotion) {
      parallaxX += (parallaxAlvoX - parallaxX) * 0.06;
      parallaxY += (parallaxAlvoY - parallaxY) * 0.06;
    } else {
      parallaxX = 0;
      parallaxY = 0;
    }

    ctx.clearRect(0, 0, larguraCanvas, alturaCanvas);

    // --- Céu e Amanhecer suave ---
    const gradCeu = ctx.createLinearGradient(0, 0, 0, alturaCanvas);
    if (progressoCeu <= 0) {
      gradCeu.addColorStop(0, '#0b0d1c');
      gradCeu.addColorStop(1, '#1b1430');
    } else {
      const r1 = Math.round(11 + progressoCeu * 35);
      const g1 = Math.round(13 + progressoCeu * 20);
      const b1 = Math.round(28 + progressoCeu * 40);
      const r2 = Math.round(27 + progressoCeu * 75);
      const g2 = Math.round(20 + progressoCeu * 45);
      const b2 = Math.round(48 + progressoCeu * 40);
      gradCeu.addColorStop(0, `rgb(${r1}, ${g1}, ${b1})`);
      gradCeu.addColorStop(0.7, `rgb(${r2}, ${g2}, ${b2})`);
      gradCeu.addColorStop(1, `rgba(244, 169, 196, ${progressoCeu * 0.42})`);
    }
    ctx.fillStyle = gradCeu;
    ctx.fillRect(0, 0, larguraCanvas, alturaCanvas);

    // --- Camada 0: Nuvens noturnas discretas sob o luar (parallax 0.10x) ---
    if (nivelQualidadeGrafica >= 0.9 && nuvensDiscretas.length > 0) {
      ctx.save();
      for (let i = 0; i < nuvensDiscretas.length; i++) {
        const n = nuvensDiscretas[i];
        if (!reducedMotion) {
          n.x += n.vx * (rawFrameMs * 0.06);
          if (n.x > 1.25) n.x = -0.25;
        }
        const nx = n.x * larguraCanvas + parallaxX * 0.10;
        const ny = n.y * alturaCanvas + parallaxY * 0.08;
        ctx.fillStyle = `rgba(208, 196, 245, ${n.alpha * (1 - progressoCeu * 0.35)})`;
        ctx.beginPath();
        ctx.ellipse(nx, ny, n.rx, n.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // --- Aurora Musical Suave (reage ao envelope de veludo da voz e violão) ---
    desenharAuroraMusical(timestamp, energiaMusical, energiaAgudaSuave, reducedMotion);

    // --- Camada 1: Estrelas orgânicas com cintilação individual + Constelações ---
    const opacidadeEstrelas = Math.max(0.12, 1 - progressoCeu * 0.82);
    for (let i = 0; i < estrelasFixas.length; i++) {
      const s = estrelasFixas[i];
      const cintila = reducedMotion ? 1 : (0.72 + 0.28 * Math.sin(timestamp * (s.twinkleSpeed || 0.0018) + (s.twinklePhase || i)));
      ctx.globalAlpha = s.alpha * opacidadeEstrelas * cintila;
      ctx.fillStyle = s.cor || '#ffffff';
      ctx.beginPath();
      ctx.arc(s.x * larguraCanvas + parallaxX * 0.25, s.y * alturaCanvas + parallaxY * 0.25, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- Estrelas acesas por toque, Conexões Interativas e Constelação do Coração ---
    if (estrelasUsuario.length > 0) {
      // 1. Linhas suaves de proximidade (base existente)
      ctx.strokeStyle = 'rgba(201, 184, 255, 0.28)';
      ctx.lineWidth = 1;
      for (let i = 0; i < estrelasUsuario.length; i++) {
        const e1 = estrelasUsuario[i];
        const x1 = e1.x + parallaxX * 0.35;
        const y1 = e1.y + parallaxY * 0.35;
        for (let j = i + 1; j < estrelasUsuario.length; j++) {
          const e2 = estrelasUsuario[j];
          const x2 = e2.x + parallaxX * 0.35;
          const y2 = e2.y + parallaxY * 0.35;
          if (Math.hypot(x2 - x1, y2 - y1) < 120) {
            ctx.globalAlpha = 0.22 * opacidadeEstrelas;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
        }
      }

      // 2. Conexões explícitas de constelação (douradas, com animação progressiva)
      if (conexoesConstelacao.length > 0) {
        ctx.save();
        ctx.strokeStyle = '#ffe7a3';
        ctx.lineWidth = 1.35;
        for (let cIdx = 0; cIdx < conexoesConstelacao.length; cIdx++) {
          const con = conexoesConstelacao[cIdx];
          const ea = estrelasUsuario[con.a];
          const eb = estrelasUsuario[con.b];
          if (!ea || !eb) continue;
          con.progresso = reducedMotion ? 1 : Math.min(1, con.progresso + delta * 2.2);
          const ax = ea.x + parallaxX * 0.35;
          const ay = ea.y + parallaxY * 0.35;
          const bx = eb.x + parallaxX * 0.35;
          const by = eb.y + parallaxY * 0.35;
          const px = ax + (bx - ax) * con.progresso;
          const py = ay + (by - ay) * con.progresso;
          ctx.globalAlpha = (0.48 + energiaMusical * 0.18) * opacidadeEstrelas;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(px, py);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Pontos estelares com halo discreto na estrela selecionada
      for (let i = 0; i < estrelasUsuario.length; i++) {
        const e1 = estrelasUsuario[i];
        const x1 = e1.x + parallaxX * 0.35;
        const y1 = e1.y + parallaxY * 0.35;
        if (i === estrelaSelecionadaIdx) {
          ctx.globalAlpha = 0.28 * opacidadeEstrelas;
          ctx.fillStyle = '#ffe7a3';
          ctx.beginPath();
          ctx.arc(x1, y1, e1.r * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 0.94 * opacidadeEstrelas;
        ctx.fillStyle = '#ffe7a3';
        ctx.beginPath();
        ctx.arc(x1, y1, e1.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Constelação secreta em forma de coração revelada na 7ª estrela
    if (constelacaoCoracaoAtiva) {
      progressoCoracao = Math.min(1, progressoCoracao + delta * 0.45);
      const cxH = larguraCanvas * 0.5 + parallaxX * 0.35;
      const cyH = alturaCanvas * 0.23 + parallaxY * 0.35;
      const escalaH = 2.6;
      const pontosH = [];
      for (let k = 0; k <= 24; k++) {
        const t = (k / 24) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        pontosH.push({ x: cxH + hx * escalaH, y: cyH + hy * escalaH });
      }
      const limitePts = Math.floor(pontosH.length * progressoCoracao);
      if (limitePts > 1) {
        ctx.save();
        ctx.globalAlpha = 0.38 * opacidadeEstrelas;
        ctx.strokeStyle = '#ffe7a3';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(pontosH[0].x, pontosH[0].y);
        for (let k = 1; k < limitePts; k++) {
          ctx.lineTo(pontosH[k].x, pontosH[k].y);
        }
        ctx.stroke();
        ctx.fillStyle = '#f4a9c4';
        for (let k = 0; k < limitePts; k += 4) {
          ctx.beginPath();
          ctx.arc(pontosH[k].x, pontosH[k].y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;

    // --- Galhos Silhuetados Românticos (Salgueiro / Ipê ao Luar) no Canto Superior ---
    ctx.save();
    const opacidadeGalhos = Math.max(0.35, 0.82 - progressoCeu * 0.25);
    ctx.globalAlpha = opacidadeGalhos;

    const bBaseX = larguraCanvas * 1.02 + parallaxX * 0.4;
    const bBaseY = -10;
    const bCtrlX = larguraCanvas * 0.82 + parallaxX * 0.35;
    const bCtrlY = 28;
    const bTipX = larguraCanvas * 0.64 + parallaxX * 0.3;
    const bTipY = 46;

    // Galho mestre com conicidade elegante
    ctx.beginPath();
    ctx.moveTo(bBaseX, bBaseY);
    ctx.quadraticCurveTo(bCtrlX, bCtrlY, bTipX, bTipY);
    ctx.strokeStyle = '#0e091a';
    ctx.lineWidth = 4.8;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Friso sutil de luar prateado no dorso do galho
    ctx.strokeStyle = 'rgba(201, 184, 255, 0.28)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Gavinhas pendentes balançando organicamente com a brisa da noite
    const gavinhas = [
      { t: 0.26, len: 52, phase: 0.2 },
      { t: 0.46, len: 74, phase: 1.2 },
      { t: 0.66, len: 60, phase: 2.4 },
      { t: 0.86, len: 44, phase: 3.5 },
      { t: 1.00, len: 32, phase: 4.6 }
    ];

    for (let gi = 0; gi < gavinhas.length; gi++) {
      const gv = gavinhas[gi];
      const u = gv.t;
      const gx = Math.pow(1 - u, 2) * bBaseX + 2 * (1 - u) * u * bCtrlX + Math.pow(u, 2) * bTipX;
      const gy = Math.pow(1 - u, 2) * bBaseY + 2 * (1 - u) * u * bCtrlY + Math.pow(u, 2) * bTipY;

      const balancoGavinhas = reducedMotion ? 0 : Math.sin(timestamp * 0.0014 + gv.phase) * (7 + gi * 1.8);
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + balancoGavinhas * 0.45, gy + gv.len * 0.5, gx + balancoGavinhas, gy + gv.len);
      ctx.strokeStyle = 'rgba(20, 15, 34, 0.9)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Folhas pendentes e pétalas suaves de cerejeira/glicínia ao luar
      const numFolhas = Math.floor(gv.len / 12);
      for (let fi = 1; fi <= numFolhas; fi++) {
        const frac = fi / numFolhas;
        const fx = gx + balancoGavinhas * frac + (fi % 2 === 0 ? 3 : -3);
        const fy = gy + gv.len * frac;
        ctx.fillStyle = fi % 3 === 0 ? 'rgba(244, 169, 196, 0.75)' : 'rgba(94, 143, 123, 0.65)';
        ctx.beginPath();
        ctx.ellipse(fx, fy, 2.8, 1.4, Math.PI / 4 + (balancoGavinhas * 0.02), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // --- Lua Astronômica Cinematográfica ---
    desenharLuaReal(
      larguraCanvas * 0.82 + parallaxX * 0.35,
      alturaCanvas * 0.18 + parallaxY * 0.35,
      20,
      faseLunarAtual,
      timestamp,
      reducedMotion
    );

    // --- Estrela Cadente no Amanhecer ---
    if (estrelaCadente && estrelaCadente.alpha > 0) {
      estrelaCadente.x += estrelaCadente.vx * delta;
      estrelaCadente.y += estrelaCadente.vy * delta;
      estrelaCadente.alpha -= delta / estrelaCadente.vida;

      if (estrelaCadente.alpha > 0) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, estrelaCadente.alpha);
        const gradRastro = ctx.createLinearGradient(
          estrelaCadente.x, estrelaCadente.y,
          estrelaCadente.x - 70, estrelaCadente.y - 32
        );
        gradRastro.addColorStop(0, '#ffffff');
        gradRastro.addColorStop(0.4, '#ffe7a3');
        gradRastro.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.moveTo(estrelaCadente.x, estrelaCadente.y);
        ctx.lineTo(estrelaCadente.x - 70, estrelaCadente.y - 32);
        ctx.strokeStyle = gradRastro;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(estrelaCadente.x, estrelaCadente.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        estrelaCadente = null;
      }
    }

    // --- Chuva poética caso Open-Meteo informe chuva lá fora ---
    if (estaChovendoLaFora && !reducedMotion) {
      ctx.save();
      ctx.strokeStyle = 'rgba(201, 184, 255, 0.22)';
      ctx.lineWidth = 1;
      for (let i = 0; i < gotasChuva.length; i++) {
        const g = gotasChuva[i];
        g.y += g.vy;
        g.x -= 0.0012;
        if (g.y > 0.92) {
          g.y = -0.05;
          g.x = Math.random();
        }
        const gx = g.x * larguraCanvas;
        const gy = g.y * alturaCanvas;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx - 2, gy + g.len);
        ctx.stroke();
      }
      ctx.restore();
    }

    // --- Bruma quente para semente Café ---
    if (sementeEscolhida && sementeEscolhida.estilo === 'cafe') {
      for (let i = 0; i < brumaCafe.length; i++) {
        const b = brumaCafe[i];
        if (!reducedMotion) {
          b.y += b.vy;
          if (b.y < 0.45) b.y = 0.88;
        }
        ctx.fillStyle = `rgba(255, 207, 166, ${b.alpha})`;
        ctx.beginPath();
        ctx.arc(b.x * larguraCanvas, b.y * alturaCanvas, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // --- Vaga-lumes orgânicos (visíveis com suavidade crescente ao longo da noite) ---
    {
      const alphaVagaLumes = Math.min(1, 0.28 + progressoCeu * 0.95);
      for (let i = 0; i < vagaLumes.length; i++) {
        const v = vagaLumes[i];
        if (!reducedMotion) {
          const derivaX = Math.sin(timestamp * 0.0007 + v.fase) * 0.00018;
          const derivaY = Math.cos(timestamp * 0.0009 + v.fase * 1.3) * 0.00015;
          v.x += v.vx + derivaX;
          v.y += v.vy + derivaY;

          // Resposta orgânica sutil à proximidade do ponteiro/dedo
          if (ponteiroJardimAtivo && ponteiroJardimX !== null && ponteiroJardimY !== null) {
            const dxP = ponteiroJardimX - v.x;
            const dyP = ponteiroJardimY - v.y;
            const dP = Math.hypot(dxP, dyP);
            if (dP > 0.04 && dP < 0.26) {
              v.x += dxP * 0.0014;
              v.y += dyP * 0.0014;
            }
          }

          if (v.x < 0) v.x = 1;
          if (v.x > 1) v.x = 0;
          if (v.y < 0.1) v.y = 0.8;
          if (v.y > 0.85) v.y = 0.15;
        }

        const pulso = reducedMotion ? 0.68 : (0.42 + 0.42 * Math.sin(timestamp * 0.0024 + v.fase) + energiaMusical * 0.2);
        const vx = v.x * larguraCanvas + parallaxX * 0.8;
        const vy = v.y * alturaCanvas + parallaxY * 0.8;
        ctx.fillStyle = 'rgba(255, 231, 163, ' + Math.min(1, alphaVagaLumes * pulso) + ')';
        ctx.beginPath();
        ctx.arc(vx, vy, v.r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(244, 169, 196, ' + Math.min(0.42, alphaVagaLumes * pulso * 0.32) + ')';
        ctx.beginPath();
        ctx.arc(vx, vy, v.r * 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // --- Vaga-lume Mensageiro Especial (interativo durante todo o jardim) ---
    if (vagaLumeMensageiro) {
      if (!reducedMotion) {
        const pirueta = vagaLumeMensageiro.impulsoPirueta || 0;
        if (pirueta > 0) {
          vagaLumeMensageiro.impulsoPirueta = Math.max(0, pirueta - delta * 1.4);
        }
        const oscX = Math.sin(timestamp * 0.0011) * 0.00022;
        const oscY = Math.cos(timestamp * 0.0014) * 0.0002;
        vagaLumeMensageiro.x += vagaLumeMensageiro.vx + oscX;
        vagaLumeMensageiro.y += vagaLumeMensageiro.vy + oscY;

        if (ponteiroJardimAtivo && ponteiroJardimX !== null && ponteiroJardimY !== null) {
          const dxM = ponteiroJardimX - vagaLumeMensageiro.x;
          const dyM = ponteiroJardimY - vagaLumeMensageiro.y;
          if (Math.hypot(dxM, dyM) > 0.08) {
            vagaLumeMensageiro.x += dxM * 0.003;
            vagaLumeMensageiro.y += dyM * 0.003;
          }
        }

        if (vagaLumeMensageiro.x < 0.1 || vagaLumeMensageiro.x > 0.9) vagaLumeMensageiro.vx *= -1;
        if (vagaLumeMensageiro.y < 0.24 || vagaLumeMensageiro.y > 0.68) vagaLumeMensageiro.vy *= -1;
      }
      const mx = vagaLumeMensageiro.x * larguraCanvas + parallaxX * 1.1;
      const my = vagaLumeMensageiro.y * alturaCanvas + parallaxY * 1.1;
      const bonusPirueta = (vagaLumeMensageiro.impulsoPirueta || 0) * 6;
      const auraM = 10 + bonusPirueta + (reducedMotion ? 0 : Math.sin(timestamp * 0.003) * 2.5);
      ctx.fillStyle = `rgba(244, 169, 196, ${0.26 + progressoCeu * 0.12 + energiaMusical * 0.2})`;
      ctx.beginPath();
      ctx.arc(mx, my, auraM, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe7a3';
      ctx.beginPath();
      ctx.arc(mx, my, 3.2 + (vagaLumeMensageiro.impulsoPirueta || 0) * 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- Pétalas flutuando com a brisa (quando o dia começa a clarear) ---
    if (progressoCeu > 0.15 && petalasAoVento.length > 0) {
      const alphaGlobal = Math.min(1, (progressoCeu - 0.15) * 2);
      for (let i = 0; i < petalasAoVento.length; i++) {
        const p = petalasAoVento[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy + Math.sin(timestamp * 0.0012 + i) * 0.00015;
          p.rot += p.rotSpeed;
          if (p.x > 1.05) p.x = -0.05;
          if (p.y > 0.9) p.y = 0.05;
        }

        ctx.save();
        ctx.translate(p.x * larguraCanvas + parallaxX, p.y * alturaCanvas + parallaxY);
        ctx.rotate(reducedMotion ? 0 : p.rot);
        ctx.globalAlpha = p.alpha * alphaGlobal;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // --- Partículas de Explosão / Faíscas ---
    for (let i = particulasExplosao.length - 1; i >= 0; i--) {
      const pt = particulasExplosao[i];
      pt.x += pt.vx * delta;
      pt.y += pt.vy * delta;
      pt.vy += 20 * delta;
      pt.alpha -= delta / pt.vida;
      if (pt.alpha <= 0) {
        particulasExplosao.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = pt.alpha;
      ctx.fillStyle = pt.cor;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // --- Névoa atmosférica profunda atrás da colina (usando gradiente em cache) ---
    if (cacheGradientesJardim && cacheGradientesJardim.gradNeblinaFundo) {
      ctx.fillStyle = cacheGradientesJardim.gradNeblinaFundo;
      ctx.fillRect(0, alturaCanvas - 150, larguraCanvas, 78);
    }

    // --- Silhueta de Colina Romântica ao Luar (Camada Traseira de Parallax) ---
    ctx.save();
    ctx.beginPath();
    const hillY0 = alturaCanvas - 104;
    ctx.moveTo(0, alturaCanvas);
    ctx.lineTo(0, hillY0);
    const stepHill = 16;
    for (let hx = 0; hx <= larguraCanvas; hx += stepHill) {
      const curX = Math.min(hx, larguraCanvas);
      const relH = (curX + parallaxX * 0.18) / (larguraCanvas || 1);
      const hy = hillY0 - Math.sin(relH * Math.PI) * 22;
      ctx.lineTo(curX, hy);
    }
    ctx.lineTo(larguraCanvas, alturaCanvas);
    ctx.closePath();
    ctx.fillStyle = (cacheGradientesJardim && cacheGradientesJardim.gradColina) ? cacheGradientesJardim.gradColina : 'rgba(18, 13, 34, 0.86)';
    ctx.fill();
    ctx.restore();

    // --- Chão em curva suave + Espelho d'Água curvo com reflexo real das flores ---
    ctx.beginPath();
    ctx.moveTo(0, alturaCanvas);
    ctx.lineTo(0, obterChaoY(0));
    for (let px = 0; px <= larguraCanvas; px += 16) {
      const curX = Math.min(px, larguraCanvas);
      ctx.lineTo(curX, obterChaoY(curX));
    }
    ctx.lineTo(larguraCanvas, alturaCanvas);
    ctx.closePath();
    ctx.fillStyle = (cacheGradientesJardim && cacheGradientesJardim.gradChao) ? cacheGradientesJardim.gradChao : '#121024';
    ctx.fill();

    // --- Vegetação orgânica na margem com vento procedural ---
    if (vegetacaoMargem.length > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(72, 118, 102, 0.42)';
      ctx.lineCap = 'round';
      const passoVeg = nivelQualidadeGrafica < 0.8 ? 2 : 1;
      for (let i = 0; i < vegetacaoMargem.length; i += passoVeg) {
        const g = vegetacaoMargem[i];
        const gx = g.xNorm * larguraCanvas;
        const gy = obterChaoY(gx) + 2;
        const inclinacao = g.curva + (reducedMotion ? 0 : (ventoGlobal * 4.2 + Math.sin(timestamp * 0.0018 + g.fase) * 2.4));
        ctx.lineWidth = g.largura;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.quadraticCurveTo(gx + inclinacao * 0.45, gy - g.altura * 0.55, gx + inclinacao, gy - g.altura);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Linha de relevo suave apenas no topo do chão (sem cortar as laterais)
    ctx.beginPath();
    ctx.moveTo(0, obterChaoY(0));
    for (let px = 0; px <= larguraCanvas; px += 16) {
      const curX = Math.min(px, larguraCanvas);
      ctx.lineTo(curX, obterChaoY(curX));
    }
    ctx.strokeStyle = 'rgba(94, 143, 123, 0.42)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Espelho d'água acompanhando a margem até a borda final
    ctx.beginPath();
    ctx.moveTo(0, alturaCanvas);
    ctx.lineTo(0, obterChaoY(0) + 26);
    for (let px = 0; px <= larguraCanvas; px += 16) {
      const curX = Math.min(px, larguraCanvas);
      ctx.lineTo(curX, obterChaoY(curX) + 26);
    }
    ctx.lineTo(larguraCanvas, alturaCanvas);
    ctx.closePath();
    const yAguaBase = alturaCanvas - 36;
    const gradAgua = ctx.createLinearGradient(0, yAguaBase, 0, alturaCanvas);
    gradAgua.addColorStop(0, `rgba(201, 184, 255, ${0.08 + progressoCeu * 0.14})`);
    gradAgua.addColorStop(1, 'rgba(9, 11, 24, 0.94)');
    ctx.fillStyle = gradAgua;
    ctx.fill();

    // Reflexo prateado do luar ondulando na superfície da água + véu lunar discreto
    const luaX = larguraCanvas * 0.82 + parallaxX * 0.35;
    const yReflexoLua = obterChaoY(luaX) + 28;
    const gradVeuLunar = ctx.createRadialGradient(luaX, alturaCanvas * 0.18, 12, luaX, yReflexoLua, alturaCanvas * 0.55);
    gradVeuLunar.addColorStop(0, 'rgba(255, 247, 214, 0.07)');
    gradVeuLunar.addColorStop(0.6, 'rgba(201, 184, 255, 0.03)');
    gradVeuLunar.addColorStop(1, 'transparent');
    ctx.fillStyle = gradVeuLunar;
    ctx.fillRect(0, 0, larguraCanvas, alturaCanvas);

    const gradReflexoLua = ctx.createLinearGradient(luaX, yReflexoLua, luaX, alturaCanvas);
    gradReflexoLua.addColorStop(0, 'rgba(255, 247, 214, 0.24)');
    gradReflexoLua.addColorStop(0.6, 'rgba(201, 184, 255, 0.12)');
    gradReflexoLua.addColorStop(1, 'transparent');
    ctx.fillStyle = gradReflexoLua;
    ctx.beginPath();
    ctx.ellipse(luaX, yReflexoLua + 6, 24, 5.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Neblina atmosférica baixa entre a margem da colina e o espelho d'água (gradiente em cache)
    if (cacheGradientesJardim && cacheGradientesJardim.gradNeblinaAgua) {
      ctx.fillStyle = cacheGradientesJardim.gradNeblinaAgua;
      ctx.fillRect(0, alturaCanvas - 96, larguraCanvas, 54);
    }

    // Pólen luminoso discreto subindo próximo ao jardim (adaptado à qualidade gráfica)
    if (polenLunar.length > 0 && nivelQualidadeGrafica >= 0.8) {
      ctx.save();
      for (let i = 0; i < polenLunar.length; i++) {
        const pl = polenLunar[i];
        if (!reducedMotion) {
          pl.y += pl.vy;
          pl.x += Math.sin(timestamp * 0.0008 + pl.fase) * 0.00012;
          if (pl.y < 0.42) {
            pl.y = 0.88;
            pl.x = Math.random();
          }
        }
        const aPl = reducedMotion ? 0.25 : (0.18 + 0.16 * Math.sin(timestamp * 0.002 + pl.fase));
        ctx.globalAlpha = aPl;
        ctx.fillStyle = pl.cor;
        ctx.beginPath();
        ctx.arc(pl.x * larguraCanvas + parallaxX * 0.75, pl.y * alturaCanvas + parallaxY * 0.6, pl.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Reflexos coloridos ondulantes das flores plantadas no lago
    ctx.save();
    for (let i = 0; i < flores.length; i++) {
      const fl = flores[i];
      if (fl.bloomProgress < 0.4 || fl.opacity < 0.3) continue;
      const rxF = fl.headX;
      const ryF = fl.groundY + 28;
      ctx.globalAlpha = 0.1 * fl.opacity * fl.bloomProgress;
      ctx.fillStyle = fl.petalColor;
      const ond = reducedMotion ? 0 : Math.sin(timestamp * 0.0025 + fl.swayPhase) * 3;
      ctx.fillRect(rxF - 5 + ond, ryF, 10, 6);
      ctx.fillRect(rxF - 3 - ond * 0.7, ryF + 9, 6, 4);
    }
    ctx.restore();

    // Reflexo ondulante da lua na água
    ctx.save();
    ctx.globalAlpha = 0.18 + energiaMusical * 0.08;
    ctx.fillStyle = '#ffe7a3';
    for (let r = 0; r < 3; r++) {
      const rx = larguraCanvas * 0.82 + parallaxX * 0.35 + (reducedMotion ? 0 : Math.sin(timestamp * 0.002 + r) * 4);
      ctx.fillRect(rx - 14 + r * 3, yAguaBase + 8 + r * 7, 26 - r * 6, 1.5);
    }
    ctx.restore();

    // Ondulações concêntricas de luz no espelho d'água (sincronizadas com música/estrofes)
    for (let i = ondulacoesAgua.length - 1; i >= 0; i--) {
      const ond = ondulacoesAgua[i];
      ond.rx += 34 * delta;
      ond.ry += 6 * delta;
      ond.alpha -= 0.28 * delta;
      if (ond.alpha <= 0) {
        ondulacoesAgua.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = ond.alpha;
      ctx.strokeStyle = '#c9b8ff';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(ond.x, yAguaBase + 20, ond.rx, ond.ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (brilhoRefrao > 0) {
      brilhoRefrao = Math.max(0, brilhoRefrao - delta * 0.32);
    }

    // --- Atualização e Desenho das Flores ---
    for (let i = flores.length - 1; i >= 0; i--) {
      const f = flores[i];

      // Crescimento da haste (~1.1s)
      if (f.currentHeight < f.targetHeight) {
        f.currentHeight = Math.min(f.targetHeight, f.currentHeight + (f.targetHeight / 1.1) * delta);
      } else if (f.bloomProgress < 1) {
        f.bloomProgress = Math.min(1, f.bloomProgress + delta / 0.9);
      }

      // Desvanecimento se a flor mais antiga estiver morrendo
      if (f.morrendo) {
        f.opacity -= delta * 0.8;
        if (f.opacity <= 0) {
          flores.splice(i, 1);
          continue;
        }
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, f.opacity);

      // Dinâmica Botânica Orgânica: Onda de brisa propagada pelo campo + microbalanço elástico
      f.swayImpulse = (f.swayImpulse || 0) * 0.92;
      const inclinacaoAbraco = (sementeEscolhida && sementeEscolhida.estilo === 'abraco')
        ? ((larguraCanvas * 0.5 - f.x) * 0.04) : 0;

      const tempoVento = timestamp * 0.0016;
      const ondaVento = Math.sin(tempoVento - f.x * 0.005) * (f.currentHeight * 0.075);
      const microBrisa = Math.sin(timestamp * 0.0032 * f.swaySpeed + f.swayPhase) * (f.currentHeight * 0.035);
      const impulso = (f.swayImpulse || 0) * f.currentHeight;
      const sway = reducedMotion ? 0 : (ondaVento + microBrisa + impulso + inclinacaoAbraco);

      const raizX = f.x + parallaxX * 0.5;
      const raizY = f.groundY;
      // Conservação de comprimento botânico (caule encurta sutilmente ao dobrar)
      const encurtamento = Math.abs(sway) * 0.08;
      const topoX = raizX + sway;
      const topoY = raizY - f.currentHeight + encurtamento;

      f.headX = topoX;
      f.headY = topoY;

      // Ponto de controle da curva Bézier: firmeza na base e flexibilidade elástica na ponta
      const cpX = raizX + sway * 0.32;
      const cpY = raizY - f.currentHeight * 0.52;

      // Desenha Haste verde suave (#5e8f7b) com curvatura natural
      ctx.beginPath();
      ctx.moveTo(raizX, raizY);
      ctx.quadraticCurveTo(cpX, cpY, topoX, topoY);
      ctx.strokeStyle = '#5e8f7b';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Folhas duplas arqueadas na haste
      if (f.currentHeight > f.targetHeight * 0.45) {
        ctx.fillStyle = '#5e8f7b';
        ctx.beginPath();
        ctx.ellipse(cpX - 4, cpY + 2, 6, 2.4, -Math.PI / 5 + (sway * 0.015), 0, Math.PI * 2);
        ctx.ellipse(cpX + 4, cpY - 4, 5.5, 2.2, Math.PI / 4 + (sway * 0.015), 0, Math.PI * 2);
        ctx.fill();
      }

      // Pequeno botão lateral fechado para composição botânica natural
      if (f.temBotao && f.currentHeight > f.targetHeight * 0.65) {
        const bx = cpX + 8;
        const by = cpY - 12;
        ctx.beginPath();
        ctx.moveTo(cpX, cpY - 2);
        ctx.quadraticCurveTo(cpX + 5, cpY - 8, bx, by);
        ctx.strokeStyle = '#5e8f7b';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = f.petalColor;
        ctx.beginPath();
        ctx.ellipse(bx, by, 2.6, 4.2, 0.25, 0, Math.PI * 2);
        ctx.fill();
      }

      // Desenha a Flor se já começou a abrir
      if (f.bloomProgress > 0) {
        // Efeito elástico suave se semente for Risada
        const bounce = (sementeEscolhida && sementeEscolhida.estilo === 'risada' && f.bloomProgress < 1 && !reducedMotion)
          ? (1 + Math.sin(f.bloomProgress * Math.PI) * 0.18)
          : 1;
        const scaleFlor = f.bloomProgress * bounce;

        ctx.save();
        ctx.translate(topoX, topoY);

        // Inclinação tangencial botânica: a corola inclina organicamente na direção do caule
        if (!reducedMotion && f.tipoBotanico !== 'glicinia') {
          const dx = topoX - cpX;
          const dy = topoY - cpY;
          const anguloInclinacao = Math.atan2(dy, dx) + Math.PI / 2;
          ctx.rotate(anguloInclinacao);
        }

        // Aura nas flores-carta: pulsante + centelha orbitando se NÃO lida; serena se JÁ lida
        if (f.isCarta) {
          if (!f.cartaLida) {
            const brilhoPulse = 0.55 + 0.45 * Math.sin(timestamp * 0.004 + f.swayPhase);
            ctx.beginPath();
            ctx.arc(0, 0, (f.headRadius + 9) * scaleFlor, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 231, 163, ${0.26 * brilhoPulse})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(0, 0, (f.headRadius + 16) * scaleFlor, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(244, 169, 196, ${0.14 * brilhoPulse})`;
            ctx.fill();

            // Centelha orbitando a flor-carta ainda não aberta
            if (!reducedMotion && scaleFlor > 0.7) {
              const orbAng = timestamp * 0.0028 + f.swayPhase;
              const ox = Math.cos(orbAng) * (f.headRadius + 10);
              const oy = Math.sin(orbAng) * (f.headRadius + 10);
              ctx.fillStyle = '#fff9eb';
              ctx.beginPath();
              ctx.arc(ox, oy, 1.8, 0, Math.PI * 2);
              ctx.fill();
            }
          } else {
            // Flor-carta já aberta: aura serena lilás
            ctx.beginPath();
            ctx.arc(0, 0, (f.headRadius + 8) * scaleFlor, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(201, 184, 255, 0.14)';
            ctx.fill();
          }
        }

        // Brilho sincronizado durante o refrão
        if (brilhoRefrao > 0.02) {
          ctx.beginPath();
          ctx.arc(0, 0, (f.headRadius + 10) * scaleFlor, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 231, 163, ${0.22 * brilhoRefrao})`;
          ctx.fill();
        }

        if (f.tipoBotanico === 'glicinia') {
          // Cacho pendente de glicínia lilás/rosa (homenagem ao arco do retrato)
          for (let g = 0; g < 6; g++) {
            ctx.fillStyle = g % 2 === 0 ? '#c9b8ff' : f.petalColor;
            ctx.beginPath();
            const gx = Math.sin(g * 1.4) * (4 * scaleFlor);
            const gy = g * 4.5 * scaleFlor;
            ctx.arc(gx, gy, (5.5 - g * 0.6) * scaleFlor, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // Pétalas com degradê sedoso (núcleo rico -> ponta luminosa) + nervura central
          const anguloPasso = (Math.PI * 2) / f.petalCount;
          const raioPetala = (f.petalShape === 'fino' ? f.headRadius * 1.85 : f.headRadius * 1.45) * scaleFlor;
          const gradPetala = ctx.createRadialGradient(0, 0, 2, 0, 0, Math.max(4, raioPetala));
          gradPetala.addColorStop(0, f.centerColor);
          gradPetala.addColorStop(0.28, f.petalColor);
          gradPetala.addColorStop(1, '#fff5f8');

          for (let p = 0; p < f.petalCount; p++) {
            ctx.save();
            ctx.rotate(p * anguloPasso);
            ctx.fillStyle = gradPetala;
            ctx.beginPath();
            if (f.petalShape === 'fino') {
              ctx.ellipse(0, -f.headRadius * 0.9 * scaleFlor, f.headRadius * 0.42 * scaleFlor, f.headRadius * 0.95 * scaleFlor, 0, 0, Math.PI * 2);
            } else {
              ctx.ellipse(0, -f.headRadius * 0.7 * scaleFlor, f.headRadius * 0.65 * scaleFlor, f.headRadius * 0.75 * scaleFlor, 0, 0, Math.PI * 2);
            }
            ctx.fill();

            // Nervura central delicada para dar profundidade
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(0, -2 * scaleFlor);
            ctx.lineTo(0, -f.headRadius * (f.petalShape === 'fino' ? 1.45 : 1.1) * scaleFlor);
            ctx.stroke();

            ctx.restore();
          }

          // Segunda camada de pétalas internas se for flor dupla
          if (f.tipoBotanico === 'dupla') {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
            for (let p = 0; p < f.petalCount; p++) {
              ctx.save();
              ctx.rotate(p * anguloPasso + anguloPasso * 0.5);
              ctx.beginPath();
              ctx.ellipse(0, -f.headRadius * 0.45 * scaleFlor, f.headRadius * 0.34 * scaleFlor, f.headRadius * 0.5 * scaleFlor, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }

          // Centro da flor com ponto de brilho + sutil rim-light lunar na borda superior
          ctx.beginPath();
          ctx.arc(0, 0, f.headRadius * 0.38 * scaleFlor, 0, Math.PI * 2);
          ctx.fillStyle = f.centerColor;
          ctx.fill();

          if (scaleFlor > 0.65) {
            ctx.beginPath();
            ctx.arc(f.headRadius * 0.12 * scaleFlor, -f.headRadius * 0.14 * scaleFlor, f.headRadius * 0.16 * scaleFlor, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 250, 232, 0.36)';
            ctx.fill();
          }
        }

        if (f.isCarta && scaleFlor > 0.8) {
          ctx.fillStyle = f.cartaLida ? '#c9b8ff' : '#ffffff';
          ctx.beginPath();
          ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      ctx.restore();
    }

    // --- Elogios flutuantes do vaga-lume mensageiro / lua ---
    for (let i = textosFlutuantes.length - 1; i >= 0; i--) {
      const tf = textosFlutuantes[i];
      tf.y += tf.vy * delta;
      tf.alpha -= delta * 0.48;
      if (tf.alpha <= 0) {
        textosFlutuantes.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = tf.alpha;
      ctx.font = 'italic 18px "Cormorant Garamond", Georgia, serif';
      ctx.fillStyle = '#ffe7a3';
      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0,0,0,0.9)';
      ctx.shadowBlur = 6;
      ctx.fillText(tf.texto, tf.x, tf.y);
      ctx.restore();
    }

    rafJardimId = requestAnimationFrame(renderizarJardim);
  }

  // Eventos Tela 1
  btnPortaoSim.addEventListener('click', irParaTelaIntro);
  btnPortaoNao.addEventListener('click', ativarModoNao);

  if (btnAtalhoJardim) {
    btnAtalhoJardim.addEventListener('click', () => {
      if (playerMusica) {
        try { playerMusica.load(); } catch (e) {}
      }
      transicionarTela(telaPortao, telaSemente);
    });
  }

  btnCardQueroVer.addEventListener('click', irParaTelaIntro);
  btnCardAindaNao.addEventListener('click', mudarParaEsperar);
  btnCardVamosVer.addEventListener('click', irParaTelaIntro);
  btnCardVoltar.addEventListener('click', resetarPortao);

  // Eventos Tela 2 (Avanço calmo ou toque interativo suave)
  btnComecar.addEventListener('click', iniciarMakingOf);
  telaIntro.addEventListener('click', (e) => {
    if (e.target !== btnComecar && blocoIntroInicial.classList.contains('mini-card-oculto')) {
      proximaFraseManual();
    }
  });

  imgMascote.addEventListener('animationend', () => {
    imgMascote.classList.remove('anim-shake');
  });

  // Fallback seguro caso algum GIF ainda não tenha sido colocado na pasta
  imgMascote.addEventListener('error', () => {
    if (!imgMascote.src.includes('icone-neutro.gif')) {
      imgMascote.src = 'assets/img/icone-neutro.gif';
    }
  });

  if (imgSeloAutor) {
    imgSeloAutor.addEventListener('error', () => {
      if (!imgSeloAutor.src.includes('icone-neutro.gif')) {
        imgSeloAutor.src = 'assets/img/icone-neutro.gif';
      }
    });
  }

  if (imgContatoPresenca) {
    imgContatoPresenca.addEventListener('error', () => {
      if (!imgContatoPresenca.src.includes('icone-neutro.gif')) {
        imgContatoPresenca.src = 'assets/img/icone-neutro.gif';
      }
    });
  }

  const imgMascoteCafeEl = document.getElementById('img-mascote-cafe');
  if (imgMascoteCafeEl) {
    imgMascoteCafeEl.addEventListener('error', () => {
      if (!imgMascoteCafeEl.src.includes('icone-neutro.gif')) {
        imgMascoteCafeEl.src = 'assets/img/icone-neutro.gif';
      }
    });
  }

  // =========================================================================
  // B03: MEMORY EDITION — Persistência Versionada v1, Migração, Carta e JSON
  // =========================================================================
  const STORAGE_KEY_MEMORIA_V1 = 'jardim_mivivi_estado_v1';
  const MEMORY_SCHEMA_VERSION = 1;
  let timerSalvarMemoria = null;
  let memoriaJaRestauradaNoCanvas = false;
  let descobertasMemoria = {
    vagalumeInteracoes: 0,
    constelacoesCompletas: 0,
    easterEggCafe: false,
    luaSecreta: false,
    cartaRecordacaoLida: false
  };

  function criarEstadoMemoriaVazio() {
    return {
      schemaVersion: MEMORY_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      semente: null,
      flores: [],
      constelacoes: {
        estrelas: [],
        conexoes: [],
        coracaoAtivo: false
      },
      cartasColetadas: [],
      descobertas: {
        vagalumeInteracoes: 0,
        constelacoesCompletas: 0,
        easterEggCafe: false,
        luaSecreta: false,
        cartaRecordacaoLida: false
      }
    };
  }

  function clamp01(val, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(0, Math.min(1, n));
  }

  function sanitizarTextoCurto(val, maxLen) {
    if (typeof val !== 'string') return '';
    return val.trim().slice(0, maxLen);
  }

  function validarESanitizarEstadoMemoria(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return { valido: false, erro: 'Estrutura JSON inválida: esperado objeto de progresso.', estado: null };
    }
    const ver = Number(raw.schemaVersion);
    if (!Number.isInteger(ver) || ver < 1 || ver > MEMORY_SCHEMA_VERSION) {
      return { valido: false, erro: 'Versão de schema incompatível ou ausente.', estado: null };
    }

    const limpo = criarEstadoMemoriaVazio();
    limpo.updatedAt = (typeof raw.updatedAt === 'string' && raw.updatedAt.length <= 40)
      ? raw.updatedAt
      : new Date().toISOString();

    const sementesValidas = ['risada', 'cafe', 'abraco'];
    if (typeof raw.semente === 'string' && sementesValidas.includes(raw.semente)) {
      limpo.semente = raw.semente;
    }

    if (Array.isArray(raw.flores)) {
      const coresPadrao = /^#[0-9a-fA-F]{3,8}$/;
      const formatosValidos = ['redondo', 'fino', 'misto'];
      const tiposValidos = ['simples', 'dupla', 'espiga'];
      limpo.flores = raw.flores.slice(0, 70).map((f) => {
        if (!f || typeof f !== 'object') return null;
        return {
          xNorm: clamp01(f.xNorm, 0.5),
          targetHeight: Math.max(60, Math.min(260, Number(f.targetHeight) || 120)),
          petalCount: Math.max(4, Math.min(12, Math.round(Number(f.petalCount) || 6))),
          petalColor: (typeof f.petalColor === 'string' && coresPadrao.test(f.petalColor)) ? f.petalColor : '#f4a9c4',
          centerColor: (typeof f.centerColor === 'string' && coresPadrao.test(f.centerColor)) ? f.centerColor : '#ffe7a3',
          petalShape: formatosValidos.includes(f.petalShape) ? f.petalShape : 'redondo',
          tipoBotanico: tiposValidos.includes(f.tipoBotanico) ? f.tipoBotanico : 'simples',
          headRadius: Math.max(8, Math.min(32, Number(f.headRadius) || 16)),
          isCarta: Boolean(f.isCarta),
          cartaLida: Boolean(f.cartaLida),
          bilheteTexto: f.bilheteTexto ? sanitizarTextoCurto(f.bilheteTexto, 180) : null,
          bilheteNum: Math.max(0, Math.min(20, Math.round(Number(f.bilheteNum) || 0)))
        };
      }).filter(Boolean);
    }

    if (raw.constelacoes && typeof raw.constelacoes === 'object') {
      if (Array.isArray(raw.constelacoes.estrelas)) {
        limpo.constelacoes.estrelas = raw.constelacoes.estrelas.slice(0, 24).map((e) => {
          if (!e || typeof e !== 'object') return null;
          return {
            xNorm: clamp01(e.xNorm, 0.5),
            yNorm: clamp01(e.yNorm, 0.2),
            r: Math.max(1.2, Math.min(5, Number(e.r) || 2.5))
          };
        }).filter(Boolean);
      }
      const maxEst = limpo.constelacoes.estrelas.length;
      if (Array.isArray(raw.constelacoes.conexoes)) {
        limpo.constelacoes.conexoes = raw.constelacoes.conexoes.slice(0, 60).map((c) => {
          if (!c || typeof c !== 'object') return null;
          const a = Math.round(Number(c.a));
          const b = Math.round(Number(c.b));
          if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 0 || a >= maxEst || b >= maxEst || a === b) return null;
          return { a, b };
        }).filter(Boolean);
      }
      limpo.constelacoes.coracaoAtivo = Boolean(raw.constelacoes.coracaoAtivo);
    }

    if (Array.isArray(raw.cartasColetadas)) {
      const vistos = new Set();
      limpo.cartasColetadas = raw.cartasColetadas
        .map(s => sanitizarTextoCurto(s, 220))
        .filter(s => s.length > 0 && !vistos.has(s) && vistos.add(s))
        .slice(0, 20);
    }

    if (raw.descobertas && typeof raw.descobertas === 'object') {
      limpo.descobertas = {
        vagalumeInteracoes: Math.max(0, Math.min(999, Math.round(Number(raw.descobertas.vagalumeInteracoes) || 0))),
        constelacoesCompletas: Math.max(0, Math.min(999, Math.round(Number(raw.descobertas.constelacoesCompletas) || 0))),
        easterEggCafe: Boolean(raw.descobertas.easterEggCafe),
        luaSecreta: Boolean(raw.descobertas.luaSecreta),
        cartaRecordacaoLida: Boolean(raw.descobertas.cartaRecordacaoLida)
      };
    }

    return { valido: true, erro: null, estado: limpo };
  }

  function capturarEstadoMemoriaAtual() {
    const wRef = larguraCanvas > 0 ? larguraCanvas : 360;
    const hRef = alturaCanvas > 0 ? alturaCanvas : 640;
    const floresAtivas = flores.filter(f => !f.morrendo).slice(-70).map(f => ({
      xNorm: clamp01(f.x / wRef, 0.5),
      targetHeight: Math.round(f.targetHeight || 120),
      petalCount: f.petalCount || 6,
      petalColor: f.petalColor || '#f4a9c4',
      centerColor: f.centerColor || '#ffe7a3',
      petalShape: f.petalShape || 'redondo',
      tipoBotanico: f.tipoBotanico || 'simples',
      headRadius: Math.round(f.headRadius || 16),
      isCarta: Boolean(f.isCarta),
      cartaLida: Boolean(f.cartaLida),
      bilheteTexto: f.bilheteTexto ? sanitizarTextoCurto(f.bilheteTexto, 180) : null,
      bilheteNum: f.bilheteNum || 0
    }));

    const estrelasAtuais = estrelasUsuario.slice(-24).map(e => ({
      xNorm: clamp01(e.x / wRef, 0.5),
      yNorm: clamp01(e.y / hRef, 0.2),
      r: Number((e.r || 2.5).toFixed(2))
    }));

    const conexoesAtuais = conexoesConstelacao
      .filter(c => c.a >= 0 && c.b >= 0 && c.a < estrelasAtuais.length && c.b < estrelasAtuais.length)
      .slice(-60)
      .map(c => ({ a: c.a, b: c.b }));

    return {
      schemaVersion: MEMORY_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      semente: (sementeEscolhida && sementeEscolhida.estilo) ? sementeEscolhida.estilo : null,
      flores: floresAtivas,
      constelacoes: {
        estrelas: estrelasAtuais,
        conexoes: conexoesAtuais,
        coracaoAtivo: Boolean(constelacaoCoracaoAtiva)
      },
      cartasColetadas: Array.isArray(cartasColetadas) ? cartasColetadas.slice(0, 20) : [],
      descobertas: { ...descobertasMemoria }
    };
  }

  function salvarMemoriaAgora() {
    try {
      const snap = capturarEstadoMemoriaAtual();
      localStorage.setItem(STORAGE_KEY_MEMORIA_V1, JSON.stringify(snap));
      return snap;
    } catch (e) {
      return null;
    }
  }

  function agendarSalvarMemoria() {
    if (timerSalvarMemoria) clearTimeout(timerSalvarMemoria);
    timerSalvarMemoria = setTimeout(() => {
      timerSalvarMemoria = null;
      salvarMemoriaAgora();
    }, 180);
  }

  function carregarOuMigrarEstadoMemoria() {
    try {
      const bruto = localStorage.getItem(STORAGE_KEY_MEMORIA_V1);
      if (bruto) {
        let parsed = null;
        try { parsed = JSON.parse(bruto); } catch (err) { parsed = null; }
        const check = validarESanitizarEstadoMemoria(parsed);
        if (check.valido) {
          descobertasMemoria = { ...check.estado.descobertas };
          return check.estado;
        }
        // Dados corrompidos ou inválidos: repara o storage de forma segura sem lançar exceção
        const limpo = criarEstadoMemoriaVazio();
        try { localStorage.setItem(STORAGE_KEY_MEMORIA_V1, JSON.stringify(limpo)); } catch (err) {}
        return limpo;
      }

      // Migração segura a partir de chaves legadas (ex.: jardim_laura_cartas_lidas)
      const migrado = criarEstadoMemoriaVazio();
      const cartasLegadas = localStorage.getItem(STORAGE_KEY_CARTAS);
      if (cartasLegadas) {
        try {
          const arr = JSON.parse(cartasLegadas);
          if (Array.isArray(arr)) {
            migrado.cartasColetadas = arr
              .map(s => sanitizarTextoCurto(s, 220))
              .filter(Boolean)
              .slice(0, 20);
          }
        } catch (err) {}
      }
      localStorage.setItem(STORAGE_KEY_MEMORIA_V1, JSON.stringify(migrado));
      return migrado;
    } catch (e) {
      return criarEstadoMemoriaVazio();
    }
  }

  function aplicarEstadoMemoriaNoJardim(estado, substituirAtual) {
    if (!estado) return;
    if (estado.semente && typeof SEMENTES !== 'undefined' && SEMENTES[estado.semente]) {
      sementeEscolhida = SEMENTES[estado.semente];
    }
    if (Array.isArray(estado.cartasColetadas)) {
      if (substituirAtual) {
        cartasColetadas.length = 0;
        estado.cartasColetadas.forEach(c => cartasColetadas.push(c));
      } else {
        estado.cartasColetadas.forEach(c => {
          if (!cartasColetadas.includes(c)) cartasColetadas.push(c);
        });
      }
      try { localStorage.setItem(STORAGE_KEY_CARTAS, JSON.stringify(cartasColetadas)); } catch (e) {}
    }
    if (estado.descobertas) {
      descobertasMemoria = { ...descobertasMemoria, ...estado.descobertas };
    }

    const wRef = larguraCanvas > 0 ? larguraCanvas : 360;
    const hRef = alturaCanvas > 0 ? alturaCanvas : 640;

    if (substituirAtual) {
      flores.length = 0;
      estrelasUsuario.length = 0;
      conexoesConstelacao.length = 0;
      estrelaSelecionadaIdx = -1;
      contadorFlores = 0;
    }

    if (Array.isArray(estado.flores) && estado.flores.length > 0 && (substituirAtual || flores.length === 0)) {
      estado.flores.forEach((f) => {
        const fx = Math.max(24, Math.min(wRef - 24, f.xNorm * wRef));
        flores.push({
          x: fx,
          groundY: obterChaoY(fx),
          targetHeight: f.targetHeight,
          currentHeight: f.targetHeight,
          bloomProgress: 1,
          petalCount: f.petalCount,
          petalColor: f.petalColor,
          centerColor: f.centerColor,
          petalShape: f.petalShape,
          tipoBotanico: f.tipoBotanico,
          temBotao: false,
          headRadius: f.headRadius,
          isCarta: f.isCarta,
          cartaLida: f.cartaLida,
          bilheteTexto: f.bilheteTexto,
          bilheteNum: f.bilheteNum,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.0014 + Math.random() * 0.0008,
          swayAmplitude: 0.04 + Math.random() * 0.025,
          swayImpulse: 0,
          opacity: 1,
          morrendo: false,
          headX: fx,
          headY: obterChaoY(fx) - f.targetHeight
        });
      });
      contadorFlores = Math.max(contadorFlores, flores.length);
    }

    if (estado.constelacoes && Array.isArray(estado.constelacoes.estrelas) && (substituirAtual || estrelasUsuario.length === 0)) {
      estado.constelacoes.estrelas.forEach((e) => {
        estrelasUsuario.push({
          x: e.xNorm * wRef,
          y: e.yNorm * hRef,
          r: e.r,
          brilho: 1
        });
      });
      if (Array.isArray(estado.constelacoes.conexoes)) {
        conexoesConstelacao = estado.constelacoes.conexoes.map(c => ({ a: c.a, b: c.b, progresso: 1 }));
      }
      constelacaoCoracaoAtiva = Boolean(estado.constelacoes.coracaoAtivo);
      if (constelacaoCoracaoAtiva) progressoCoracao = 1;
    }
  }

  function restaurarEstadoMemoriaNoCanvas() {
    if (memoriaJaRestauradaNoCanvas) return;
    memoriaJaRestauradaNoCanvas = true;
    const estado = carregarOuMigrarEstadoMemoria();
    aplicarEstadoMemoriaNoJardim(estado, false);
  }

  // --- Carta Final de Recordação (Memory Edition) ---
  function abrirCartaRecordacao() {
    if (!modalCartaRecordacao) return;
    const cfg = (typeof CARTA_RECORDACAO !== 'undefined' && CARTA_RECORDACAO) ? CARTA_RECORDACAO : {
      titulo: 'Carta de Recordação',
      subtitulo: 'Um espaço guardado para voltar sempre que quiser',
      paragrafos: ['[Conteúdo configurável em js/legendas.js]'],
      assinatura: '— Jardim da MiVivi'
    };

    if (tituloCartaRecordacao) tituloCartaRecordacao.textContent = cfg.titulo || 'Carta de Recordação';
    if (subtituloCartaRecordacao) subtituloCartaRecordacao.textContent = cfg.subtitulo || '';
    if (assinaturaCartaRecordacao) assinaturaCartaRecordacao.textContent = cfg.assinatura || '';

    if (corpoCartaRecordacao) {
      corpoCartaRecordacao.textContent = '';
      const paragrafos = Array.isArray(cfg.paragrafos) ? cfg.paragrafos : [];
      paragrafos.forEach((texto) => {
        const p = document.createElement('p');
        p.className = 'paragrafo-recordacao';
        p.textContent = texto;
        corpoCartaRecordacao.appendChild(p);
      });
    }

    descobertasMemoria.cartaRecordacaoLida = true;
    agendarSalvarMemoria();

    if (resumoDescobertasRecordacao) {
      const totalCartas = Array.isArray(cartasColetadas) ? cartasColetadas.length : 0;
      const totalConexoes = conexoesConstelacao.length;
      resumoDescobertasRecordacao.textContent = `Memórias guardadas: ${contadorFlores} flores • ${totalConexoes} conexões estelares • ${totalCartas} cartas colhidas`;
    }

    modalCartaRecordacao.classList.remove('mini-card-oculto');
    modalCartaRecordacao.setAttribute('aria-hidden', 'false');
    if (btnFecharCartaRecordacao) btnFecharCartaRecordacao.focus();
  }

  function fecharCartaRecordacao() {
    if (!modalCartaRecordacao) return;
    modalCartaRecordacao.classList.add('mini-card-oculto');
    modalCartaRecordacao.setAttribute('aria-hidden', 'true');
    if (btnCartaRecordacao) btnCartaRecordacao.focus();
  }

  if (btnCartaRecordacao) btnCartaRecordacao.addEventListener('click', abrirCartaRecordacao);
  if (btnFecharCartaRecordacao) btnFecharCartaRecordacao.addEventListener('click', fecharCartaRecordacao);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalCartaRecordacao && !modalCartaRecordacao.classList.contains('mini-card-oculto')) {
      fecharCartaRecordacao();
    }
  });

  // --- Exportação e Importação Local do Progresso em JSON (Sem Dados Pessoais) ---
  function exibirFeedbackMemoria(msg) {
    if (!feedbackMemoriaJson) return;
    feedbackMemoriaJson.textContent = msg;
    feedbackMemoriaJson.classList.remove('mini-card-oculto');
  }

  function exportarMemoriaJson() {
    const snap = salvarMemoriaAgora() || capturarEstadoMemoriaAtual();
    const jsonTexto = JSON.stringify(snap, null, 2);
    try {
      const blob = new Blob([jsonTexto], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = 'jardim-mivivi-memoria.json';
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 500);
      exibirFeedbackMemoria('Progresso exportado em JSON com sucesso ✨');
    } catch (e) {
      exibirFeedbackMemoria('Não foi possível exportar o arquivo neste navegador.');
    }
    return snap;
  }

  function importarMemoriaJsonTexto(textoJson) {
    let parsed;
    try {
      parsed = JSON.parse(textoJson);
    } catch (e) {
      exibirFeedbackMemoria('Arquivo JSON inválido ou corrompido.');
      return { ok: false, erro: 'JSON malformado' };
    }

    const validacao = validarESanitizarEstadoMemoria(parsed);
    if (!validacao.valido) {
      exibirFeedbackMemoria(validacao.erro || 'Estrutura de progresso inválida.');
      return { ok: false, erro: validacao.erro };
    }

    try {
      localStorage.setItem(STORAGE_KEY_MEMORIA_V1, JSON.stringify(validacao.estado));
    } catch (e) {}

    aplicarEstadoMemoriaNoJardim(validacao.estado, true);
    if (contadorFloresFinal) {
      contadorFloresFinal.textContent = `Você fez desabrochar ${contadorFlores} flores hoje 🌸`;
    }
    exibirFeedbackMemoria(`Memória restaurada: ${validacao.estado.flores.length} flores e ${validacao.estado.constelacoes.estrelas.length} estrelas 🌸`);
    return { ok: true, estado: validacao.estado };
  }

  if (btnExportarMemoria) btnExportarMemoria.addEventListener('click', exportarMemoriaJson);
  if (btnImportarMemoria && inputImportarMemoria) {
    btnImportarMemoria.addEventListener('click', () => {
      inputImportarMemoria.value = '';
      inputImportarMemoria.click();
    });
    inputImportarMemoria.addEventListener('change', (e) => {
      const arquivo = e.target.files && e.target.files[0];
      if (!arquivo) return;
      const leitor = new FileReader();
      leitor.onload = () => importarMemoriaJsonTexto(String(leitor.result || ''));
      leitor.onerror = () => exibirFeedbackMemoria('Erro ao ler o arquivo selecionado.');
      leitor.readAsText(arquivo);
    });
  }

  // Inicializa migração/leitura segura da memória na abertura
  carregarOuMigrarEstadoMemoria();

  // Inicializa trilha vertical estilo Spotify
  montarTrilhaLegendasSpotify();

  // Inicializa o 2FA Romântico
  inicializar2FA();

  // Disponibiliza funções globalmente
  window.JardimApp = {
    transicionarTela: transicionarTela,
    setProgresso: setProgresso,
    plantarFlor: plantarFlor,
    obterSemente: () => sementeEscolhida,
    iniciarMusica: iniciarMusica,
    finalizar: finalizar,
    alternarModoContemplativo: alternarModoContemplativo,
    interagirVagalume: interagirComVagalumeMensageiro,
    acenderEstrelaConstelacao: conectarOuAcenderEstrela,
    obterMemoria: capturarEstadoMemoriaAtual,
    salvarMemoriaAgora: salvarMemoriaAgora,
    exportarMemoriaJson: exportarMemoriaJson,
    importarMemoriaJsonTexto: importarMemoriaJsonTexto,
    abrirCartaRecordacao: abrirCartaRecordacao,
    obterDiagnosticoSync: () => ({
      indiceLegendaAtiva,
      emInterludioLegenda,
      pollAtivo: Boolean(syncAudioIntervalId),
      fallbackAtivo: Boolean(relogioInternoId),
      timerPtAtivo: Boolean(timerEntradaPt),
      duracaoMusica
    })
  };
})();
