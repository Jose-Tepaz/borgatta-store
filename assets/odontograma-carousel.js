/**
 * Fotos de brackets pieza suelta (PRO-2367).
 * Markup: snippets/product-photo-carousel.liquid · Estilos: assets/odontograma.css
 *
 * No es un slider: nada se desliza. Cada clic o toque solo cambia qué fotos
 * se ven.
 *
 * Zoom al pasar el cursor, dentro del propio recuadro de la foto:
 *  - el punto de ampliación sigue al cursor;
 *  - la primera vez que se pasa el cursor se carga la versión grande.
 *  En pantallas táctiles no hay zoom con el cursor: al tocar una foto se abre
 *  en grande (visor a pantalla completa con X, flechas, contador y deslizar
 *  entre todas las fotos).
 *
 * Miniaturas (si hay más de una foto):
 *  - Escritorio con más de 3 fotos (modo "intercambio", clase .is-swap): la
 *    fila muestra 3 y la columna las demás. Al elegir una miniatura, la
 *    primera foto de la fila sale por la izquierda, las otras se recorren y la
 *    elegida entra por la derecha. La foto que salió pasa a ser siempre la
 *    primera miniatura.
 *  - Móvil y tablet (modo "una foto", clase .is-single): se ve una foto grande
 *    y debajo todas las miniaturas; la elegida lleva el borde azul (.is-active).
 *  - Escritorio con 1 a 3 fotos: todas a la vista, sin miniaturas.
 *
 * No toca ProductGallery ni nada de theme.js.
 */
(function () {
  'use strict';

  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  var openBox = null;

  // Visor a pantalla completa para pantallas táctiles (imita el del theme).
  function openLightbox(carousel, startIndex, opener) {
    var template = carousel.querySelector('.odo-carousel__lightbox-template');
    var frames = carousel.querySelectorAll('.odo-carousel__frame');
    if (!template || !frames.length || openBox) {
      return;
    }

    var box = template.content.firstElementChild.cloneNode(true);
    var track = box.querySelector('.odo-lightbox__track');
    var current = box.querySelector('.odo-lightbox__current');
    var smooth = reduceMotion.matches ? 'auto' : 'smooth';

    frames.forEach(function (frame, index) {
      var thumb = frame.querySelector('.odo-carousel__img');
      var slide = document.createElement('div');
      var big = document.createElement('img');
      slide.className = 'odo-lightbox__slide';
      big.src = frame.getAttribute('data-odo-zoom') || (thumb && thumb.currentSrc) || '';
      big.alt = thumb ? thumb.alt : '';
      big.draggable = false;
      if (index !== startIndex) {
        big.loading = 'lazy';
      }
      slide.appendChild(big);
      track.appendChild(slide);
    });

    var previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.appendChild(box);
    openBox = box;

    track.scrollLeft = startIndex * track.clientWidth;

    function index() {
      return Math.round(track.scrollLeft / track.clientWidth);
    }

    function go(delta) {
      var target = Math.max(0, Math.min(frames.length - 1, index() + delta));
      track.scrollTo({ left: target * track.clientWidth, behavior: smooth });
    }

    function close() {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = previousOverflow;
      box.remove();
      openBox = null;
      if (opener && opener.focus) {
        opener.focus({ preventScroll: true });
      }
    }

    function onKey(event) {
      if (event.key === 'Escape') {
        close();
      } else if (event.key === 'ArrowLeft') {
        go(-1);
      } else if (event.key === 'ArrowRight') {
        go(1);
      } else if (event.key === 'Tab') {
        // El foco se queda dentro del visor.
        var buttons = box.querySelectorAll('button');
        var first = buttons[0];
        var last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    track.addEventListener('scroll', function () {
      if (current) {
        current.textContent = index() + 1;
      }
    }, { passive: true });

    box.querySelector('.odo-lightbox__close').addEventListener('click', close);
    var prev = box.querySelector('.odo-lightbox__prev');
    var next = box.querySelector('.odo-lightbox__next');
    if (prev) {
      prev.addEventListener('click', function () { go(-1); });
    }
    if (next) {
      next.addEventListener('click', function () { go(1); });
    }

    if (current) {
      current.textContent = startIndex + 1;
    }
    document.addEventListener('keydown', onKey);
    box.querySelector('.odo-lightbox__close').focus({ preventScroll: true });
  }

  function setupFrame(frame) {
    var img = frame.querySelector('.odo-carousel__img');
    if (!img) {
      return;
    }

    frame.addEventListener('click', function () {
      if (canHover.matches) {
        return;
      }
      var carousel = frame.closest('.odo-carousel');
      if (carousel) {
        openLightbox(carousel, Number(frame.getAttribute('data-odo-index')) || 0, frame);
      }
    });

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
    var frames = carousel.querySelectorAll('.odo-carousel__frame');
    var thumbs = carousel.querySelectorAll('.odo-carousel__thumb');
    if (!track || frames.length < 2 || !thumbs.length) {
      return;
    }

    var isMany = carousel.getAttribute('data-odo-layout') === 'many';
    var desktop = window.matchMedia('(min-width: 1000px)');
    var mode = 'none';

    // "shown": fotos a la vista (de izquierda a derecha). "side": fotos de la
    // columna (de arriba abajo). Los números son el data-odo-index de cada foto.
    var shown = [];
    var side = [];

    function indexOf(el) {
      return Number(el.getAttribute('data-odo-index'));
    }

    function thumbFor(index) {
      return carousel.querySelector('.odo-carousel__thumb[data-odo-index="' + index + '"]');
    }

    function render() {
      frames.forEach(function (frame) {
        var pos = shown.indexOf(indexOf(frame));
        frame.classList.toggle('is-shown', pos > -1);
        frame.style.order = pos > -1 ? pos : '';
      });

      thumbs.forEach(function (thumb) {
        var index = indexOf(thumb);
        var pos = side.indexOf(index);
        var active = mode === 'single' && shown[0] === index;
        thumb.classList.toggle('is-side', pos > -1);
        thumb.style.order = pos > -1 ? pos : '';
        thumb.classList.toggle('is-active', active);
        if (active) {
          thumb.setAttribute('aria-current', 'true');
        } else {
          thumb.removeAttribute('aria-current');
        }
      });
    }

    function syncMode() {
      var previous = mode;
      mode = desktop.matches ? (isMany ? 'swap' : 'none') : 'single';

      carousel.classList.toggle('is-swap', mode === 'swap');
      carousel.classList.toggle('is-single', mode === 'single');

      if (mode === previous) {
        return;
      }

      shown = [];
      side = [];
      if (mode === 'swap') {
        shown = [0, 1, 2];
        for (var i = 3; i < frames.length; i++) {
          side.push(i);
        }
      } else if (mode === 'single') {
        shown = [0];
      }
      render();
    }

    // Anima el recorrido: las fotos que se quedan se mueven desde su lugar
    // anterior y la que entra llega desde la derecha.
    function slideIn(before) {
      if (reduceMotion.matches) {
        return;
      }
      var entering = shown[shown.length - 1];
      var step = frames[shown[0]].getBoundingClientRect().width +
        parseFloat(window.getComputedStyle(track).columnGap || 0);

      shown.forEach(function (i) {
        var frame = frames[i];
        var dx = i === entering ? step : before[i] - frame.getBoundingClientRect().left;
        frame.style.transition = 'none';
        frame.style.transform = 'translateX(' + dx + 'px)';
        frame.style.opacity = i === entering ? '0' : '';
      });

      track.getBoundingClientRect(); // fuerza el reflujo antes de animar
      shown.forEach(function (i) {
        var frame = frames[i];
        frame.style.transition = 'transform .3s ease, opacity .3s ease';
        frame.style.transform = '';
        frame.style.opacity = '';
      });
      window.setTimeout(function () {
        shown.forEach(function (i) {
          frames[i].style.transition = '';
        });
      }, 350);
    }

    // La foto que sale se desliza hacia la izquierda y se achica hasta caer
    // en la primera miniatura.
    function flyToThumb(from, source, target) {
      if (reduceMotion.matches || !source || !target) {
        return;
      }
      var to = target.getBoundingClientRect();
      var ghost = document.createElement('img');
      ghost.src = source.currentSrc || source.src;
      ghost.alt = '';
      ghost.setAttribute('aria-hidden', 'true');
      ghost.style.cssText = 'position:fixed;z-index:50;margin:0;pointer-events:none;object-fit:cover;' +
        'left:' + from.left + 'px;top:' + from.top + 'px;width:' + from.width + 'px;height:' + from.height + 'px;' +
        'transition:left .3s ease,top .3s ease,width .3s ease,height .3s ease,opacity .3s ease;';
      target.style.opacity = '0';
      document.body.appendChild(ghost);

      ghost.getBoundingClientRect(); // fuerza el reflujo antes de animar
      ghost.style.left = to.left + 'px';
      ghost.style.top = to.top + 'px';
      ghost.style.width = to.width + 'px';
      ghost.style.height = to.height + 'px';

      window.setTimeout(function () {
        target.style.opacity = '';
        ghost.remove();
      }, 330);
    }

    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var index = indexOf(thumb);

        if (mode === 'single') {
          shown = [index];
          render();
          return;
        }

        if (mode === 'swap') {
          // La primera foto de la fila sale por la izquierda, las otras se
          // recorren y la elegida entra por la derecha. La que salió pasa a
          // ser la primera miniatura y las demás bajan un lugar.
          var before = {};
          shown.forEach(function (i) {
            before[i] = frames[i].getBoundingClientRect().left;
          });
          var outgoing = shown[0];
          var outgoingImg = frames[outgoing].querySelector('.odo-carousel__img');
          var outgoingRect = outgoingImg.getBoundingClientRect();
          shown = shown.slice(1).concat(index);
          side = [outgoing].concat(side.filter(function (i) {
            return i !== index;
          }));
          render();
          slideIn(before);
          flyToThumb(outgoingRect, outgoingImg, thumbFor(outgoing));
          // La miniatura pulsada se oculta; el foco pasa a la primera.
          var replacement = thumbFor(outgoing);
          if (replacement) {
            replacement.focus();
          }
        }
      });
    });

    syncMode();
    if (desktop.addEventListener) {
      desktop.addEventListener('change', syncMode);
    } else if (desktop.addListener) {
      desktop.addListener(syncMode);
    }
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
