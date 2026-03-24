let atual = 0;
const telas = document.querySelectorAll(".tela");

function mostrarTela(index) {
  telas.forEach((tela) => tela.classList.remove("ativa"));
  telas[index].classList.add("ativa");
}

function proxima() {
  atual = (atual + 1) % telas.length;
  mostrarTela(atual);
}

function anterior() {
  atual = (atual - 1 + telas.length) % telas.length;
  mostrarTela(atual);
}



function enviarWhatsApp(event){
event.preventDefault()

const nome = document.getElementById('nome').value;
const mensagem = document.getElementById('mensagem').value;
const telefone = '5547991809844'

const texto = `Olá! Me chamo ${nome}, ${mensagem}`
const mensagemFormatada = encodeURIComponent(texto)

const url = `https://wa.me/${telefone}?text=${mensagemFormatada}`

window.open(url, '_blank')
}










