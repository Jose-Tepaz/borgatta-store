# Ciclo de una campaña

Cada fase termina en un punto de autorización. Ninguna fase autoriza la siguiente.

## 1. Definir

Registrar en el documento de la campaña (`docs/`, según `docs/plantilla.md`):

- Nombre, ticket, responsable y fuentes (brief, Figma).
- Fechas de inicio y fin con hora y zona horaria (CDMX).
- Mecánicas comerciales (20%, 5+1, 1+1…) y, para cada una: descuento real en Shopify, colecciones/productos, badge, aviso, tarjeta o banner y página destino.
- Qué está confirmado, qué es propuesta y qué está pendiente.

Pedir solo los datos que faltan y bloquean: arte final, copy, destino de enlaces, colecciones y fechas.

## 2. Preparar

Clasificar cada pieza por capa:

- **Código nuevo** (sección, interruptor, estilos): rama + PR a `development` con la función apagada por defecto. Locales en los siete idiomas para textos de schema/editor. Theme Check sin offenses nuevos.
- **Configuración**: identificar el theme de campaña (nombre, ID, rol `unpublished`). Si no existe, crearlo duplicando una base sincronizada requiere autorización. Preparar solo los archivos de configuración de ese theme y versionarlos como referencia en `docs/campanas/<campaña>/`.
- **Datos de tienda**: listar descuentos, colecciones, páginas, precios de comparación y segmentos necesarios. Prepararlos como propuesta; no crearlos sin autorización. Indicar que afectan producción al guardarse.
- **Medios**: optimizar (imágenes ≤ 1600 px, video H.264 sin audio si es muted) y no dejar URLs temporales de Figma.

## 3. Subir al theme de campaña (con autorización)

- [ ] Volver a bajar el theme de campaña y comparar con la base usada.
- [ ] Confirmar que sigue `unpublished` y que el ID es el autorizado.
- [ ] Subir solo los archivos preparados (`--only`). Nunca el template de campaña a live ni a Development.
- [ ] Revisar el preview real en escritorio y móvil: enlaces, badges, avisos, orden, videos, sin desbordamiento.
- [ ] Registrar lo verificado y lo no probado. La aceptación formal es del equipo de QA.

## 4. Lanzar (con autorización de lanzamiento)

- [ ] Descuentos reales activos y probados en carrito para cada mecánica anunciada.
- [ ] Bajar live y el theme de campaña; confirmar que el de campaña tiene el código compartido vigente y no le falta ninguna edición reciente de live (si live cambió, sincronizar antes).
- [ ] Publicar el theme de campaña a la hora acordada; anotar qué theme era live antes (nombre e ID) para restaurarlo.
- [ ] Verificar en la tienda pública: home, colecciones de la promo, ficha con badge/aviso, carrito.

## 5. Cerrar (con autorización de cierre)

- [ ] Republicar el theme live anterior (o el acordado) y verificar la tienda pública.
- [ ] Desactivar o dejar expirar los descuentos reales; revisar códigos y segmentos.
- [ ] Ocultar páginas promocionales si así se decide; no borrar sin instrucción.
- [ ] Confirmar que ningún theme general quedó con badges, avisos o tarjetas de la campaña encendidos.
- [ ] Actualizar `docs/promociones-finalizadas.md` con el estado final y fecha, y marcar la campaña como cerrada en su documento.

## Errores que ya pasaron o casi pasan

- Subir un JSON histórico y reactivar badges o tarjetas de promociones viejas.
- Tratar las diferencias de configuración entre themes como desincronización y "igualarlas".
- Suponer que probar en QA aísla descuentos, páginas o colecciones.
- Prometer en un aviso un ahorro que no está configurado como descuento real.
