// Pegamos as referências das seções e da barra de navegação
const navbar = document.getElementById("navbar");
const section1 = document.getElementById("section1");
const section2 = document.getElementById("section2");
const section3 = document.getElementById("section3");

// Função que detecta a posição do scroll
window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY; // Posição do scroll na página

  // Detectar se estamos na seção 1
  if (scrollPosition < section2.offsetTop) {
    navbar.style.backgroundColor = "#f9a322";
  }
  // Detectar se estamos na seção 2
  else if (
    scrollPosition >= section2.offsetTop &&
    scrollPosition < section3.offsetTop
  ) {
    navbar.style.backgroundColor = "#89469d";
  }
  // Detectar se estamos na seção 3
  else if (scrollPosition >= section3.offsetTop) {
    navbar.style.backgroundColor = "#f9a322";
  }
});

function scrollToId(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}

// Frutas dinâmicas - executa ao carregar a página
document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("frutas-bg");
  // Bananas
  [
    [1, 3], // linha 1, 3 bananas
    [2, 3],
    [3, 2],
    [4, 3],
  ].forEach(([linha, qtd]) => {
    for (let i = 1; i <= qtd; i++) {
      const img = document.createElement("img");
      img.src = "img/banana.png";
      img.className = `frutas banana bnn-${linha}x${i}`;
      container.appendChild(img);
    }
  });
  // Açai
  [
    [1, 3],
    [2, 2],
    [3, 3],
    [4, 3],
  ].forEach(([linha, qtd]) => {
    for (let i = 1; i <= qtd; i++) {
      const img = document.createElement("img");
      img.src = "img/fruta-acai.png";
      img.className = `frutas acai acai-${linha}x${i}`;
      container.appendChild(img);
    }
  });
  // Morango
  [
    [1, 3],
    [2, 2],
    [3, 3],
    [4, 3],
  ].forEach(([linha, qtd]) => {
    for (let i = 1; i <= qtd; i++) {
      const img = document.createElement("img");
      img.src = "img/morango.png";
      img.className = `frutas morango morango-${linha}x${i}`;
      container.appendChild(img);
    }
  });
});
