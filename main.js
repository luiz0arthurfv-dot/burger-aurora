// Burger Aurora — comportamento básico do front-end (Fase 19)
// Por enquanto cobre apenas o toggle do menu mobile.
// Novas interações (carrinho, reserva) entram nas próximas fases.

document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.navbar__toggle');
  var links = document.querySelector('.navbar__links');

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('navbar__links--open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }
});
