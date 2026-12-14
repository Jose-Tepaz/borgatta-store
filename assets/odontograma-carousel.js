/**
 * Carrusel de fotos de brackets pieza suelta (PRO-2367).
 * Markup: snippets/product-photo-carousel.liquid · Estilos: assets/odontograma.css
 *
 * Zoom al pasar el cursor, dentro del propio recuadro de la foto:
 *  - el punto de ampliación sigue al cursor;
 *  - la primera vez que se pasa el cursor se carga la versión grande.
 * En pantallas táctiles no hay zoom: ahí el carrusel solo se desliza.
 *
 * Miniaturas (si hay más de una foto):
 *  - al hacer clic en una, el carrusel desplaza la fila hasta esa foto;
 *  - .is-in-view marca las fotos que se ven completas (en escritorio esas
 *    miniaturas se ocultan, así la columna solo muestra las que no caben);
 *  - .is-active marca la foto que más se ve (en móvil lleva el borde azul).
 * El desplazamiento en sí es CSS (scroll-snap); aquí solo se observa.
 *
 * No toca ProductGallery ni nada de theme.js.
 */
(function () {
  'use strict';

  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function setupFrame(frame) {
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

  function setupThumbs(carousel) {
    var track = carousel.querySelector('.odo-carousel__track');
    var thumbs = carousel.querySelectorAll('.odo-carousel__thumb');
    if (!track || !thumbs.length) {
      return;
    }

    var frames = track.querySelectorAll('.odo-carousel__frame');
    var ratios = [];

    function thumbFor(index) {
      return carousel.querySelector('.odo-carousel__thumb[data-odo-index="' + index + '"]');
    }

    function markActive() {
      var best = 0;
      for (var i = 1; i < ratios.length; i++) {
        if ((ratios[i] || 0) > (ratios[best] || 0)) {
          best = i;
        }
      }
      thumbs.forEach(function (thumb) {
        var active = Number(thumb.getAttribute('data-odo-index')) === best;
        thumb.classList.toggle('is-active', active);
        if (active) {
          thumb.setAttribute('aria-current', 'true');
        } else {
          thumb.removeAttribute('aria-current');
        }
      });
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var index = Number(entry.target.getAttribute('data-odo-index'));
          ratios[index] = entry.intersectionRatio;
          var thumb = thumbFor(index);
          if (thumb) {
            thumb.classList.toggle('is-in-view', entry.intersectionRatio >= 0.98);
          }
        });
        markActive();
      }, { root: track, threshold: [0, 0.25, 0.5, 0.75, 0.98, 1] });

      frames.forEach(function (frame) {
        observer.observe(frame);
      });
    }

    // Con scroll-snap obligatorio, algunos navegadores cortan o anulan el
    // desplazamiento suave hecho por código. Se apaga el snap mientras dura y
    // se vuelve a encender al terminar (scrollend, o un tiempo de respaldo
    // donde no existe ese evento).
    var restoreTimer;

    function restoreSnap() {
      clearTimeout(restoreTimer);
      track.removeEventListener('scrollend', restoreSnap);
      track.style.scrollSnapType = '';
    }

    function scrollTrack(left) {
      if (reduceMotion.matches) {
        track.scrollTo({ left: left });
        return;
      }
      restoreSnap();
      track.style.scrollSnapType = 'none';
      track.addEventListener('scrollend', restoreSnap);
      restoreTimer = setTimeout(restoreSnap, 1000);
      track.scrollTo({ left: left, behavior: 'smooth' });
    }

    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var frame = frames[Number(thumb.getAttribute('data-odo-index'))];
        if (!frame) {
          return;
        }

        // Desplaza solo lo necesario para que la foto quede completa a la vista.
        var start = frame.offsetLeft;
        var end = start + frame.offsetWidth;
        var left = track.scrollLeft;
        if (start < left) {
          left = start;
        } else if (end > left + track.clientWidth) {
          left = end - track.clientWidth;
        }

        scrollTrack(left);
      });
    });
  }

  function init() {
    document.querySelectorAll('.odo-carousel').forEach(function (carousel) {
      if (carousel.hasAttribute('data-odo-ready')) {
        return;
      }
      carousel.setAttribute('data-odo-ready', '');

      carousel.querySelectorAll('.odo-carousel__frame').forEach(setupFrame);
      setupThumbs(carousel);
    });
  }

  init();

  // Editor de temas: la sección se vuelve a renderizar sin recargar la página.
  document.addEventListener('shopify:section:load', init);
})();
