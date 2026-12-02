# Recetas de diagnóstico

Procedimientos de solo lectura para los casos frecuentes. Columnas, IDs y mapeos vienen de `analisis-catalogo.md` y `plytix.md` (2026-11-08): confirmar encabezados y configuración actuales antes de usarlos.

## Referencia rápida del Sheet (pestaña `Master`)

| Rango | Contenido |
| --- | --- |
| A | SKU |
| B | `Variación de` (SKU del padre) |
| F | `Label` → Title en Shopify |
| G:I | Nombres de opción 1–3 |
| AA | Descripción (puede tener HTML) |
| AB:AG | Precio público, moneda y precios finales por país; AD = MXN (USD × `Almacen!H8`) |
| AH:AM | Peso, dimensiones, peso volumétrico y final |
| AO | `Shopify México` (INCLUIDO / NO INCLUIDO) |

## 1. Un producto no aparece en Shopify

1. Buscar el SKU en `Master!A` exacto y sin espacios en los extremos; anotar fila(s).
2. Revisar `AO`: debe ser exactamente `INCLUIDO` (errores como `INLCUIDO` quedan fuera de un filtro de igualdad).
3. Si es variante, comprobar que el SKU de `Variación de` existe y no es el propio SKU (error `Parent X cannot be the product itself`).
4. En Plytix: el producto existe, está en la Smart List `Shop Mexico` y su último log de importación no tiene warning o error para esa línea.
5. Revisar `Status` y `Published` en Plytix: `Draft` se envía como borrador.
6. En el canal: último proceso `Finished / Success` posterior a la importación. Recordar que el ciclo es diario (~09:00 importación, ~09:15 canal, hora de CDMX observada).
7. En Shopify: buscar por SKU y por handle (`Handel Shop Mexico`), incluido borradores.

## 2. Un valor (precio, título, peso, descripción) no coincide

1. Leer en el Sheet valor mostrado **y** fórmula de la celda origen. Para precio MXN, revisar moneda y `Almacen!H8` (tipo de cambio del archivo).
2. Leer el atributo en Plytix y la fecha de su última actualización.
3. Revisar la regla del mapeo del canal: `ifprice` → `IFBLANK($ATT.PRECIO,0.0)` (vacío se envía como 0); peso → `IFBLANK($ATT.PESO,"0.1")`.
4. Si Shopify difiere de Plytix, comprobar si el último proceso del canal fue posterior al cambio y si el campo está mapeado (Compare at Price, Barcode y Vendor estaban sin asignar).
5. Si alguien lo editó directamente en Shopify, asumir que Plytix puede sobrescribirlo en la siguiente sincronización hasta demostrar lo contrario.

## 3. SKU duplicados o con espacios

1. Leer `Master!A` completo. Para cada SKU calcular versión recortada (`TRIM`) y contar repeticiones; reportar SKU original, versión recortada y filas.
2. Reportar por separado: duplicados exactos, duplicados solo tras recortar y SKU con espacios sin duplicado.
3. Para cada duplicado, comparar las filas columna por columna y señalar cuál difiere.
4. En el log de Plytix, ver qué acción tuvo cada línea (`Update / Success` no dice qué valor persistió). Revisar el producto en Plytix para saber cuál ganó.
5. Proponer la corrección por fila; no borrar ni fusionar filas sin autorización.

## 4. Advertencias o errores del feed

1. Abrir el log de la importación del día; filtrar `Warning` y `Error`.
2. Abrir el detalle de cada línea. El número de línea del log no es la fila del Sheet: localizar por SKU.
3. Clasificar por causa (padre igual al propio SKU, padre inexistente, valor inválido, etc.) y contar.
4. Comparar con logs anteriores para saber si es nuevo o recurrente.

## 5. Conteos que no cuadran (Sheet vs lista vs Shopify)

Comparar **por SKU**, no por totales: extraer SKU `INCLUIDO` del Sheet, SKU de la lista `Shop Mexico` y SKU publicados en Shopify; reportar diferencias de cada conjunto. Distinguir padres de variantes: el canal cuenta productos procesados, no filas.

## 6. Etiquetas y `odontograma`

El mapeo de Tags combina línea comercial, familia y atributos de producto nuevo y promociones; no incluye `odontograma` de forma explícita. Antes de proponer cambios en etiquetas o en esa transformación, comprobar en Shopify qué productos tienen `odontograma` y cómo el conector trata las etiquetas existentes. Perder ese tag desactiva el selector del theme (`odontograma-doc.md`).
