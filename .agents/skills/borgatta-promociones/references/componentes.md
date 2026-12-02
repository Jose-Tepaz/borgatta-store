# Componentes promocionales del theme

Releer schema y render vigentes antes de editar; la fecha del análisis está al pie.

## Mapa rápido

| Necesidad | Dónde | Tipo | Ojo con |
| --- | --- | --- | --- |
| Etiqueta "-X%" fija por colección en cards y ficha | `snippets/fixed-discount-badge.liquid`; Configuración del tema → reglas de badge | Config de theme | No cambia precios. Comparte interruptor entre cards y ficha. |
| Etiqueta de ahorro real por precio de comparación | Warehouse nativo en `snippets/product-item.liquid`; Configuración del tema → Products grid (`show_discount`, `discount_mode`) | Datos de producto + config | Depende de `compare_at_price`, que es dato de tienda compartido. |
| Aviso en ficha de producto ("si compras 6…") | `snippets/preventa-banner.liquid` (el nombre es heredado; hoy es el aviso genérico); Configuración del tema → Avisos por colección | Config de theme | Solo en `template.name == 'product'`. |
| Página de kit/combo con tarjeta de descuentos | `sections/section-discounts-description.liquid` («Tarjeta de Descuentos») en templates `page.*` | Template + página | La página es dato de tienda; ocultarla o publicarla requiere autorización. |
| Tarjetas o banners del home para la campaña | Secciones de cards/banners (ver `borgatta-theme` → componentes) o secciones propias de la campaña | Código + config | Código llega apagado; configuración solo en el theme de campaña. |
| Descuento real (código, automático, BXGY) | Admin de Shopify → Descuentos | Dato de tienda | No está en el theme. Afecta a todos los themes al activarse. |

## Badge fijo por colección

`fixed-discount-badge` se renderiza en `product-item` (cards) y `product-info` (ficha).

- Interruptor global `collection_discount_enabled` (en el schema su default es `true`; el valor real está en `settings_data.json` de cada theme).
- Hasta 10 reglas: `fixed_discount_collection`, `fixed_discount_percentage`, `fixed_discount_background`, `fixed_discount_text`, con sufijo `_2` … `_10`.
- Una regla aplica si tiene colección y porcentaje > 0. Se evalúan en orden y **gana la primera** colección del producto que coincida.
- Para apagar una regla sin perder su configuración: vaciar la colección o el porcentaje. Para apagar todo: el interruptor.

Casos a revisar: producto en dos colecciones con regla (orden), producto sin colección con regla, porcentaje 0, colores por defecto, card y ficha.

## Avisos de producto

`preventa-banner` se renderiza desde `product-variant-selector`, solo en ficha de producto.

- Interruptor `collection_notice_enabled` y hasta 10 reglas `collection_notice_N_*`: `collection`, `product`, `message`, `secondary_message`, `secondary_color`, `icon`, `background`, `foreground`.
- Si la regla tiene producto, el producto prevalece sobre la colección. Sin mensaje, la regla no aplica. Sin producto ni colección, no se muestra. **Gana la primera** que coincida.
- Iconos disponibles en el schema (ninguno, descuento, información, tiempo, entrega, regalo, check).
- El texto del aviso es contenido del editor, no clave de locale.

Un aviso tipo "te ahorras $10 en pack" debe corresponder a un descuento real configurado aparte; verificarlo en carrito antes de prometerlo en el copy.

## Theme de campaña

La configuración de una campaña vive en un theme duplicado y no publicado (p. ej. "Cyber Monday"). La referencia versionada puede estar en `docs/campanas/<campaña>/` (templates JSON de campaña). Esos archivos **no** reemplazan `templates/*.json` del checkout general.

Al crear el theme de campaña, partir de una base sincronizada con live; volver a bajarlo y compararlo antes de cada subida para no pisar ediciones hechas en su editor.

## Estado conocido

Para saber qué promociones están cerradas y qué debe quedarse como está, consultar `docs/promociones-finalizadas.md`. Al 2026-11-11: badges apagados en Development, reglas 1+1 y 5+1 sin colección, solo el aviso B-Silk activo y siete páginas de promociones AMIC/combos ocultas. Verificar antes de asumir que sigue así.

---
Análisis del código local de `development` (PR #44) y la rama de trabajo Cyber Monday, 2026-11-23. No se verificó el estado remoto.
