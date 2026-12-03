const botao = document.getElementById('dar');
const mao = document.getElementById('mao');

function mostrarCartas(abertas) {
  mao.hidden = !abertas;
  botao.setAttribute('aria-expanded', String(abertas));
  botao.textContent = abertas ? 'Recolher as cartas' : 'Dar as cartas';
}

let abertas = false;
try {
  abertas = sessionStorage.getItem('cartas-dadas') === 'sim';
} catch {
  // Alguns navegadores bloqueiam o armazenamento ao abrir o HTML direto.
}

mostrarCartas(abertas);
botao.hidden = false;

botao.addEventListener('click', () => {
  abertas = mao.hidden;
  mao.classList.toggle('revelando', abertas);
  mostrarCartas(abertas);

  try {
    sessionStorage.setItem('cartas-dadas', abertas ? 'sim' : 'nao');
  } catch {
    // As cartas funcionam mesmo sem guardar o estado.
  }
});
