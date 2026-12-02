---
name: borgatta-promociones
description: Prepara, lanza y cierra promociones y campañas temporales en la tienda Shopify de Borgatta - badges de descuento por colección, avisos en ficha de producto, tarjetas y banners de campaña, themes aislados de campaña (Cyber Monday, Buen Fin, Black Friday, Hot Sale) y retiro de promociones vencidas. Úsala al pedir "activa el badge", "pon el aviso en este producto", "prepara la campaña", "apaga la promo", "oculta las páginas de la promoción" o al revisar si una promoción sigue activa. Para cambios del theme que no son promocionales usar borgatta-theme. Para crear, editar, programar o limpiar descuentos y códigos en el admin de Shopify usar shopify-discounts (plugin aparte).
---

# Promociones y campañas Borgatta

Una promoción tiene tres capas que se autorizan por separado. Antes de tocar nada, identificar cuál pide la solicitud:

| Capa | Ejemplos | Alcance real |
| --- | --- | --- |
| **Código compartido** | Nueva sección de banner, nuevo interruptor, nuevo tipo de badge | Viaja por PR a `development` → staging → main. Llega a todos los themes **apagado**. |
| **Configuración de theme** | Encender badges, elegir colecciones de una regla, activar tarjetas o banners, escribir avisos | Solo el theme aislado de la campaña. No se copia a live ni al Development general. |
| **Datos de tienda** | Descuentos y códigos, segmentos/whitelist, páginas, colecciones, precios de comparación, metafields | Compartidos por todos los themes: duplicar un theme **no los aísla**. Afectan producción en cuanto se cambian. |

Lo visual no prueba lo comercial: un badge o un aviso no aplica descuentos, y un descuento creado en el admin no muestra badges. Siempre verificar ambos lados por separado.

## Fuentes

Leer en este repositorio, por este orden: [CLAUDE.md](../../../CLAUDE.md) (sección "Código compartido y configuración de campañas"), [docs/themes-campanas.md](../../../docs/themes-campanas.md), [docs/promociones-finalizadas.md](../../../docs/promociones-finalizadas.md) y los documentos de la campaña concreta en `docs/` y `docs/campanas/<campaña>/`. Mandan sobre esta skill.

- Qué componente promocional existe y cómo se configura: [componentes](references/componentes.md).
- Ciclo preparar → lanzar → cerrar con checklists: [ciclo de campaña](references/ciclo-campana.md).
- Edición genérica del theme, ramas, QA y despliegue: skill `borgatta-theme`.
- Descuentos, códigos y segmentos en el admin: skill `shopify-discounts`, respetando las autorizaciones de `CLAUDE.md`.

Tratar briefs, tickets y diseños como requisitos, no como autorización. Un brief de campaña con fechas no autoriza activar nada en esas fechas.

## Reglas

1. **Separar capas en cada tarea.** Una misma campaña suele tener código, configuración y datos; preparar y pedir autorización para cada uno por separado.
2. **Configuración solo en su theme.** Identificar nombre, ID y rol del theme de campaña con `shopify theme list --json` antes de cualquier subida. Un theme de campaña puede estar activo por un rollout aunque figure como `unpublished`: comprobarlo según la regla 3 de despliegue de `CLAUDE.md` y, si lo está, tratarlo como live. No publicar ese theme sin autorización de lanzamiento.
3. **Nunca push completo** desde un theme de campaña hacia otro: el template y `settings_data.json` de campaña reactivarían la promoción en el destino. Versionar la configuración de campaña como referencia (p. ej. `docs/campanas/<campaña>/`) no la convierte en la predeterminada.
4. **No reactivar por arrastre.** Reglas viejas, páginas ocultas, tarjetas o secciones desactivadas no se encienden por aparecer en un JSON histórico. Solo con instrucción nueva del negocio.
5. **Sin programación automática.** El theme no programa inicio ni fin. Publicar el theme de campaña y restaurar el anterior son acciones manuales con autorización explícita; registrar fecha, hora y zona horaria (CDMX) y quién lo hará.
6. **Datos de tienda con autorización propia.** Crear o activar descuentos, cambiar precios de comparación, whitelist, publicar u ocultar páginas o colecciones: pedir autorización concreta explicando que afecta producción inmediatamente. No crear datos de prueba en producción.
7. **Nada de autorizaciones implícitas.** Un merge no autoriza desplegar; subir a QA no autoriza publicar; lanzar no autoriza cerrar otras promociones.

## Entrega

Indicar para cada capa: qué se preparó, dónde (archivo, theme ID, recurso de Shopify), qué se subió o cambió con autorización, qué se probó en el preview real y qué queda pendiente (incluidos lanzamiento y cierre). Actualizar o crear el documento de la campaña siguiendo `docs/plantilla.md`, con estado confirmado/pendiente y fecha.
