/**
 * Fotos de brackets pieza suelta (PRO-2367).
 * Markup: snippets/product-photo-carousel.liquid · Estilos: assets/odontograma.css
 *
 * No es un slider con arrastre: cada clic o toque cambia qué fotos se ven.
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
 *    elegida entra por la derecha. Las miniaturas son fijas y la elegida lleva
 *    borde azul. Cada miniatura posterior corre la fila un lugar (o más) hacia
 *    la izquierda; tocar la elegida la quita y la fila vuelve a las 3 primeras
 *    fotos. Animación corta: al avanzar va hacia la izquierda y al regresar hacia la derecha (sin ella si el sistema pide reducir movimiento).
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
        var buttons = box.querySelectorAll('button:not(:disabled)');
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

    var prev = box.querySelector('.odo-lightbox__prev');
    var next = box.querySelector('.odo-lightbox__next');

    // En la primera y la última foto, la flecha correspondiente queda deshabilitada.
    function sync() {
      var i = index();
      if (current) {
        current.textContent = i + 1;
      }
      if (prev) {
        prev.disabled = i <= 0;
      }
      if (next) {
        next.disabled = i >= frames.length - 1;
      }
    }

    track.addEventListener('scroll', sync, { passive: true });

    box.querySelector('.odo-lightbox__close').addEventListener('click', close);
    if (prev) {
      prev.addEventListener('click', function () { go(-1); });
    }
    if (next) {
      next.addEventListener('click', function () { go(1); });
    }

    sync();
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
    // "marked": la miniatura elegida en escritorio (con borde azul), o null si
    // ninguna. La fila siempre muestra 3 fotos seguidas que terminan en la
    // elegida (sin elegir, las 3 primeras).
    var shown = [];
    var side = [];
    var marked = null;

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
        // Una foto grande (móvil): la que se ve. Escritorio: solo la última elegida.
        var active = mode === 'single' ? shown[0] === index : mode === 'swap' && marked === index;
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
      marked = null;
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

    // Corre la fila "steps" lugares hacia la izquierda: las fotos que salen se
    // van hacia la izquierda y se desvanecen, las que se quedan se corren y las
    // nuevas entran por la derecha. Las miniaturas no se mueven.
    var SLIDE_MS = 350;

    function slideBy(before, oldShown, steps) {
      if (reduceMotion.matches) {
        return;
      }
      var trackLeft = track.getBoundingClientRect().left;
      var width = frames[shown[0]].getBoundingClientRect().width;
      var distance = steps * (width + parseFloat(window.getComputedStyle(track).columnGap || 0));
      var ease = 'transform ' + SLIDE_MS + 'ms ease, opacity ' + SLIDE_MS + 'ms ease';

      var ghosts = oldShown.filter(function (i) {
        return shown.indexOf(i) === -1;
      }).map(function (i) {
        var ghost = frames[i].cloneNode(true);
        ghost.removeAttribute('data-odo-index');
        ghost.setAttribute('aria-hidden', 'true');
        ghost.classList.remove('is-shown');
        ghost.style.cssText = 'position:absolute;top:0;display:block;pointer-events:none;' +
          'width:' + width + 'px;left:' + (before[i] - trackLeft) + 'px;transition:' + ease + ';';
        track.appendChild(ghost);
        return ghost;
      });

      shown.forEach(function (i) {
        var frame = frames[i];
        var entering = oldShown.indexOf(i) === -1;
        var dx = entering ? distance : before[i] - frame.getBoundingClientRect().left;
        frame.style.transition = 'none';
        frame.style.transform = 'translateX(' + dx + 'px)';
        frame.style.opacity = entering ? '0' : '';
      });

      track.getBoundingClientRect(); // fuerza el reflujo antes de animar
      ghosts.forEach(function (ghost) {
        ghost.style.transform = 'translateX(' + -distance + 'px)';
        ghost.style.opacity = '0';
      });
      shown.forEach(function (i) {
        var frame = frames[i];
        frame.style.transition = ease;
        frame.style.transform = '';
        frame.style.opacity = '';
      });

      window.setTimeout(function () {
        ghosts.forEach(function (ghost) {
          ghost.remove();
        });
        shown.forEach(function (i) {
          frames[i].style.transition = '';
        });
      }, SLIDE_MS + 50);
    }

    // Retroceso: toda la fila sale hacia la derecha y la nueva fila entra desde
    // la izquierda. Se usa cuando la fila tiene que volver atrás (tocar una
    // miniatura anterior o quitar la elegida). Al avanzar el movimiento es hacia
    // la izquierda; al regresar, hacia la derecha.
    function pageTurn(oldShown, before) {
      if (reduceMotion.matches) {
        return;
      }
      var trackLeft = track.getBoundingClientRect().left;
      // Slide sin fundido: la fila vieja sale hacia la derecha y la nueva entra
      // desde la izquierda, ambas con opacidad completa.
      var distance = track.getBoundingClientRect().width +
        parseFloat(window.getComputedStyle(track).columnGap || 0);
      var turnMs = 650;
      var ease = 'transform ' + turnMs + 'ms cubic-bezier(0.25, 0.1, 0.25, 1)';

      var ghosts = oldShown.map(function (i) {
        var ghost = frames[i].cloneNode(true);
        ghost.removeAttribute('data-odo-index');
        ghost.setAttribute('aria-hidden', 'true');
        ghost.classList.remove('is-shown');
        ghost.style.cssText = 'position:absolute;top:0;display:block;pointer-events:none;' +
          'width:' + frames[shown[0]].getBoundingClientRect().width + 'px;' +
          'left:' + (before[i] - trackLeft) + 'px;transition:' + ease + ';';
        track.appendChild(ghost);
        return ghost;
      });

      shown.forEach(function (i) {
        var frame = frames[i];
        frame.style.transition = 'none';
        frame.style.transform = 'translateX(' + -distance + 'px)';
      });

      track.getBoundingClientRect(); // fuerza el reflujo antes de animar
      ghosts.forEach(function (ghost) {
        ghost.style.transform = 'translateX(' + distance + 'px)';
      });
      shown.forEach(function (i) {
        var frame = frames[i];
        frame.style.transition = ease;
        frame.style.transform = '';
      });

      window.setTimeout(function () {
        ghosts.forEach(function (ghost) {
          ghost.remove();
        });
        shown.forEach(function (i) {
          frames[i].style.transition = '';
        });
      }, turnMs + 50);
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
          // Las miniaturas son fijas. La fila muestra 3 fotos seguidas que
          // terminan en la miniatura elegida; cada miniatura posterior corre la
          // fila hacia la izquierda (una o más fotos). Tocar la elegida, o una
          // anterior, hace retroceder la fila con un cambio de "página" que
          // también sale hacia la izquierda.
          var before = {};
          shown.forEach(function (i) {
            before[i] = frames[i].getBoundingClientRect().left;
          });
          var oldShown = shown.slice();
          var oldEnd = oldShown[oldShown.length - 1];
          var end = marked === index ? 2 : index;
          marked = end === 2 ? null : end;
          shown = [end - 2, end - 1, end];
          render();
          if (end > oldEnd) {
            slideBy(before, oldShown, Math.min(end - oldEnd, 3));
          } else {
            pageTurn(oldShown, before);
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
