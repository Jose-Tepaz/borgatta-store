# Cards y banners: elegir el componente correcto

Releer el schema y el render vigentes antes de editar; la fecha del análisis está al pie.

## Cards de colecciones

| Necesidad | Archivo real | Implicación |
| --- | --- | --- |
| Categorías generales del home | `sections/collection-list-jt.liquid` («Custom Collection») | Bloques con `collection`, `custom_image` y `custom_url`. Imagen personalizada → imagen de colección; URL personalizada → URL de colección. En trabajo de campaña puede tener un interruptor de tarjetas promocionales: dejarlo apagado fuera del theme de campaña. |
| Lista nativa Warehouse | `sections/collection-list.liquid` | Bloque con colección, imagen y enlace opcional. Imagen personalizada → imagen de colección → imagen del primer producto. Puede mostrar título y usar imágenes redondas. |
| Cards visuales de colección con título | `sections/collection-section-jt.liquid` («Banner collection section») | `title`, `image_banner`, `button_link`, `type_card` de una o dos columnas. No es la misma sección que Custom Collection. |
| Cards de kits o campañas con texto y CTA | `sections/card-list.liquid` («Kits Grid») | Imagen/video, tag, título, descripción, botón, URL y opción de enlace en toda la card. Puede enlazar una página de kit o colección, pero no crea ese destino. |
| Cards de productos en una colección | `snippets/product-item.liquid`, invocado desde la sección correspondiente | No confundir con cards que enlazan colecciones. Cambios pueden afectar precio, disponibilidad, badges y compra rápida. |

En la copia analizada, `templates/index.json` tiene activa Custom Collection, con 18 bloques. Es una observación local; verificar además `order` y estado del theme destino. No hardcodear ese número ni asumir que es el límite del schema.

### Añadir una card existente

- Identificar la sección exacta y el destino real: colección normal, `/collections/all/<tag>` o página. Verificar handle, publicación, contenido y enlace. Crear una colección o publicar una página es una acción de datos externa que requiere autorización propia.
- Reutilizar el bloque soportado y acordar imagen, URL, posición y copy cuando aplique. Añadir la card no agrega productos a la colección ni configura descuentos.
- En Custom Collection, seleccionar colección aunque haya URL personalizada: el render está condicionado por `collection`. El fallback sin imagen usa el literal heredado `URL_DE_IMAGEN_POR_DEFECTO`; no confiar en que exista una imagen válida. Proporcionar imagen o señalar ese defecto sin ampliar automáticamente el trabajo.
- Una configuración existente suele resolverse en el editor/JSON del template. Si falta un campo o comportamiento, cambiar schema y render juntos y conservar los bloques existentes.
- En Kits Grid, `media_sizing` es de sección: `original` conserva proporción sin recorte, `square` usa formato cuadrado, `fixed` usa `media_height` y recorta con cover. Cambiarlo afecta todas sus cards. Las imágenes con texto incluido pueden necesitar proporción original para no perder información.
- Revisar escritorio y móvil, mezcla de proporciones, títulos largos, ausencia de imagen, enlaces vacíos y clic de card/CTA. No duplicar enlaces anidados al hacer clicable toda la card.

## Banners del home

### Banner Slider

Archivos: `sections/banner-slider-section.liquid`, `snippets/banner-slider.liquid`, `snippets/banner-slider-copy.liquid`, `assets/jts-banner-slider.css` y `assets/jts-banner-slider.js`.

La sección configura autoplay, velocidad, transición y altura; admite hasta ocho bloques slide en el schema analizado. Cada slide usa layout `single` o `grid`.

- Single: `image` o `video_url` según `media_type`; `banner_url` para enlace de superficie; texto y CTA tienen sus propios settings (`tag`, `title`, `button_label`, `button_url`, estilo y posición).
- Grid: el snippet itera `cell0` a `cell6` (siete celdas), con imagen/video, spans y CTA según los campos disponibles. El comentario antiguo de «6 celdas» no describe el render actual. Comprobar que cada campo que se quiera usar exista en el schema: el snippet calcula claves de URL por celda, pero eso no garantiza que todas estén expuestas en el editor.
- Revisar resultado móvil en CSS/JS antes de prometer comportamiento, el reparto de spans y la interacción entre enlace de superficie y CTA.
- No asumir una imagen móvil independiente o programación de fechas si no hay campos y lógica que las implementen. Verificar que los controles de autoplay y transición tengan el efecto esperado, no solo que estén guardados.

### Banner Cuadrícula

Archivo real `sections/banner-grid.liquid`, nombre del editor «Banner Cuadrícula». No crear `banner-cuadricula.liquid` por el nombre escrito en el comentario heredado.

Cada bloque `celda` acepta imagen/GIF o video; para video, prioriza el archivo Shopify `video` sobre `video_url`. Texto `label`, `link` y nueva pestaña son opcionales. Label vacío elimina texto y overlay; link vacío elimina el enlace. Si se usa enlace sin label, revisar su nombre accesible.

Layout: cuatro columnas desktop, dos en tablet y una/dos configurables en móvil. Tiene proporción o altura fija por dispositivo, separaciones, padding y ancho completo. Los medios usan cover: comprobar recorte del arte y texto incrustado. El schema recomienda imágenes de al menos 800×800; es recomendación del componente, no medida universal para banners.

El home local analizado tiene esta sección desactivada y conserva slideshows antiguos desactivados. Editar una sección desactivada no modifica el banner visible; habilitarla o reactivar contenido de campañas es una decisión de alcance que debe estar autorizada.

## Banners de páginas de colección

Archivo `sections/collection-banner.liquid`; está incluido en el `templates/collection.json` local analizado. Verificar template asignado y presencia en `order` para cada destino.

- Colección normal: metafields de **colección**, `custom.banner_desktop` y `custom.banner_mobile`, tipo File solo imágenes.
- `/collections/all/<tag>`: lee `shop.metaobjects.banner_por_etiqueta[<tag handleize>]`; campos `banner_desktop` y `banner_mobile`, File solo imágenes. La definición debe permitir acceso Storefront. No intentar resolverlo creando metafields de la colección automática `all`.
- Para varios tags, gana el primero de `current_tags` que tenga al menos una imagen, no necesariamente el primer texto escrito en una solicitud.
- Desktop usa desktop → mobile; móvil usa mobile → imagen desktop resuelta. Sin ambas, no renderiza nada. **No usa `collection.image` como fallback.**
- Breakpoint móvil: 640 px. El componente muestra imagen completa como imagen, no fondo, para respetar el texto incorporado en el arte.

Editar el banner puede requerir solo cambiar archivos de imagen referenciados por metafields/metaobjects, sin modificar Liquid. Esos datos se comparten entre themes y pueden afectar producción inmediatamente; probar en QA no los aísla. Explicar ese efecto antes de pedir autorización concreta.

Validar ambas imágenes, solo desktop, solo mobile, ambas vacías, tag sin entrada, entrada sin imagen y URL con varios tags. No hacer cambios de datos para crear casos de prueba en producción sin autorización; usar evidencia disponible y registrar lo que falte.

## Promociones y campañas

Badges de descuento (`snippets/fixed-discount-badge.liquid`), avisos de producto (`snippets/preventa-banner.liquid`), tarjetas o banners de campaña y su activación/cierre se tratan en la skill `borgatta-promociones`. Si un cambio de card o banner es parte de una campaña, la configuración va solo al theme de esa campaña (`docs/themes-campanas.md`).

---
Análisis del código local de `development` al 2026-11-17, revisado el 2026-11-23. No se verificó el estado remoto.
