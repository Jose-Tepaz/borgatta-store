# Home de Cyber Monday (primera versión)

Estado: histórico. Esta primera versión del home de campaña (cuadrícula `banner-grid` y subpágina 5+1, 18 de noviembre) fue reemplazada el 19 de noviembre por la sección `cyber-monday-banner` de PRO-2514 (PR #49; ver [Material gráfico Cyber Monday](cyber-monday-ui.md)). La subpágina 5+1 sigue en uso. Las referencias JSON de `docs/campanas/cyber-monday-2026/` copian el theme Cyber Monday tal como estaba el 2026-11-30.
Última actualización: 2026-11-30.
Fuente: solicitud de José, consultas a la Admin API y revisión del preview Cyber Monday (18 de noviembre); descarga de solo lectura del theme Cyber Monday y del live (30 de noviembre).
Responsable: pendiente de confirmar.

## Objetivo y alcance

Activar solo en Cyber Monday `190446436503` una cuadrícula completa con 20%, 1+1 y 5+1, y una subpágina que ofrezca bloques y pastillas por separado. La configuración del home no modifica live ni Development general. La publicación de la colección es compartida por toda la tienda.

## Reglas y contexto

### Primera versión (18 de noviembre, reemplazada)

- Home: sección existente banner-grid con ocho cuadros: accesos a 20%, 5+1 y 1+1, más cinco imágenes sin enlace ni leyenda, según los cambios que hizo José en el editor. Cuatro columnas en escritorio (dos filas) y dos en móvil. Slider oculto; cuadrícula a ancho completo y sin padding vertical. Se conserva el resto del home.
- 20% enlaza a `/collections/cyber-monday-2026`, con una imagen de producto existente y sin reutilizar artes de 15% o 5%.
- 1+1 enlaza a `/collections/discos-de-circonia-1-1`.
- 5+1 enlaza a `/collections/all?view=cyber-5-1`. La plantilla alternativa solo está subida al theme Cyber Monday y reutiliza card-list para ofrecer pastillas y bloques, con enlaces a sus colecciones.
- La página antigua `/pages/5-1` permanece sin publicar. No se cambiaron descuentos, sus fechas ni la whitelist.
- Se añadieron tres tarjetas al inicio de Custom Collection (collection-list-jt): 20%, 1+1 y 5+1. Un campo opcional de título permite rotularlas, con proporción 16:9; sin título se conserva la tarjeta anterior. José conservó el título del 20%, dejó 1+1 con la imagen de su colección y cambió la imagen de 5+1 a Compra_5_1.png sin título sobrepuesto.
- La configuración `banner-grid` de esta versión ya no está en las referencias. Se puede recuperar del historial de Git, en el commit `23c45de`.

### Estado del theme Cyber Monday al 2026-11-30

- Activación: la campaña está activa mediante un rollout de Shopify que manda todo el tráfico a este theme, aunque `shopify theme list` lo muestre como `unpublished` y al live como `Borgatta Standar Shop V2.6.3 | PDF` (confirmado por José el 2026-11-30). El HTML público de `tienda.borgatta.com.mx` lo confirma: `Shopify.theme` es `Cyber Monday` (`190446436503`). Mientras dure el rollout, cualquier cambio en este theme llega a clientes reales.
- Home: sección `cyber-monday-banner` en lugar de banner-grid; el slider sigue oculto.
- Custom Collection: el interruptor `cyber_monday_cards` está apagado. Al inicio hay tres bloques sin título: 20% (colección `cyber-monday-2026`, imagen `descuentos_ortodoncia_card_20.png`), 5+1 (sin colección, enlace a `https://tienda.borgatta.com.mx/collections/all?view=cyber-5-1`, imagen `descuentos_ortodoncia_card_5_1.png`) y 1+1 (colección `discos-de-circonia-1-1`, imagen `descuentos_ortodoncia_card_1_1.png`).
- Subpágina 5+1: título «Nuestras promociones 5+1».
- Código: el campo opcional de título de `collection-list-jt` y sus etiquetas en los siete locales llegaron a `development` con el PR #49. Este documento ya no tiene código asociado.
- Las referencias de configuración son [home](campanas/cyber-monday-2026/index.json) y [subpágina](campanas/cyber-monday-2026/collection.cyber-5-1.json). No son archivos para desplegar en todos los themes.

## Procedimiento

Aplicar los dos templates únicamente al ID de campaña autorizado. Mantener intacto `templates/index.json` del checkout general. El merge de estas referencias no activa promociones en otros themes.

## Excepciones y validación

- Theme Check: 116 errores y 339 advertencias heredados, sin incidencias nuevas (18 y 30 de noviembre).
- Verificado en navegador el 18 de noviembre: ocho cuadros (cuatro por fila), títulos de las tarjetas promocionales en la lista de colecciones y navegación desde 5+1 a las dos tarjetas de bloques y pastillas. El capturador de Shopify mostró una versión anterior; se usó la sesión real de preview Cyber Monday.
- 2026-11-18, con autorización explícita del usuario: se publicó Cyber Monday 2026 (`514467168407`) solo en Tienda online. La API mostró la publicación activa y 248 productos. En el navegador, la colección era accesible y aparecía en el listado general `/collections` con el theme de producción. No se modificaron los banners, el menú ni los badges del home de producción. El descuento conservó su restricción al segmento de pruebas. No se volvió a verificar el 30 de noviembre: el CLI no tiene el scope `read_publications` y la tienda pública respondió 429.
- 2026-11-30: el código del theme Cyber Monday (`sections`, `snippets`, `assets` y `layout`) coincide con `development`.
- 2026-11-30: en el home público, que sirve el theme Cyber Monday por el rollout, Custom Collection muestra las tres tarjetas 20%, 5+1 y 1+1. La de 5+1 enlaza a `/collections/all?view=cyber-5-1` aunque su bloque tenga `collection: ""`.

## Pendientes

- El 18 de noviembre quedaba pendiente retirar la restricción al segmento de pruebas, solo con autorización. Publicar la colección no la elimina. No se reverificó el 30 de noviembre.
- El cierre de la campaña (30 de noviembre, 23:59 CDMX) sigue el [ciclo de campaña](../.agents/skills/borgatta-promociones/references/ciclo-campana.md) y requiere su propia autorización.

## Decisiones e historial

- 2026-11-30: José confirmó que la campaña está activa por un rollout de Shopify hacia el theme Cyber Monday, aunque figure como `unpublished`.
- 2026-11-30: José decidió que las referencias JSON copien el estado real del theme Cyber Monday y que este documento recupere las notas del stash local del 19 de noviembre (publicación de la colección 20% y revisión de convivencia). Los JSON del stash quedaron descartados por estar reemplazados.
- 2026-11-19: PRO-2514 reemplazó la cuadrícula banner-grid por la sección `cyber-monday-banner` y las tarjetas de Custom Collection (PR #49).
- 2026-11-18: se volvió a bajar el theme Cyber Monday tras los ajustes de José en Shopify. Las únicas diferencias frente a la copia anterior fueron `templates/index.json` (imágenes, orden, enlaces y títulos) y la cabecera generada de `templates/collection.cyber-5-1.json`. Las referencias locales se actualizaron sin enviar cambios a Shopify.
- 2026-11-18: punto 9 del seguimiento del chat (chips y leyendas). En el preview se comprobaron los chips -20%, 5+1 de bloques, 5+1 de pastillas y 1+1 de discos, en colecciones y fichas representativas, y la subpágina 5+1 con ambas opciones. Esto no sustituye el QA formal. La matriz actual de Linear fue renumerada y tiene ocho criterios; este punto 9 corresponde al seguimiento previo del chat.
- 2026-11-18: colección 20% publicada en Tienda online con autorización explícita. Se informó y se comprobó que aparece en el listado general de colecciones de producción.
- 2026-11-18: activada la cuadrícula en Cyber Monday y creada la subpágina con una plantilla alternativa, sin reactivar la página vieja.

## Revisión de convivencia con otras promociones

Verificado el 2026-11-18 con la Admin API (solo lectura, sin cambios externos). No se reverificó después.

- Las cuatro promociones Cyber Monday estaban activas y restringidas al segmento de pruebas. Permitían combinarse con descuentos de producto y bloqueaban los de pedido y envío.
- Outlet 40% figuraba activo, pero su selección devolvía cero productos y cero variantes.
- Bundler mantenía nueve descuentos automáticos activos. Tiered Mix & Match bundle (`1340224733335`) ofrecía 10% desde dos unidades combinadas de variantes de Abrasivo arenador (`43435458920599`) y de Acetato rígido o blando (`46251336466583`). Ambos productos padre tienen el valor de campaña cyber-monday-2026, y los dos descuentos permiten combinarse entre sí como descuentos de producto. Había solapamiento de elegibilidad; no se comprobó la acumulación efectiva en el checkout.
- Los combos 3% de fresadoras incluían discos 1+1 y bloques 5+1, pero tenían productDiscounts=false, así que no se combinaban con las promociones de producto de Cyber Monday.
- Los tres bundles de figuras decorativas apuntaban a seis variantes que la consulta de variantes ya no devolvió. Con los datos disponibles, no se vio solapamiento con las promociones de campaña.
- Essential Upsell mantenía un descuento activo llamado Discount (`1322676355223`), con clases PRODUCT, ORDER y SHIPPING y combinaciones habilitadas. La API no expone metafields de configuración para ese descuento; su selección y condiciones quedaron pendientes de consultar en la app.

Pendiente de decisión al 18 de noviembre: cómo tratar el 10% de Tiered Mix & Match durante Cyber Monday. No desactivar ni modificar descuentos de apps sin autorización específica. Esta revisión no sustituye el QA ni afirma que los descuentos se acumulen en una misma línea.

## Referencias

- [Material gráfico Cyber Monday](cyber-monday-ui.md) y [Theme Cyber Monday 2026](cyber-monday-theme.md).
- [Reglas de themes y campañas](themes-campanas.md).
- [Preview](https://borgattastore.myshopify.com/?preview_theme_id=190446436503).
