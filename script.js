document.documentElement.classList.add("js"); // só esconde as seções se o JS estiver funcionando

/* ===== 1. DADOS (edite aqui) ===== */
const habilidades = [
  { nome: "HTML", nivel: 45, texto: "Estruturo páginas com tags semânticas como header, main, section e footer." },
  { nome: "CSS", nivel: 40, texto: "Estilizo layouts responsivos com Flexbox, Grid e variáveis de cor." },
  { nome: "JavaScript", nivel: 45, texto: "Crio interação: eventos, validação de formulários e manipulação do DOM." },
  { nome: "Python", nivel: 60, texto: "Uso Python para praticar lógica e resolver exercícios com variáveis, listas, funções e estruturas de repetição." },
  { nome: "Git e GitHub", nivel: 40, texto: "Versiono meus códigos e publico meus projetos no GitHub." },
  { nome: "Lógica de programação", nivel: 55, texto: "Resolvo problemas com condicionais, laços e funções." },
];

// Troque pelos seus projetos reais; "link" é o endereço do repositório.
const projetos = [
  { titulo: "Super Trunfo", desc: "Um jogo de Cartas, em que cidades disputam entre si para descobrir qual é a melhor para viver!.", tags: ["Python"], link: "https://github.com/DeniverDehuel/Super-Trunfo-em-Python" },
  { titulo: "Exercicios em JS", desc: "Exercícios em JavaScript aprendidos no curso Jovem Tech ", tags: ["JavaScript"], link: "https://github.com/DeniverDehuel/ModuloJsLogicaJT" },
  { titulo: "Calculadora", desc: "Operações básicas com Python", tags: ["Python"], link: "https://github.com/DeniverDehuel/Calculadora-em-python" },
  { titulo: "Par ou ímpar", desc: "Um jogo de Par ou ímpar em que praticamos estruturas de repetição.", tags: ["Python"], link: "https://github.com/DeniverDehuel/Jogo-de-Par-ou-mpar" },
  { titulo: "Calculadora de IMC", desc: "Calcula o Índice de Massa Corporal a partir do peso e da altura e mostra a classificação.", tags: ["Html, CSS, JavaScript"], link: "https://github.com/DeniverDehuel/Calculadora-IMC" },
  { titulo: "Landing Page Zé Peixe", desc: "Landing page feita em squad para homenagear a José Martins Ribeiro Nunes (Zé Peixe), histórico prático do Rio Sergipe e patrimônio cultural de Aracaju.", tags: ["Html, CSS "], link: "https://github.com/marcusjrofc/ze-peixe-web" },
];

/* ===== 2. MENU MOBILE ===== */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const aberto = nav.classList.toggle("aberto");
  menuBtn.setAttribute("aria-expanded", aberto);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("aberto");
  menuBtn.setAttribute("aria-expanded", "false");
}));

/* ===== 3. EFEITO DE DIGITAÇÃO ===== */
const frases = ["Desenvolvedor Full-Stack.", "Desenvolvedor Júnior.", "Criador de Interfaces e Soluções."];
const alvo = document.getElementById("digitando");
let f = 0, c = 0, apagando = false;
function digitar() {
  const frase = frases[f];
  c += apagando ? -1 : 1;
  alvo.textContent = frase.slice(0, c);
  let espera = apagando ? 40 : 90;
  if (!apagando && c === frase.length) { apagando = true; espera = 1400; }
  else if (apagando && c === 0) { apagando = false; f = (f + 1) % frases.length; espera = 400; }
  setTimeout(digitar, espera);
}
digitar();

/* ===== 4. HABILIDADES ===== */
const chips = document.getElementById("chips");
const texto = document.getElementById("detalheTexto");
const barra = document.getElementById("barra");
const nivel = document.getElementById("nivel");

function selecionar(h, botao) {
  chips.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", "false"));
  botao.setAttribute("aria-pressed", "true");
  texto.textContent = h.texto;
  barra.style.width = h.nivel + "%"; // o CSS anima a mudança de largura
  nivel.textContent = `Nível de confiança: ${h.nivel}%`;
}
habilidades.forEach((h, i) => {
  const b = document.createElement("button");
  b.className = "chip";
  b.textContent = h.nome;
  b.setAttribute("aria-pressed", "false");
  b.addEventListener("click", () => selecionar(h, b));
  chips.appendChild(b);
  if (i === 0) selecionar(h, b); // já abre com a primeira selecionada
});

/* ===== 5. PROJETOS COM FILTRO ===== */
const filtros = document.getElementById("filtros");
const cards = document.getElementById("cards");

function mostrarProjetos(tag) {
  const lista = tag === "Todos" ? projetos : projetos.filter(p => p.tags.includes(tag));
  cards.innerHTML = "";
  lista.forEach(p => {
    const card = document.createElement("article");
    card.className = "card";
    const h3 = document.createElement("h3"); h3.textContent = p.titulo;
    const desc = document.createElement("p"); desc.textContent = p.desc;
    const tags = document.createElement("div"); tags.className = "tags";
    p.tags.forEach(t => { const s = document.createElement("span"); s.textContent = t; tags.appendChild(s); });
    const a = document.createElement("a");
    a.href = p.link; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Ver no GitHub";
    card.append(h3, desc, tags, a);
    cards.appendChild(card);
  });
}
["Todos", ...new Set(projetos.flatMap(p => p.tags))].forEach(tag => {
  const b = document.createElement("button");
  b.className = "filtro";
  b.textContent = tag;
  b.setAttribute("aria-pressed", tag === "Todos");
  b.addEventListener("click", () => {
    filtros.querySelectorAll(".filtro").forEach(x => x.setAttribute("aria-pressed", "false"));
    b.setAttribute("aria-pressed", "true");
    mostrarProjetos(tag);
  });
  filtros.appendChild(b);
});
mostrarProjetos("Todos");

/* ===== 6. FORMULÁRIO COM VALIDAÇÃO ===== */
const form = document.getElementById("form");
const ok = document.getElementById("ok");

function erro(campo, msg) {
  document.querySelector(`[data-erro="${campo}"]`).textContent = msg;
  form.elements[campo].classList.toggle("invalido", Boolean(msg));
  return !msg;
}
form.addEventListener("submit", e => {
  e.preventDefault(); // impede a página de recarregar
  ok.textContent = "";
  const nome = form.nome.value.trim();
  const email = form.email.value.trim();
  const msg = form.msg.value.trim();
  const v1 = erro("nome", nome.length < 2 ? "Digite seu nome." : "");
  const v2 = erro("email", /^\S+@\S+\.\S+$/.test(email) ? "" : "Digite um e-mail válido, como nome@email.com.");
  const v3 = erro("msg", msg.length < 10 ? "Escreva pelo menos 10 caracteres." : "");
    if (v1 && v2 && v3) {
    const botao = form.querySelector("button[type=submit]");
    botao.disabled = true;
    botao.textContent = "Enviando...";
    fetch("https://formspree.io/f/mnpvadnd", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ name: nome, email: email, message: msg })
    })
      .then(r => {
        if (!r.ok) throw new Error("falha");
        ok.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
        form.reset();
      })
      .catch(() => { ok.textContent = "Não foi possível enviar agora. Tente pelo LinkedIn ou GitHub."; })
      .finally(() => { botao.disabled = false; botao.textContent = "Enviar mensagem"; });
  }
});

/* ===== 7. ANIMAÇÃO AO ROLAR E MENU ATIVO (IntersectionObserver) ===== */
const aparecer = new IntersectionObserver(entradas => {
  entradas.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visivel"); aparecer.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => aparecer.observe(el));

const links = [...nav.querySelectorAll("a")];
const secoes = links.map(a => document.querySelector(a.getAttribute("href")));
const ativo = new IntersectionObserver(entradas => {
  entradas.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle("ativo", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
secoes.forEach(s => s && ativo.observe(s));

document.getElementById("ano").textContent = new Date().getFullYear();

/* ===== 8. VÍDEO DE FUNDO: garante que ele toque ===== */
const bgVideo = document.querySelector(".bg-video");
if (bgVideo) {
  bgVideo.muted = true; // autoplay só é permitido sem som
  const tocar = () => bgVideo.play().catch(() => {
    // se o navegador bloquear, tenta de novo no primeiro clique
    document.addEventListener("click", () => bgVideo.play(), { once: true });
  });
  tocar();
}