// 1. COLOQUE APENAS O ID (AS 11 LETRAS DEPOIS DE "v=") DE CADA VÍDEO
const catalogo = [
  {
    banda: "AC-DC",
    musicas: [
      { arquivo: "Back In Black.mp3", thumb: "Back In Black.jpg", youtubeId: "pAgnJDJN4VA" },
      { arquivo: "Highway to Hell.mp3", thumb: "Highway to Hell.jpg", youtubeId: "gEPmA3USJdI" },
      { arquivo: "Thunderstruck.mp3", thumb: "Thunderstruck.jpg", youtubeId: "v2AC41dglnM" }
    ]
  },
  {
    banda: "Aerosmith",
    musicas: [
      { arquivo: "I Don't Want To Miss A Thing.mp3", thumb: "I Don't Want To Miss A Thing.jpg", youtubeId: "JkK8g6FMEXE" },
      { arquivo: "Amazing.mp3", thumb: "Amazing.jpg", youtubeId: "zSmOvYzSeaQ" },
      { arquivo: "Dream On.mp3", thumb: "Dream On.jpg", youtubeId: "iJDtukGW79Y" },
      { arquivo: "Crazy.mp3", thumb: "Crazy.jpg", youtubeId: "rJpXr3w2bew" }
    ]
  }
];

const playlist = [];
catalogo.forEach(grupo => {
  grupo.musicas.forEach(item => {
    playlist.push({
      banda: grupo.banda,
      arquivo: item.arquivo,
      caminho: `musicas/${grupo.banda}/${item.arquivo}`,
      caminhoThumb: item.thumb ? `musicas/${grupo.banda}/${item.thumb}` : "",
      youtubeId: item.youtubeId || ""
    });
  });
});

let indiceAtual = 0;

const wallpaper = document.getElementById("wallpaper");
const player = document.getElementById("player");
const titulo = document.getElementById("titulo-atual");
const listaEl = document.getElementById("lista-musicas");
const btnPause = document.getElementById("btn-pause");
const btnStop = document.getElementById("btn-stop");

// Elementos da janela do YouTube
const ytContainer = document.getElementById("youtube-container");
const ytTitulo = document.getElementById("youtube-titulo");
const ytFrame = document.getElementById("youtube-frame");
const btnFecharYt = document.getElementById("fechar-yt");

function formatarNome(nomeArquivo) {
  return nomeArquivo.replace(/\.[^/.]+$/, "");
}

// Monta o endereço oficial de embed sem risco de corte
function montarUrlEmbed(id) {
  const dominio = ["https://www", "youtube", "com"].join(".");
  return `${dominio}/embed/${id}?autoplay=1&rel=0`;
}

function abrirVideoYoutube(item) {
  if (!item.youtubeId) {
    alert("ID do vídeo não configurado para esta música.");
    return;
  }

  player.pause();

  ytTitulo.textContent = `${item.banda} - ${formatarNome(item.arquivo)}`;
  ytFrame.src = montarUrlEmbed(item.youtubeId);
  ytContainer.classList.remove("oculto");
  ytContainer.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function fecharVideoYoutube() {
  ytFrame.src = "";
  ytContainer.classList.add("oculto");
}

btnFecharYt.addEventListener("click", fecharVideoYoutube);

function carregarMusica(indice, tocarAgora = true) {
  indiceAtual = indice;
  const itemAtual = playlist[indice];

  if (tocarAgora) {
    fecharVideoYoutube();
  }

  player.src = encodeURI(itemAtual.caminho);
  titulo.textContent = `${itemAtual.banda} - ${formatarNome(itemAtual.arquivo)}`;

  if (itemAtual.caminhoThumb) {
    wallpaper.src = encodeURI(itemAtual.caminhoThumb);
    wallpaper.onload = () => wallpaper.classList.add("visivel");
    wallpaper.onerror = () => {
      console.error("Imagem não encontrada no caminho:", itemAtual.caminhoThumb);
      wallpaper.classList.remove("visivel");
    };
  } else {
    wallpaper.classList.remove("visivel");
  }

  atualizarListaVisual();

  if (tocarAgora) {
    player.play();
  }
}

function atualizarListaVisual() {
  listaEl.innerHTML = "";
  let bandaAnterior = "";

  playlist.forEach((item, index) => {
    if (item.banda !== bandaAnterior) {
      const headerBanda = document.createElement("li");
      headerBanda.textContent = item.banda;
      headerBanda.classList.add("nome-banda");
      listaEl.appendChild(headerBanda);
      bandaAnterior = item.banda;
    }

    const liMusica = document.createElement("li");
    liMusica.classList.add("musica");
    if (index === indiceAtual) liMusica.classList.add("ativa");

    const spanNome = document.createElement("span");
    spanNome.textContent = formatarNome(item.arquivo);
    liMusica.appendChild(spanNome);

    if (item.youtubeId) {
      const btnYt = document.createElement("button");
      btnYt.type = "button";
      btnYt.textContent = "▶ Vídeo";
      btnYt.classList.add("link-yt");
      btnYt.onclick = (e) => {
        e.stopPropagation();
        abrirVideoYoutube(item);
      };
      liMusica.appendChild(btnYt);
    }

    liMusica.onclick = () => carregarMusica(index, true);
    listaEl.appendChild(liMusica);
  });
}

// Botão de Pausar / Continuar
btnPause.addEventListener("click", () => {
  if (player.paused) {
    fecharVideoYoutube();
    player.play();
  } else {
    player.pause();
  }
});

// Mantém o texto do botão sincronizado mesmo se pausar pela barra nativa do áudio
player.addEventListener("play", () => {
  btnPause.textContent = "⏸ Pausar";
});

player.addEventListener("pause", () => {
  btnPause.textContent = "▶ Continuar";
});

// Botão de Stop
btnStop.addEventListener("click", () => {
  player.pause();
  player.currentTime = 0;
  btnPause.textContent = "▶ Tocar";
});

// Toca a próxima música automaticamente ao terminar
player.addEventListener("ended", () => {
  indiceAtual++;
  if (indiceAtual >= playlist.length) {
    indiceAtual = 0;
  }
  carregarMusica(indiceAtual, true);
});

if (playlist.length > 0) {
  carregarMusica(0, false);
  btnPause.textContent = "▶ Tocar";
}
