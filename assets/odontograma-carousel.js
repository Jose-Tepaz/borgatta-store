/**
 * Carrusel de fotos de brackets pieza suelta (PRO-2367).
 * Markup: snippets/product-photo-carousel.liquid · Estilos: assets/odontograma.css
 *
 * Solo hace el zoom al pasar el cursor, dentro del propio recuadro de la foto:
 *  - el punto de ampliación sigue al cursor;
 *  - la primera vez que se pasa el cursor se carga la versión grande.
 * El scroll horizontal del carrusel es CSS puro (scroll-snap).
 *
 * No toca ProductGallery ni nada de theme.js. En pantallas táctiles no hace
 * nada: ahí el carrusel solo se desliza.
 */
(function () {
  'use strict';

  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)');

  function setupFrame(frame) {
    if (frame.hasAttribute('data-odo-ready')) {
      return;
    }
    frame.setAttribute('data-odo-ready', '');

    var img = frame.querySelector('.odo-carousel__img');
    if (!img) {
      return;
    }

    var swapped = false;

    frame.addEventListener('mouseenter', function () {
      var large = frame.getAttribute('data-odo-zoom');
      if (!canHover.matches || swapped || !large) {
        return;
      }
      swapped = true;

      // Se precarga aparte para no dejar la foto en blanco mientras baja.
      var loader = new Image();
      loader.onload = function () {
        img.removeAttribute('srcset');
        img.removeAttribute('sizes');
        img.src = large;
      };
      loader.src = large;
    });

    frame.addEventListener('mousemove', function (event) {
      if (!canHover.matches) {
        return;
      }
      var rect = frame.getBoundingClientRect();
      var x = ((event.clientX - rect.left) / rect.width) * 100;
      var y = ((event.clientY - rect.top) / rect.height) * 100;
      img.style.transformOrigin = x + '% ' + y + '%';
    });

    frame.addEventListener('mouseleave', function () {
      img.style.transformOrigin = '';
    });
  }

  function init() {
    document.querySelectorAll('.odo-carousel__frame').forEach(setupFrame);
  }

  init();

  // Editor de temas: la sección se vuelve a renderizar sin recargar la página.
  document.addEventListener('shopify:section:load', init);
})();
