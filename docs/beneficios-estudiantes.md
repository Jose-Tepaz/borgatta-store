# Beneficios para estudiantes (código del theme)

Estado: confirmado en el código del theme live; reglas de negocio pendientes de confirmar.
Última actualización: 2026-12-22.
Fuente: theme live `191512871063` ("Beneficios | Registro Paciente-Especialista 17-12"), descargado el 2026-12-22, y proyecto de Linear "Descuento para estudiantes" (PRO-2402 a PRO-2408).
Responsable: pendiente de confirmar. Los tickets de Linear están asignados a Eduardo Mondragón.

## Objetivo y alcance

Registro con perfil (estudiante, especialista o paciente), solicitud académica, precios con beneficio y página de beneficios del cliente. Este documento cubre solo la parte del theme. La aprobación de solicitudes, los cupones y el descuento real en el checkout los resuelve la app, cuyo código no está en este repositorio.

## Archivos

| Archivo | Función |
| --- | --- |
| `snippets/student-benefit-state.liquid` | Fuente única de las etiquetas del programa. Cambiar una etiqueta aquí exige cambiarla también en el backend. |
| `snippets/student-benefit-price-badge.liquid` | Precio con beneficio y etiquetas en tarjeta, ficha y buscador. |
| `snippets/student-benefit-cart-styles.liquid` | Estilos del beneficio en carrito y mini carrito. |
| `snippets/modal-perfil-cliente.liquid` | Modal obligatorio para clientes con sesión y sin perfil. |
| `snippets/modal-beneficios-pendientes.liquid` | Aviso para estudiantes sin solicitud. |
| `sections/main-customers-beneficios.liquid` | Página de beneficios del cliente. |
| `sections/main-page-registro-estudiantes.liquid` | Página de registro de estudiantes. |
| `sections/main-page-vinculacion.liquid` | Solicitud de Vinculación educativa; muestra la app en un iframe. |

También se modificaron el registro, el login, la cuenta, el encabezado, el carrito, el mini carrito, el buscador, las tarjetas y la ficha de producto.

## Dependencias en Shopify

Los datos y la app deben existir antes de subir este código a una tienda. Son compartidos por todos los themes.

- **App proxy `/apps/beneficios`**: perfil del cliente, estado del registro, solicitud académica y avisos.
- **Páginas**: `/pages/beneficios`, `/pages/vinculacion-educativa` y `/pages/descuento-estudiantes`.
- **Templates**: `page.beneficios`, `page.registro-estudiantes` y `page.vinculacion-educativa`.
- **Metafields de cliente**: `custom.perfil` y, en `borgatta`, `academic_valid_from`, `academic_valid_until`, `coupons_valid_from`, `coupons_valid_until`, `welcome_coupon_code` y `free_shipping_coupon_code`.
- **Tags de cliente**: `beneficio:vinculacion-activo`, `beneficio:estudiante-activo`, `beneficio:academico-vencido` y `perfil:*`. También se leen las antiguas `estudiante`, `especialista` y `paciente`. No borrarlas en una limpieza de tags.
- **Tag de producto**: `beneficio:excluido` deja al producto sin precio de beneficio.

## Reglas y contexto

- Porcentajes escritos en el código: 5 % para estudiante y 6 % para vinculación educativa. Están en `student-benefit-price-badge.liquid`, en `main-customers-beneficios.liquid` y en el texto de `modal-beneficios-pendientes.liquid`.
- El theme solo **muestra** el precio con beneficio; lo aplica un descuento de la app. Si cambia el porcentaje, hay que cambiarlo en ambos lados.
- El carrito reconoce el beneficio por el título del descuento, que debe contener `Beneficio ` y el porcentaje con el formato `(-5%`. Renombrar el descuento en Shopify quita esa presentación.

## Pendientes

- Confirmar responsable y repositorio de la app, y si este código del theme también se versiona ahí.
- El comentario de `student-benefit-price-badge.liquid` cita `docs/deploy-beneficios-prod-backup.md`, que no existe en este repositorio.
- Los textos nuevos están escritos en español en el código, sin claves en los 7 locales.

## Decisiones e historial

- 2026-12-22: José pidió traer al repositorio el código que solo existía en el theme live. Se integró sin la configuración del editor.

## Referencias

- [Themes compartidos y campañas](themes-campanas.md)
- [Tags de la tienda](tags-tienda.md)
