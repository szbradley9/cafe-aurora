// Café Aurora — interações
// Menu mobile, header com sombra, reveal ao rolar e validação do formulário.

/* ---------- 0. Utilidades ---------- */

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

/* ---------- 1. Menu mobile ---------- */

const menuToggle = $(".menu-toggle");
const nav = $("#menu");

function setMenu(open) {
  if (!menuToggle || !nav) return;
  nav.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

menuToggle?.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

// Fecha ao clicar em qualquer link do menu
$$(".nav__link, .nav__cta").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Fecha com Escape e devolve o foco ao botão
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (menuToggle?.getAttribute("aria-expanded") !== "true") return;
  setMenu(false);
  menuToggle.focus();
});

// Ao voltar para o desktop, garante estado fechado
window.matchMedia("(min-width: 780px)").addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});

/* ---------- 2. Header com sombra ao rolar ---------- */

const header = $("#header");

function updateHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 8);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

/* ---------- 3. Validação do formulário ---------- */

const form = $("#contact-form");
const successPanel = $("#form-success");
const resetButton = $("#form-reset");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const rules = {
  nome: {
    validate: (value) => value.trim().length >= 2,
    message: "Informe seu nome (mínimo 2 caracteres).",
  },
  email: {
    validate: (value) => emailRegex.test(value.trim()),
    message: "Informe um e-mail válido, ex.: nome@dominio.com.",
  },
  mensagem: {
    validate: (value) => value.trim().length >= 10,
    message: "Escreva pelo menos 10 caracteres.",
  },
};

function validateField(input) {
  const rule = rules[input.name];
  if (!rule) return true;

  const valid = rule.validate(input.value);
  const error = $(`#${input.id}-error`);

  input.classList.toggle("is-invalid", !valid);
  input.setAttribute("aria-invalid", String(!valid));
  if (error) error.textContent = valid ? "" : rule.message;

  return valid;
}

const inputs = form ? $$(".form__input", form) : [];

inputs.forEach((input) => {
  // Só valida depois que o usuário saiu do campo pela primeira vez
  input.addEventListener("blur", () => validateField(input));

  // Corrige o erro em tempo real depois de já ter sido exibido
  input.addEventListener("input", () => {
    if (input.classList.contains("is-invalid")) validateField(input);
  });
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const results = inputs.map((input) => ({ input, valid: validateField(input) }));
  const firstInvalid = results.find((result) => !result.valid);

  if (firstInvalid) {
    firstInvalid.input.focus();
    return;
  }

  // Sem back-end neste projeto: simulamos o envio com sucesso imediato.
  form.hidden = true;
  if (successPanel) {
    successPanel.hidden = false;
    successPanel.querySelector("h3")?.setAttribute("tabindex", "-1");
    successPanel.querySelector("h3")?.focus();
  }
  form.reset();
  inputs.forEach((input) => {
    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
  });
});

resetButton?.addEventListener("click", () => {
  if (successPanel) successPanel.hidden = true;
  if (form) {
    form.hidden = false;
    inputs[0]?.focus();
  }
});

/* ---------- 4. Ano no rodapé ---------- */

const year = $("#ano");
if (year) year.textContent = String(new Date().getFullYear());
