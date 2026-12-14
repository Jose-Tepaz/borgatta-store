# Tags de la tienda: inventario y limpieza

Estado: cerrado el 2026-12-14 (PRO-2527). La limpieza principal se hizo el 2026-11-30. El 2026-12-14 se quitaron los códigos ODI, a pedido de Borgatta, y un `asesor:Acueducto` que había reaparecido; `SCN` se corrigió a `SNC`. José cerró las preguntas abiertas: lo demás se deja como está.
Última actualización: 2026-12-14.
Fuente: consultas de solo lectura con `shopify store execute` contra `borgattastore.myshopify.com` el 2026-11-30 (ticket PRO-2527) y revisión del código del theme.
Responsable: pendiente de confirmar.

## Objetivo y alcance

Borgatta está armando un dashboard de métricas que agrupa pedidos, clientes y productos por tags, y pidió limpiar los que no sirven. Este documento lista los tags que existen, explica qué hace cada uno (o qué falta confirmar) y propone qué conservar, unificar o eliminar.

Inventario: **66 tags de pedidos, 130 de clientes y 33 de productos**.

## Regla para Acueducto

**El único tag que Acueducto puede usar en la tienda es `acueducto-test`** (decisión de José, 2026-11-30). Sirve para marcar clientes, pedidos o productos de prueba. Si una campaña necesita un segmento de prueba, se usa `customer_tags CONTAINS 'acueducto-test'`. Detalle en [CLAUDE.md](../CLAUDE.md#tags-de-acueducto-en-shopify).

## Estado actual (después de la limpieza)

Conteos del 2026-11-30 sobre todo el historial: 12.622 pedidos desde 2023-05-30 y 10.178 clientes.

**Para el dashboard:** excluir los pedidos y los clientes con `acueducto-test`.

### Pedidos: 24 tags

| Tipo | Tags (pedidos) |
| --- | --- |
| Pruebas de Acueducto | `acueducto-test` (669) |
| Apps | `appstle_subscription_recurring_order` (1.043), `appstle_subscription_first_order` (651), `Joy assisted` (372), `Joy Referral` (47) |
| Asesores | `asesor:CDMEX-002` (750), `asesor:CDMEX-001` (365), `asesor:CDMEX-05` (96), `asesor:CDMEX-03` (86), `asesor:CDMEX-02` (55), `asesor:CDMEX-08` (45), `asesor:GDL-01` (32), `asesor:CDMEX-01` (31), `asesor:CDMEX-06` (25), `asesor:CDMEX-07` (23), `asesor:GDL-00` (13), `asesor:GDL-03` (9), `asesor:MTY-01` (6), `asesor:MTY-02` (5), `asesor:MTY-001` (2) |
| Eventos de Borgatta | `AMIC` (1.477), `ALTATECNICA` (4), `AMOP` (1) |
| Interno de Borgatta | `SNC` (13): suscripción no concretada. Se conserva (José, 2026-12-14). |

Los 15 códigos de asesor de la tabla están confirmados por Borgatta (2026-12-14); ver [Asesores](#asesores). Los ODI se quitaron el 2026-12-14 y la lista de tags de pedidos quedó en 24.

**Reapareció `asesor:Acueducto`:** el 2026-12-14 lo tenía 1 cliente real (suscripción activa de Appstle, 12 pedidos desde 2024) y su pedido recurrente #13776 del 2026-12-03, pagado. El 2026-11-30 ningún cliente ni pedido lo tenía, así que algo lo volvió a asignar. Se quitó el mismo día, sin agregar `acueducto-test` porque es una venta real. No se sabe qué lo asignó; José decidió dejarlo así y no preguntarlo a Borgatta (2026-12-14).

### Clientes: 38 tags

| Tipo | Tags (clientes) |
| --- | --- |
| Pruebas de Acueducto | `acueducto-test` (84) |
| Joy | `Joy -Esmeralda` (9.446), `joy_tag_member` (3.609), `Joy assisted` (233), `Joy -Platino` (210), `Joy -Diamante` (53), `Joy -Black` (20), `Joy Referee` (7), `joy_customer_left_programs` (0) |
| Appstle | `appstle_subscription_inactive_customer` (207), `appstle_subscription_active_customer` (132), `appstle_subscription_paused_customer` (0) |
| Shop y newsletter | `Login with Shop` (1.427), `Shop` (1.427), `newsletter` (33) |
| Asesores | `asesor:CDMEX-002` (294), `asesor:CDMEX-001` (143), `asesor:CDMEX-05` (51), `asesor:CDMEX-03` (42), `asesor:CDMEX-01` (26), `asesor:CDMEX-02` (26), `asesor:CDMEX-08` (23), `asesor:GDL-01` (22), `asesor:CDMEX-06` (15), `asesor:CDMEX-07` (12), `asesor:GDL-03` (6), `asesor:MTY-01` (4), `asesor:GDL-00` (3), `asesor:MTY-02` (2), `asesor:MTY-001` (1) |
| Eventos de Borgatta | `AMIC` (6) |
| Interno de Borgatta | `SNC` (33 el 2026-12-14): suscripción no concretada. Se conserva (José, 2026-12-14). Incluye los 5 clientes que tenían `SCN`, ver [SCN](#scn). |
| Se dejan como están | `academy-member` (4), `BON_esmeralda` (1), `esmeralda-email-send-again` (1), `VIP` (0): José decidió no tocarlos (2026-12-14). |
| En duda | `cyber-monday-2026-testers` (2) |

La lista de sugerencias de clientes todavía muestra los 85 tags borrados, aunque ningún cliente los tiene.

### Productos: 30 tags

| Tipo | Tags (productos) |
| --- | --- |
| Línea comercial y familia | Sin cambios (ver el inventario inicial). |
| Funcionales | `odontograma` (50), `Productos nuevos` (15) |
| Globo Product Options | `globo-product-options` (1), `option-set-1389107-checkbox-1` (1): se conservan por la app. |
| Evento de Borgatta | `AMIC` (1 activo): se conserva (decisión de José, 2026-11-30). |

La lista de sugerencias de productos todavía muestra `VIP`, `Preventa` y `25 Off 5to partido`, aunque ningún producto los tiene.

## Asesores

Respuesta de Borgatta del 2026-12-14, con un Excel de códigos y nombres. El Excel no se copia aquí porque tiene nombres de personas; está en el Drive que Borgatta usó para los usuarios de Smartee (enlace pendiente).

- **CDMEX, GDL y MTY:** los 15 códigos que hoy son tags son correctos. Los parecidos (`CDMEX-001` y `CDMEX-01`, `CDMEX-002` y `CDMEX-02`, `MTY-001` y `MTY-01`) son personas distintas, de zonas distintas. `GDL-00` es un asesor real. `MTY-001` figura como "VACANTE MTY".
- **`ST-*`:** el Excel tiene 11 códigos más (`ST-CDMX01`, `ST-PUE01`, `ST-BCN01`…). Ninguno aparece hoy como tag.
- **ODI, ODL y ODS:** son asesores del área de odontología digital (`ODI-000001/2/4/5/6/7`, `ODL-000001/2`, `ODS-000004`). Ninguno atiende hoy a clientes de la tienda. Las ventas registradas con sus códigos fueron ventas especiales de la coordinación anterior del área. Borgatta pidió quitar estos tags y se quitaron el 2026-12-14 (ver [Limpieza del 2026-12-14](#limpieza-de-odi-y-asesoracueducto-2026-12-14)). La nueva administración prepara un plan para asignar asesores.
- `asesor:0D1-000001` (con cero y uno) era la variante mal escrita de `ODI-000001` y se quitó junto con los demás.

La referencia previa del equipo de Acueducto (2026-12-04) era la [lista de asesores en Airtable](https://airtable.com/appYA4rupLuHAuyXt/tblrOrLCUnZDG2TuD/viwXTrpyFNcdvEjrs?blocks=hide) junto con el Controlador de órdenes, donde sí aparecen los ODI.

## SCN

`SNC` es un tag interno de Borgatta: **suscripción no concretada**. José confirmó el 2026-12-14 que `SCN` es `SNC` mal escrito y pidió dejar solo `SNC`.

El 2026-11-30 lo tenía 1 cliente; el 2026-12-14 ya eran 5, ninguno con `SNC`. Los 5 tienen el mismo perfil que los 28 clientes con `SNC`: suscripción de Appstle (activa o inactiva) y un nivel de Joy. Ningún pedido tiene `SCN`. Como sigue apareciendo, lo más probable es que alguien lo escriba a mano en lugar de `SNC`; no está confirmado.

Corrección del 2026-12-14, autorizada por José: en los 5 clientes se agregó `SNC` y se quitó `SCN` (`tagsAdd` y `tagsRemove`). Se releyeron los 5 y tienen los tags esperados. Quedan 0 clientes con `SCN` y 33 con `SNC`. Si `SCN` reaparece, se corrige igual.

## Preguntas abiertas

### Para Borgatta

Enviadas el 2026-12-04. El 2026-12-14 Borgatta respondió la 2 y la 3, y José cerró las demás: ninguna queda pendiente.

1. ~~**SCN y SNC**~~: `SNC` es un tag interno de Borgatta (suscripción no concretada) y se conserva; `SCN` era un error de `SNC` y se corrigió (José, 2026-12-14). Ver [SCN](#scn).
2. ~~**Códigos ODI**~~: respondida. Son asesores de odontología digital; se quitaron el 2026-12-14 (ver [Asesores](#asesores)).
3. ~~**Asesores**~~: respondida. Los códigos parecidos son personas distintas y `GDL-00` es real (ver [Asesores](#asesores)).
4. ~~**Origen de los tags de asesor**~~: no se sabe quién o qué pone `asesor:*`. José decidió dejarlo así y no preguntarlo a Borgatta (2026-12-14).
5. ~~**Academy**~~: se deja como está (José, 2026-12-14). 4 clientes tienen `academy-member`.
6. ~~**VIP**~~: se deja como está (José, 2026-12-14). Ningún cliente tiene `VIP`, así que la colección "Miembros VIP" y los productos VIP siguen ocultos para todos.
7. ~~**Esmeralda**~~: se dejan como están `esmeralda-email-send-again`, `BON_esmeralda` y el segmento "Reenvio correo esmeralda" (José, 2026-12-14).
8. ~~**Joy**~~: se deja como está (José, 2026-12-14). Hay 9.446 clientes en Esmeralda y 3.609 con `joy_tag_member`; no se definió cuál cuenta a los miembros.
9. ~~**Catálogo**~~: se deja como está (José, 2026-12-14): no se unifican `Refacciones` y `Refacciones y complementos`, ni se cambia `Horquilla doblado con pin`.
10. ~~**Colecciones vacías**~~: se dejan como están (José, 2026-12-14): "Descuentos", las tres de "Más vendidos", "Buen Fin", "Pinzas e instrumentos Buen Fin" y "Latapi - Rootmate - Borgatta".

### Internas (Acueducto)

- `cyber-monday-2026-testers` se creó antes de la regla de `acueducto-test`. Lo usa el segmento de pruebas del descuento de Cyber Monday, que venció el 2026-12-01. Decidir si se quita ahora que la campaña cerró.
- Volver a la lista estándar de scopes del CLI ([Acceso a la Admin API](acceso-admin-api.md)): desde el 2026-12-14 la sesión vuelve a tener `write_customers`, `write_orders` y `read_all_orders`.
- Comprobar si las listas de sugerencias de clientes y productos se depuran solas.

## Cómo se contó

- **Pedidos:** número de pedidos con el tag. El CLI solo ve los **últimos 60 días** (desde 2026-10-01; 1.944 pedidos), porque la sesión no tiene `read_all_orders`. Un tag con 0 puede estar en pedidos más antiguos.
- **Clientes:** número de clientes con el tag, contado con la consulta de segmentos (`customer_tags CONTAINS '<tag>'`), sobre 10.178 clientes. `customersCount(query:)` no sirve para esto, porque ignora el filtro y devuelve el total.
- **Productos:** número de productos con el tag, y cuántos están activos, sobre 385 productos.
- "0" significa que el tag aparece en la lista de sugerencias de Shopify pero no tiene registros. No hay nada que quitar en los registros; no afecta las métricas.

## Reglas para limpiar

- **Productos:** los tags los escribe Plytix (transformación de etiquetas: línea comercial, familia, producto nuevo, Buen Fin). Si se borran en Shopify, la siguiente sincronización los vuelve a poner. Se limpian en el Sheet o en Plytix ([Plytix](plytix.md), [Gestión del catálogo](gestion-catalogo.md)). Nunca quitar `odontograma`.
- **Clientes y pedidos:** quitar tags requiere `write_customers` y `write_orders`, que no están en la lista estándar del CLI ([Acceso a la Admin API](acceso-admin-api.md)). Para PRO-2527 José los autorizó de forma puntual. Otra vía es que el equipo de Borgatta use la acción masiva "Quitar etiquetas" del admin.
- No borrar tags que use una app, el theme, un segmento o una colección automática (marcados abajo).
- No borrar clientes ni pedidos de prueba: para el dashboard basta con excluirlos por tag.

## Inventario inicial (antes de la limpieza)

Conteos del 2026-11-30, antes de limpiar. En pedidos son solo los últimos 60 días.

### Pedidos (66 tags)

#### Generados por apps: conservar

| Tag | Pedidos 60 d | Qué es |
| --- | ---: | --- |
| `appstle_subscription_first_order` | 62 | App Appstle Subscriptions: primer pedido de una suscripción. |
| `appstle_subscription_recurring_order` | 165 | Appstle: pedido recurrente de una suscripción. |
| `Joy assisted` | 77 | App de lealtad Joy: pedido con intervención de Joy. Confirmar en la app qué cuenta como "assisted". |
| `Joy Referral` | 9 | Joy: pedido de un cliente referido. |

#### Asesor comercial: conservar los códigos reales y unificar duplicados

En los pedidos revisados, el tag `asesor:<código>` del pedido coincide con el del cliente: sirve para atribuir la venta al asesor. Falta confirmar qué lo copia del cliente al pedido (Flow, app o portal).

| Tag | Pedidos 60 d | Clientes | Observación |
| --- | ---: | ---: | --- |
| `asesor:CDMEX-001` | 106 | 143 | ¿Mismo asesor que `CDMEX-01`? |
| `asesor:CDMEX-002` | 218 | 292 | ¿Mismo asesor que `CDMEX-02`? |
| `asesor:CDMEX-01` | 4 | 26 | |
| `asesor:CDMEX-02` | 23 | 25 | |
| `asesor:CDMEX-03` | 27 | 42 | |
| `asesor:CDMEX-05` | 36 | 51 | |
| `asesor:CDMEX-06` | 7 | 14 | |
| `asesor:CDMEX-07` | 7 | 12 | |
| `asesor:CDMEX-08` | 15 | 23 | |
| `asesor:GDL-00` | 1 | 3 | |
| `asesor:GDL-01` | 6 | 22 | |
| `asesor:GDL-03` | 2 | 6 | |
| `asesor:MTY-01` | 3 | 4 | ¿Mismo asesor que `MTY-001`? |
| `asesor:MTY-001` | 0 | 1 | |
| `asesor:MTY-02` | 1 | 2 | |
| `asesor:Acueducto` | 37 | 15 | Aparece en ventas reales de POS (eventos ALTATECNICA y AMOP). Confirmar si es un asesor real o un valor por defecto. |
| `asesor:ODI-000001` | 1 | 1 | Asesor de odontología digital: se quitó el 2026-12-14, a pedido de Borgatta. |
| `asesor:ODI-000005` | 1 | 2 | Ídem. |
| `asesor:0D1-000001` | 1 | 2 | Con cero y uno en vez de O e I: variante mal escrita de `ODI-000001`. Se quitó el 2026-12-14, a pedido de Borgatta. |

Asesores de prueba que **siguen en uso**:

| Tag | Pedidos 60 d | Clientes | Acción sugerida |
| --- | ---: | ---: | --- |
| `asesor:Asesor test` | 13 | 5 | Hay pedidos reales hasta el 2026-11-29, incluso ventas de POS. Reasignar esos 5 clientes a su asesor real y después quitar el tag. |
| `asesor:Testing` | 2 | 1 | Confirmar si el cliente es real; reasignar o quitar. |
| `asesor:NuevoTest` | 1 | 1 | Ídem. |
| `asesor:0909` | 1 | 1 | Ídem. |

Asesores de prueba **sin pedidos en 60 días**: `asesor:testCodeREVIEW`, `asesor:Prueba`, `asesor:tESTLocal`, `asesor:ho`, `asesor 17089`, `asesor test 2`, `Asesor 10`. Eliminar.

#### Eventos y campañas

Confirmado por José el 2026-11-30: `AMIC`, `ALTATECNICA` y `AMOP` son eventos de Borgatta y sus datos son correctos. Los conteos de esta tabla son del inventario inicial (60 días).

| Tag | Pedidos 60 d | Rango | Observación |
| --- | ---: | --- | --- |
| `AMIC` | 494 | 2026-10-23 → 2026-11-08 | Pedidos web sin código de descuento y con productos comunes. En Plytix hay una lista "AMIC NOV 2026". Confirmar qué es AMIC y cómo se aplica el tag. Si es una campaña, sirve para el dashboard. |
| `ALTATECNICA` | 4 | 2026-10-06 → 2026-10-12 | Ventas de POS. ¿Evento o distribuidor? |
| `AMOP` | 1 | 2026-10-10 | Venta de POS. ¿Evento? |
| `SNC` | 1 | 2026-10-14 | También en 27 clientes, todos con pedidos. Tag interno de Borgatta (suscripción no concretada): se conserva (José, 2026-12-14). |
| `ODI-000001`, `ODI-000002`, `ODI-000005`, `ODI-000006` | 0 | — | Mismos códigos que los `asesor:ODI-*`, pero sin prefijo. Odontología digital: se quitó el 2026-12-14, a pedido de Borgatta. |

#### Operación (empaque, fraude, devoluciones): confirmar si algún proceso sigue vivo

Todos con 0 pedidos en 60 días: `packing-checked`, `packing-checked-partial`, `Checked: 2026-06-10 16:34 CST`, `Checked: 2026-06-23 15:32 CST`, `Checked: 2026-06-23 15:45 CST`, `Fraude`, `POS Unverified`, `Bundle`, `return`.

Los `Checked: <fecha>` parecen pruebas de un control de empaque de junio. Si no hay proceso vigente, eliminarlos.

#### Pruebas: eliminar

- `acueducto-test` (2 pedidos: 2026-10-29 y 2026-11-06). Excluir del dashboard y quitar el tag después.
- Con 0 pedidos en 60 días: `Pruebas`, `Prueba Acueducto`, `test`, `test 2`, `test 3`, `real test`, `re`, `estosadf 2`, `otra vez 2`, `primer pedido shp hub`, y cuatro tags con nombres de persona (no se listan aquí; aparecen en la consulta de `orderTags`).

### Clientes (130 tags)

#### Generados por apps o por el theme: conservar

| Tag | Clientes | Qué es |
| --- | ---: | --- |
| `Joy -Esmeralda` | 9.445 | Joy: nivel Esmeralda. |
| `Joy -Platino` | 210 | Joy: nivel Platino. |
| `Joy -Diamante` | 54 | Joy: nivel Diamante. Lo usa el segmento "Clientes Diamante". |
| `Joy -Black` | 19 | Joy: nivel Black. Lo usa el segmento "Clientes Black". |
| `joy_tag_member` | 3.608 | Joy: miembro del programa. Llama la atención que hay 9.445 en Esmeralda y solo 3.608 miembros; revisar la configuración de Joy antes de usarlo en el dashboard. |
| `Joy assisted` | 233 | Joy: cliente con un pedido asistido. |
| `Joy Referee` | 7 | Joy: cliente que llegó por referido. |
| `joy_customer_left_programs` | 0 | Joy: salió del programa. Lo pone la app; conservar. |
| `appstle_subscription_active_customer` | 132 | Appstle: suscripción activa. |
| `appstle_subscription_inactive_customer` | 207 | Appstle: suscripción inactiva. |
| `appstle_subscription_paused_customer` | 0 | Appstle: suscripción pausada. Lo pone la app; conservar. |
| `Login with Shop` | 1.426 | Cliente que inicia sesión con Shop. |
| `Shop` | 1.426 | Igual que el anterior (mismos clientes). Para el dashboard basta uno. |
| `newsletter` | 33 | Lo agregan los formularios de suscripción del theme (footer, barra de anuncios, blog, sección newsletter). |

#### Asesor comercial

Mismos códigos que en pedidos, con el número de clientes de la tabla anterior. Solo en clientes y sin registros: `asesor:Etiqueta prueba`, `asesor:Staging prueba`, `asesor:TestOver`, `asesro_viri`. Eliminar.

Variantes de prueba sin prefijo `asesor:` y sin clientes: `aseor12345`, `Asesor 001`, `asesor 1`, `Asesor 10`, `asesor 124`, `asesor 125`, `asesor 1708`, `asesor 17089`, `asesor 1952`, `asesor 1safd`, `asesor 2`, `asesor 23`, `asesor 234`, `asesor 3`, `asesor dos`, `Asesor nuevo`, `Asesor test`, `asesor test 2`, `asesor124`, `test asesor`. Eliminar.

#### Funciones del theme: decidir si siguen vigentes

| Tag | Clientes | Uso en el theme |
| --- | ---: | --- |
| `academy-member` | 4 | Muestra contenido de Academy en el header, el menú de cliente y las páginas de cuenta. |
| `VIP` | 0 | Oculta los productos con tag o tipo `VIP` y la colección `miembros-vip` a quien no lo tenga. Ningún cliente lo tiene y los 2 productos `VIP` están en borrador: la función está inactiva. |

#### Campañas: quitar al cerrar cada campaña

| Tag | Clientes | Observación |
| --- | ---: | --- |
| `cyber-monday-2026-testers` | 2 | Segmento de pruebas de Cyber Monday (cuentas de Acueducto). Quitar después del 2026-12-01, cuando termine el descuento. |
| `esmeralda-email-send-again` | 1 | Lo usa el segmento "Reenvio correo esmeralda". Envío puntual de 2025. Eliminar junto con el segmento si ya no se usa. |
| `BON_esmeralda` | 1 | Bono Esmeralda de 2024. Confirmar y eliminar. |
| `AMIC` | 6 | Clientes de 2025. Confirmar con lo de pedidos. |
| `SNC` | 27 | Todos con pedidos. Tag interno de Borgatta (suscripción no concretada): se conserva (José, 2026-12-14). |
| `SCN` | 1 | Error de `SNC`; se corrigió a `SNC` el 2026-12-14. |
| `ODI-000001`, `ODI-000002`, `ODI-000005`, `ODI-000006` | 1, 3, 2, 1 | Solo en 2024. Odontología digital: se quitó el 2026-12-14, a pedido de Borgatta. |

#### Cuentas de prueba de Acueducto: excluir del dashboard

| Tag | Clientes | Observación |
| --- | ---: | --- |
| `acueducto-test` | 84 | 82 también tienen `acueducto-rest`. 72 tienen pedidos, pero solo 7 gastaron más de $0: son cuentas de QA. |
| `acueducto-rest` | 82 | Mismo grupo. |
| `PRUEBA ACUEDUCTO` | 1 | |

**Para el dashboard:** excluir los clientes con estos tags y sus pedidos, si no lo hacen todas las métricas incluirán pedidos de prueba. Conservar los tags mientras sirvan de filtro.

#### Pruebas sin clientes: eliminar

`angel 123`, `aqui`, `aqui esta`, `desde wized nada otra vez`, `Etiqueta prueba`, `est`, `estosadf`, `estosadf 2`, `hola`, `nada`, `nada otra vez`, `nuevo`, `Nuevo test`, `otra vez`, `otra vez 2`, `PEPE`, `primer pedido shp hub`, `Prueba`, `Prueba Mali`, `re`, `real test`, `resturn 3`, `return`, `return 2`, `sdafdsf`, `test`, `test 1`, `test 1952`, `test 2`, `test 3`, `test newinterface`, `test nuevo`, `test nuevo s`, `test otra vez`, `test-con-viri`, `teste new`, `wized`, `wized + webflow`, `wized + webflow 2`, y once tags con nombres de persona (no se listan aquí; aparecen en la consulta de `customerTags`).

Los tags `wized`, `wized + webflow` y `asesro_viri` sugieren pruebas de un portal hecho con Wized y Webflow que asigna tags de asesor. Sin confirmar.

### Productos (33 tags)

Vienen de Plytix y se limpian allí.

#### Línea comercial y familia: conservar

| Tipo | Tags (productos) |
| --- | --- |
| Línea comercial | `Borgatta` (196), `Black` (131), `iLine` (25), `Prizma` (9), `Glint` (8) |
| Familia | `Brackets y tubos` (51), `Alambres` (38), `Ortopedia` (28), `Refacciones` (26), `Fresado` (25), `Refacciones y complementos` (25), `Bandas y accesorios` (24), `Pinzas e instrumentos` (22), `Piezas de mano` (16), `Accesorios para brackets` (14), `Protección` (13), `Elásticos` (12), `Articulador /Delta` (10), `Equipos 3D` (10), `Higiene` (10), `Resinas 3D` (10), `Adhesivos` (5), `Orthoimplantes` (4), `Educación Continua` (1), `Horquilla doblado con pin` (1) |

Revisar con catálogo: `Refacciones` y `Refacciones y complementos` podrían ser la misma familia, y `Horquilla doblado con pin` parece el nombre de un producto, no de una familia.

#### Funcionales: no tocar

| Tag | Productos | Uso |
| --- | ---: | --- |
| `odontograma` | 50 (38 activos) | Activa el selector odontograma y alimenta la colección automática "Bracket pieza suelta". Ver [odontograma](../assets/odontograma-doc.md). |
| `Productos nuevos` | 15 | Alimenta la colección automática "Productos nuevos". |

#### Restos de apps y promociones: eliminar

| Tag | Productos | Observación |
| --- | ---: | --- |
| `25 Off 5to partido` | 1 (borrador) | Promoción vencida. |
| `globo-product-options` | 1 (borrador) | Restos de la app Globo Product Options. |
| `option-set-1389107-checkbox-1` | 1 (borrador) | Restos de Globo. |
| `Preventa` | 1 (borrador) | |
| `VIP` | 2 (borrador) | Ver la función VIP en clientes. |
| `AMIC` | 1 (activo) | Confirmar con la campaña AMIC. |

#### Colecciones automáticas que apuntan a tags inexistentes

Están vacías porque ningún producto tiene esos tags: "Descuentos" (`Descuento`), "Más vendidos" y sus dos variantes (`Más vendido`, `Higiene Bucal`, `Protección`), "Buen Fin" (`BUENFIN10/15/20`), "Pinzas e instrumentos Buen Fin" y "Latapi - Rootmate - Borgatta". No es limpieza de tags, pero conviene revisarlas en el mismo ticket.

## Limpieza ejecutada (2026-11-30)

José revisó la lista y marcó 40 tags de pedidos, 85 de clientes y 6 de productos para borrar. Lo demás se conserva o queda en duda.

### Criterios confirmados por José

- Los pedidos de prueba se **unifican en `acueducto-test`** antes de quitar sus otros tags, para que el dashboard los excluya con un solo filtro. Se considera pedido de prueba cualquiera que tuviera un tag de prueba o de asesor de prueba (incluido `asesor:Acueducto`), esté cancelado o vigente.
- `acueducto-test` se conserva en clientes y pedidos. `acueducto-rest` y `PRUEBA ACUEDUCTO` se quitan.
- `asesor:Acueducto` y los asesores de prueba se quitan de clientes y pedidos, sin reasignar.
- Los tags de Globo (`globo-product-options`, `option-set-1389107-checkbox-1`) se conservan: están en el producto oculto "Deseas agregar exibidor?" de Globo Product Options, cuyo app embed sigue activo.
- `AMIC` en productos se iba a quitar en Plytix. Al confirmarse que es un evento, José decidió conservarlo.

### Resultado

Con `read_all_orders` se vieron los 12.622 pedidos desde 2023-05-30. Casi todos los pedidos con tags de prueba eran QA: de los 423 con `asesor:Acueducto`, 398 estaban cancelados; de los 113 con `Pruebas`, 109.

| Recurso | Registros modificados | Cambio |
| --- | ---: | --- |
| Pedidos | 622 | Se agregó `acueducto-test` a 486 y se quitaron 635 tags: `asesor:Acueducto` (423), `Pruebas` (113), `asesor:Asesor test` (24), `Prueba Acueducto` (11), `asesor:testCodeREVIEW` (10) y 34 tags más con 1 a 5 pedidos cada uno. |
| Clientes | 97 | Se quitaron 109 tags: `acueducto-rest` (82), `asesor:Acueducto` (15), `asesor:Asesor test` (5) y siete más con 1 cliente cada uno. |
| Productos | 4 | Se quitó `VIP` de "Test Vip" y "Test Vip 2", `Preventa` de "Producto Test Link" y `25 Off 5to partido` de "Test Acueducto" (productos de prueba sin SKU). |

Verificación: se releyeron los 723 registros uno por uno y todos tienen los tags esperados, sin errores en las mutaciones. `acueducto-test` queda en 669 pedidos: 596 cancelados, reembolsados o anulados y 73 vigentes. La lista de tags de pedidos bajó de 66 a 27 al momento.

Las listas de sugerencias de **clientes y productos** siguen mostrando los tags borrados, aunque ningún registro los tiene. Shopify no ofrece una API para depurarlas. Volver a revisar si desaparecen solas; no afectan las métricas.

Quedan en duda: `asesor:ODI-000001`, `asesor:ODI-000005`, `asesor:0D1-000001` (pedidos) y `academy-member`, `VIP`, `cyber-monday-2026-testers`, `esmeralda-email-send-again`, `BON_esmeralda`, `SNC`, `SCN` y los `ODI-*` (clientes). José confirmó después que `AMIC`, `ALTATECNICA` y `AMOP` son eventos de Borgatta y se conservan, también `AMIC` en el producto. El 2026-12-14 Borgatta pidió quitar los ODI (ver [Asesores](#asesores)) y José cerró el resto (ver [Preguntas abiertas](#preguntas-abiertas)).

**Para el dashboard:** excluir los pedidos con `acueducto-test` y los clientes con `acueducto-test`.

## Limpieza de ODI y asesor:Acueducto (2026-12-14)

Autorizada por José el 2026-12-14, a pedido de Borgatta. Se hizo con el CLI (`tagsRemove`), con los scopes `write_customers`, `write_orders` y `read_all_orders`.

| Recurso | Registros modificados | Tags quitados |
| --- | ---: | --- |
| Pedidos | 26 | `asesor:0D1-000001` (14), `asesor:ODI-000005` (9), `asesor:ODI-000001` (2), `asesor:Acueducto` (1, pedido #13776) |
| Clientes | 10 | `ODI-000002` (3), `asesor:0D1-000001` (2), `asesor:ODI-000005` (2), `ODI-000005` (2), `asesor:ODI-000001` (1), `ODI-000001` (1), `ODI-000006` (1), `asesor:Acueducto` (1) |

- Los 25 pedidos con ODI son ventas pagadas, del 2025-11-26 al 2026-12-01, y 9 de ellos son pedidos recurrentes de Appstle. No se les agregó `acueducto-test`: son ventas reales que ahora quedan sin asesor.
- Verificación: se releyeron los 36 registros y todos tienen los tags esperados. No quedan pedidos ni clientes con esos tags, y la lista de tags de pedidos bajó de 28 a 24.
- El respaldo con los tags previos de cada registro quedó fuera del repo, en el scratchpad de la sesión.

## Decisiones e historial

- 2026-11-30: inventario inicial (PRO-2527). Solo lectura; no se modificó nada en Shopify.
- 2026-11-30: regla nueva: Acueducto solo usa `acueducto-test` (decisión de José).
- 2026-11-30: José decidió qué tags borrar y se ejecutó la limpieza con el CLI (ver "Limpieza ejecutada"). La lista de cambios por registro quedó fuera del repo, en el scratchpad de la sesión.
- 2026-11-30: José confirma que `AMIC`, `ALTATECNICA` y `AMOP` son eventos de Borgatta; sus tags son correctos y se conservan, incluido `AMIC` en el producto activo.
- 2026-12-04: respuesta del equipo de Acueducto: no hay lista oficial de asesores (referencia: Airtable y Controlador de órdenes); los `ODI-*` no están en el Airtable; `asesor:0D1-000001` sería un error de captura de `ODI-000001`; nadie sabe qué es `SNC`. Se pregunta a Borgatta.
- 2026-12-14: respuesta de Borgatta: los códigos CDMEX, GDL y MTY son correctos (los parecidos son personas de zonas distintas); los ODI son asesores de odontología digital que ya no atienden la tienda y piden quitarlos. José indica que `SNC` es un tag interno de Borgatta y se conserva. Revisión de solo lectura: 12 tags ODI en 9 clientes y `asesor:Acueducto` de vuelta en 1 cliente y 1 pedido (#13776).
- 2026-12-14: con autorización de José se quitaron los tags ODI de 25 pedidos y 9 clientes, y `asesor:Acueducto` del pedido #13776 y de su cliente (ver "Limpieza de ODI y asesor:Acueducto").
- 2026-12-14: José cierra las preguntas abiertas. `SCN` es un error de `SNC` y solo debe quedar `SNC`. El origen de los tags de asesor, Academy, VIP, Esmeralda, Joy, las familias del catálogo y las colecciones vacías se dejan como están, sin preguntarlo a Borgatta. Revisión de solo lectura: `SCN` ya está en 5 clientes.
- 2026-12-14: José explica que `SNC` significa "suscripción no concretada". Con su autorización, `SCN` se cambió por `SNC` en los 5 clientes. Ticket PRO-2527 cerrado.

## Referencias

- [Acceso a la Admin API](acceso-admin-api.md)
- [Revisión de Plytix](plytix.md)
- [Documentación del odontograma](../assets/odontograma-doc.md)
