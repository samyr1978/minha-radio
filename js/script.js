// 1. COLOQUE APENAS OS NOMES EXATOS DOS ARQUIVOS AQUI
const playlist = [
  "George Michael[Not].mp3",
  "George Michael[Not].mp3",
  "George Michael[Not].mp3"
];

let indiceAtual = 0;

const player = document.getElementById("player");
const titulo = document.getElementById("titulo-atual");
const listaEl = document.getElementById("lista-musicas");
const btnStop = document.getElementById("btn-stop");

// Remove o ".mp3" (ou outra extensão) para exibir um nome limpo
function formatarNome(nomeArquivo) {
  return nomeArquivo.replace(/\.[^/.]+$/, "");
}

function carregarMusica(indice, tocarAgora = true) {
  indiceAtual = indice;
  const arquivo = playlist[indice];
  // encodeURI ajuda o GitHub Pages a ler espaços e colchetes na URL
  player.src = encodeURI(arquivo);
  titulo.textContent = formatarNome(arquivo);
  atualizarListaVisual();
  if (tocarAgora) {
    player.play();
  }
}

function atualizarListaVisual() {
  listaEl.innerHTML = "";
  playlist.forEach((arquivo, index) => {
    const item = document.createElement("li");
    item.textContent = formatarNome(arquivo);
    if (index === indiceAtual) item.classList.add("ativa");
    item.onclick = () => carregarMusica(index, true);
    listaEl.appendChild(item);
  });
}

// FUNÇÃO DO BOTÃO STOP
btnStop.addEventListener("click", () => {
  player.pause();
  player.currentTime = 0;
});

// EVENTO QUE FAZ TOCAR A PRÓXIMA AUTOMATICAMENTE
player.addEventListener("ended", () => {
  indiceAtual++;
  if (indiceAtual >= playlist.length) {
    indiceAtual = 0;
  }
  carregarMusica(indiceAtual, true);
});

// Prepara a primeira música ao abrir o site
carregarMusica(0, false);
