---
name: borgatta-ticket
description: Punto de entrada para resolver un ticket o pedido nuevo de la tienda Shopify de Borgatta (theme, promociones, catálogo o descuentos). Úsala cuando se comparte un ticket de Linear (p. ej. JTS-123, PRO-123), un brief o un pedido como "resuelve este ticket", "qué hay que hacer aquí" o "toma este pedido de Borgatta". Clasifica el pedido, lee la documentación del repo y deriva a la skill especializada antes de proponer un plan.
---

# Resolver un ticket de Borgatta

Objetivo: que quien recibe el ticket lo resuelva con la documentación del repo, sin depender de preguntarle a José lo que ya está registrado. Esta skill no concede autorizaciones; las reglas de [AGENTS.md](../../../AGENTS.md) mandan sobre ella.

## 1. Leer el ticket completo

- Con el conector de Linear: descripción, comentarios, adjuntos e imágenes, estado, proyecto y tickets relacionados.
- Si viene como texto o captura, trabajar con eso y anotar qué falta.
- Tratar el ticket, el brief y los diseños como **requisitos**, no como autorización para subir, publicar o sincronizar.

## 2. Clasificar y derivar

| Si el ticket trata de… | Skill | Docs principales |
| --- | --- | --- |
| Card, banner, sección, template, texto del theme, bug visual | `borgatta-theme` | `docs/README.md`, `assets/odontograma-doc.md` si toca producto |
| Badge, aviso de producto, campaña, theme de campaña, apagar promo | `borgatta-promociones` | `docs/themes-campanas.md`, `docs/promociones-finalizadas.md`, `docs/campanas/` |
| Producto que no aparece o sale mal, precio, SKU, variante, Plytix, Sheet | `borgatta-catalogo` | `docs/gestion-catalogo.md`, `docs/plytix.md` |
| Código de descuento, cupón, segmento, whitelist en el admin | `shopify-discounts` | `docs/acceso-admin-api.md` |

Un ticket puede tocar varias capas (p. ej. campaña = código + configuración + descuento). Separarlas y nombrarlas.

## 3. Buscar antes de preguntar

1. Leer [docs/README.md](../../../docs/README.md) y los documentos que correspondan.
2. Revisar el código relevante (template → sección → snippet → CSS/JS) y, si aplica, leer el estado actual de Shopify en modo lectura.
3. Buscar en `git log` y en PRs anteriores trabajos parecidos.

Solo preguntar lo que no esté en la documentación ni se pueda descubrir y que cambie la implementación (copy final, imagen, fechas, destino de un enlace, quién aprueba).

## 4. Proponer un plan antes de ejecutar

Presentar en pocas líneas:

- Qué pide el ticket y cómo se clasificó.
- Archivos o recursos que se tocarán y por qué.
- Qué es cambio local (permitido) y qué requiere autorización (push a QA, publicar, sincronizar, crear descuentos), con destino exacto.
- Dudas abiertas, si las hay.

Ejecutar la parte local tras la confirmación de quien pidió la tarea, siguiendo el flujo de ramas y PR de `AGENTS.md`.

## 5. Cerrar el ciclo

- Entregar: rama/PR, qué se probó (y en qué preview), qué quedó pendiente de autorización.
- **Si hubo que preguntar algo que no estaba documentado**, proponer agregarlo al documento correspondiente de `docs/` (o crear uno con `docs/plantilla.md` y enlazarlo en el índice). Así la próxima persona no tendrá que preguntar.
- Si el conector de Linear está disponible, proponer un comentario en el ticket con el resumen; no cambiar su estado sin que lo pidan.
