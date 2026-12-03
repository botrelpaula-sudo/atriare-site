// ===== CONFIGURAÇÃO: coloque aqui o seu WhatsApp (55 + DDD + número, só dígitos) =====
const WHATSAPP = "5535997259009";

// Ano atual no rodapé
document.getElementById("year").textContent = new Date().getFullYear();

// Botão flutuante do WhatsApp
// (data-wa-text permite uma mensagem própria em cada botão)
document.querySelectorAll("[data-wa]").forEach(a => {
  const text = a.dataset.waText || "Olá! Vim pelo site e gostaria de um orçamento.";
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
});

// Sombra no cabeçalho ao rolar
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Menu mobile
const nav = document.getElementById("nav");
const toggle = document.getElementById("menuToggle");
toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", nav.classList.toggle("is-open")));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
}));

// Destaca no menu a seção visível
const links = [...nav.querySelectorAll("a:not(.nav__cta)")];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
links.forEach(a => {
  const href = a.getAttribute("href");
  if (!href.startsWith("#")) return; // links para outras páginas não entram no destaque
  const s = document.querySelector(href);
  if (s) spy.observe(s);
});

// Animação de entrada (ativada só aqui: se o script não carregar, o texto continua visível)
document.documentElement.classList.add("js");
const reveal = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-visible"); reveal.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));

// "Solicitar orçamento" de cada serviço já seleciona o serviço no formulário
document.querySelectorAll("[data-service]").forEach(a => a.addEventListener("click", () => {
  const select = document.getElementById("servico");
  if (select) select.value = a.dataset.service;
}));

// Link "contato.html?servico=..." já chega com o serviço marcado
const pre = { nbr: "Quadros da NBR 12.721", incorporacao: "Incorporação e Instituição de Condomínio" }[new URLSearchParams(location.search).get("servico")];
if (pre && document.getElementById("servico")) document.getElementById("servico").value = pre;

// Formulário: monta a mensagem e abre o WhatsApp
const form = document.getElementById("contactForm");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const msg = [
    "Olá! Vim pelo site.",
    `Nome: ${d.nome}`,
    d.empresa && `Empresa: ${d.empresa}`,
    `E-mail: ${d.email}`,
    `WhatsApp: ${d.telefone}`,
    `Serviço: ${d.servico}`,
    d.fase && `Fase do empreendimento: ${d.fase}`,
    d.cidade && `Cidade do empreendimento: ${d.cidade}`,
    d.mensagem && `\n${d.mensagem}`
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  document.getElementById("formStatus").textContent = "Pronto! O WhatsApp foi aberto para você concluir o envio.";
  e.target.reset();
});
