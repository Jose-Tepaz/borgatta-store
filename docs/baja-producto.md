# Baja de un producto del catálogo

Estado: confirmado con la baja de BOR-522 (2026-12-10 y 2026-12-11). Los puntos marcados como pendientes o inferidos no se han verificado.
Última actualización: 2026-12-11.
Fuente: baja de `BOR-522` y su padre `GCP-BOR-88001`, pedida y autorizada por José. Lectura del Sheet, de Plytix y de la Admin API de Shopify durante esa baja.
Responsable: pendiente de confirmar.

## Objetivo y alcance

Cómo sacar un producto del catálogo de Borgatta en sus tres sistemas: el Sheet de catálogo («Excel»), Plytix y Shopify México. El flujo general está en [Gestión del catálogo](gestion-catalogo.md).

No cubre los brackets de pieza suelta: no pasan por Plytix y se administran directo en Shopify (ver [Brackets pieza suelta](brackets-pieza-suelta.md)).

## Reglas y contexto

- **Hay dos tipos de baja.** Elegir con quien la pide antes de empezar.
  - **Solo de un destino (reversible):** se cambia a `NO INCLUIDO` la columna del destino en Master (por ejemplo AO `Shopify México` y AP `Catálogo México`). El producto sigue en el Sheet y en Plytix, y en los demás destinos (por ejemplo `Test Products`).
  - **Total:** se borran las filas en Master y los productos en Plytix. El producto sale de todos los destinos. En Plytix no se puede deshacer.
- **Shopify no se actualiza solo.** El canal `Shopify México` envía lo que está en la lista `Shop Mexico`. Su configuración no tiene una opción para los productos que salen de la lista, así que el producto queda en Shopify como estaba. Hay que archivarlo aparte.
- **En Shopify, primero se archiva; borrar es opcional.** Archivar (`status: ARCHIVED`) quita el producto de la tienda y de todos los canales, y se puede revertir. Borrar (`productDelete`) no se puede deshacer: los pedidos antiguos conservan nombre, SKU y precio, pero pierden el enlace al producto, y los reportes por producto quedan incompletos. Se borra solo si quien pide la baja lo decide expresamente. Así se hizo con BOR-522 el 2026-12-11.
- **Si el SKU es la única variante, también se da de baja el padre.** Revisar en Master la columna `Variación de` y buscar las demás filas que apunten al mismo padre.
- **Almacen depende de Master por número de fila.** Las columnas B, D y F de Almacen tienen fórmulas del tipo `=( Master!A581)`, `=( Master!F581)` y `=( Master!AC581)`. Al borrar una fila de Master, la fila de Almacen que la referencia queda en `#REF!`. Es probable que así se originaran los cientos de `#REF!` que ya hay en Almacen (ver [Análisis del catálogo](analisis-catalogo.md)). Almacen no se edita sin autorización expresa.
- **Cada paso es una escritura autorizada.** Editar el Sheet, borrar en Plytix y archivar en Shopify requieren autorización explícita de José para ese producto y ese destino, según las [restricciones de operación](../CLAUDE.md). La baja total es irreversible en Plytix: confirmarla aparte, nombrando los SKU.

## Procedimiento

### 1. Identificar el producto

1. Buscar el SKU en Master y anotar la fila, su padre (`Variación de`) y si el padre tiene otras variantes.
2. Buscar el producto en Shopify por SKU y anotar el ID y el estado:

   ```bash
   shopify store execute --store borgattastore.myshopify.com --query '{ productVariants(first: 5, query: "sku:BOR-522") { nodes { sku product { id title status } } } }'
   ```

3. Buscar el SKU y el padre en Plytix (buscador de la vista de productos).

### 2. Baja de un destino (reversible)

1. En Master, cambiar a `NO INCLUIDO` las columnas de los destinos acordados, en la fila de la variante y en la del padre. No tocar las demás columnas.
2. En Plytix, poner el mismo valor en los atributos equivalentes de los dos productos, para no esperar a la importación de las 09:00.
3. Comprobar que ninguno de los dos aparece en la Smart List `Shop Mexico`.
4. Archivar en Shopify y, si se decidió, borrar (paso 4).

### 3. Baja total (irreversible en Plytix)

El orden importa: **primero el Sheet, después Plytix.** Si se borra antes en Plytix, la importación diaria de las 09:00 vuelve a traer el producto desde el Sheet. Esto se infiere del flujo y no se ha probado.

1. **Revisar qué apunta a las filas.** En el Sheet, abrir *Buscar y reemplazar*, elegir *Todas las hojas*, activar *Buscar con expresiones regulares* y *Buscar también en fórmulas*, y buscar las filas. Ejemplo para las filas 583 y 584:

   ```text
   Master'?!\$?[A-Z]{1,2}\$?58[34]([^0-9]|$)
   ```

   Usar solo **Buscar**, nunca *Reemplazar*. Anotar las celdas que quedarán en `#REF!` y avisarlo antes de borrar.
2. **Borrar las filas en Master.** Ir al rango con el cuadro de nombre (por ejemplo `Master!A583:AB584`) y confirmar que las filas son las esperadas justo antes de borrar. Otra persona puede estar editando y las filas se mueven. Luego, clic derecho → *Eliminar filas seleccionadas*. Master suele tener un filtro activo; seleccionar solo filas visibles y contiguas.
3. **Comprobar el CSV que lee el feed.** Abrir la URL del feed (ver [Revisión de Plytix](plytix.md)) y confirmar que ya no contiene los SKU.
4. **Borrar en Plytix.** En la vista de productos, buscar el SKU, marcar la casilla y usar el ícono de papelera de la barra inferior. El diálogo «Delete 1 product» avisa que se borran también las variantes vinculadas y que no se puede deshacer. Pide escribir `DELETE`. Borrar la variante y después el padre. Confirmar que el buscador no los encuentra y que el total de productos bajó.
5. Archivar en Shopify y, si se decidió, borrar (paso 4).

Para recuperar un producto borrado habría que restaurar las filas desde el historial de versiones del Sheet y esperar la importación del día siguiente. Los datos que solo existían en Plytix, como imágenes subidas allí, no se recuperan.

### 4. Archivar o borrar en Shopify

1. Comprobar que la sesión de la CLI tiene `write_products` efectivo (ver [Acceso a la Admin API](acceso-admin-api.md)):

   ```bash
   shopify store execute --store borgattastore.myshopify.com --query '{ currentAppInstallation { accessScopes { handle } } }'
   ```

2. Validar la mutation con el Shopify Dev MCP, mostrarla con el producto afectado y ejecutarla tras la autorización:

   ```bash
   shopify store execute --store borgattastore.myshopify.com --allow-mutations --query 'mutation { productUpdate(product: { id: "gid://shopify/Product/<ID>", status: ARCHIVED }) { product { id title status updatedAt } userErrors { field message } } }'
   ```

3. Releer el producto y confirmar `ARCHIVED`.
4. **Solo si se decidió borrar** (no se puede deshacer): antes, revisar si tiene pedidos. `read_orders` solo muestra los últimos 60 días. Después, validar la mutation, mostrarla y ejecutarla tras la autorización:

   ```bash
   shopify store execute --store borgattastore.myshopify.com --allow-mutations --query 'mutation { productDelete(input: { id: "gid://shopify/Product/<ID>" }, synchronous: true) { deletedProductId userErrors { field message } } }'
   ```

   Releer: `product(id: …)` debe devolver `null`, y buscar el SKU en `productVariants` no debe dar resultados. El 2026-12-11 bastó la sesión con `write_products`.

## Excepciones y validación

- **Verificar después de la corrida del canal (~09:15, hora de Ciudad de México).** Releer el producto en Shopify: debe seguir `ARCHIVED` y con el mismo `updatedAt`. El 2026-12-11 el canal no lo tocó.
- **`ACCESS_DENIED` al archivar.** Si `accessScopes` no incluye `write_products`, falta el permiso de staff de quien hizo el login, no el scope. Ver [Acceso a la Admin API](acceso-admin-api.md).
- **Ediciones simultáneas en el Sheet.** Volver a leer las filas inmediatamente antes de borrar.

## Pendientes

- Si la importación del feed crea productos nuevos en Plytix o solo actualiza los existentes. Esto confirmaría el orden Sheet → Plytix.
- Si conviene limpiar los `#REF!` de Almacen o cambiar sus fórmulas para que no dependan del número de fila. Requiere autorización: el 2026-12-11 José pidió no tocar Almacen.

## Decisiones e historial

- 2026-12-10: `BOR-522` (Posicionador de brackets) y su padre `GCP-BOR-88001` (Instrumentos para brackets de autoligado) pasan a `NO INCLUIDO` en Shopify México y Catálogo México, en el Sheet y en Plytix. `Test Products` se dejó `INCLUIDO`. La primera reautorización de la CLI no bastó: el usuario de staff solo tenía permiso para ver productos.
- 2026-12-11: se archiva el producto en Shopify, después de que José recibiera el permiso de staff. José pide la baja total: se borran las filas 583 y 584 de Master y los dos productos en Plytix. Las filas 692 y 696 de Almacen quedan en `#REF!`. Tras la corrida del canal, el producto sigue archivado.
- 2026-12-11: José decide borrar también el producto en Shopify. No había pedidos con BOR-522 en los últimos 60 días; los anteriores no se pudieron consultar. Se ejecuta `productDelete` y la relectura confirma que el producto ya no existe.

## Referencias

- [Gestión del catálogo](gestion-catalogo.md)
- [Revisión de Plytix](plytix.md)
- [Análisis del catálogo](analisis-catalogo.md)
- [Acceso a la Admin API](acceso-admin-api.md)
