---
name: borgatta-catalogo
description: Diagnostica y prepara correcciones del catálogo de productos de Borgatta en el flujo Google Sheet («Excel») → Plytix → Shopify México. Úsala cuando un producto no aparece o aparece mal en Shopify, un precio, SKU, variante, etiqueta o descripción no coincide, hay SKU duplicados, falla el feed o el canal de Plytix, o hay que revisar listas, atributos o mapeos. No cubre el theme (usar borgatta-theme) ni badges o campañas (usar borgatta-promociones).
---

# Catálogo de Borgatta

Encontrar el origen y el efecto de una inconsistencia, preparar una corrección verificable y aplicar solo el alcance autorizado.

## Fuentes

Leer al empezar [las reglas de Borgatta](../../../CLAUDE.md), sección de catálogo y autorizaciones; mandan sobre esta skill. Luego, según la tarea:

- [gestion-catalogo](../../../docs/gestion-catalogo.md): flujo, enlace al Sheet y pendientes.
- [analisis-catalogo](../../../docs/analisis-catalogo.md): estructura, fórmulas y hallazgos del archivo.
- [plytix](../../../docs/plytix.md): IDs y enlaces de feed, lista y canal; mapeos observados.
- [baja-producto](../../../docs/baja-producto.md): sacar un producto del catálogo, de un destino o del todo.
- [odontograma](../../../assets/odontograma-doc.md): si se tocan etiquetas o atributos que usa el selector (tag `odontograma`).
- [recetas de diagnóstico](references/diagnostico.md): procedimientos para los casos frecuentes.
- [plantilla](../../../docs/plantilla.md): solo si hay que documentar.

Conteos, horarios, filas y errores de los documentos son observaciones fechadas: consultar las fuentes actuales antes de presentarlos como estado vigente. Si falta una fuente o un acceso, avanzar con la evidencia disponible y marcar qué queda sin verificar; no reconstruir configuraciones por suposición.

## Accesos

- **Sheet:** conector nativo de Google Sheets que lea rangos, valores y fórmulas. Una exportación fechada permite análisis parcial, no verifica estado actual ni integración.
- **Plytix:** lectura de feed, perfil de importación, productos, listas, canal, mapeos y logs, por conector o sesión de navegador autorizada. No asumir un MCP específico.
- **Shopify:** lectura de `borgattastore.myshopify.com` para contrastar lo publicado.

No pedir credenciales en el chat. Tener permisos de escritura en una cuenta no sustituye la autorización del alcance.

## Límites (resumen de CLAUDE.md)

- **Estructura del Sheet:** nunca agregar, borrar, renombrar, mover, ocultar o mostrar columnas, cambiar encabezados ni modificar fórmulas, tipos, formatos o validaciones en bloque sin autorización específica. Analizar o limpiar productos no la concede; editar celdas o filas también requiere que la tarea lo autorice.
- **Envíos:** nunca `Process`, `Process now`, reenvíos, resincronizaciones, limpiar caché del canal ni cambiar programaciones, listas conectadas o mapeos sin autorización de acción y destino.
- **Propagación:** una edición en Sheet o Plytix que la sincronización diaria llevará a Shopify requiere autorización que incluya esa propagación. No desactivar sincronizaciones por iniciativa propia.
- Antes de pedir autorización, mostrar el resultado concreto: valores o configuración afectados, origen, destino y vía de propagación.
- No guardar secretos ni datos personales de clientes.

## Método

1. Acotar el problema: productos, SKU, campos, sistema y destino.
2. Leer el estado actual acotado. En hojas, distinguir valor mostrado, fórmula y error; registrar pestaña y rango exactos. No confundir líneas de log con filas del Sheet.
3. Rastrear el dato: Sheet → feed y perfil efectivo → atributo Plytix → lista → canal y transformación → Shopify. Verificar clave de coincidencia, vacíos, duplicados y política de sobrescritura.
4. Comparar por identificador y distinguir filas, SKU únicos, padres, variantes y registros procesados. `Variación de` vacío no distingue por sí solo un simple de un padre. Conservar el SKU original; si se normaliza para analizar, declararlo y no asumir que Plytix lo hace.
5. Separar defecto observado, efecto demostrado e hipótesis: dos SKU iguales no prueban cuál persiste; un proceso exitoso no prueba que todo el catálogo esté bien; un error auxiliar no prueba efecto en Shopify.
6. Corregir en el origen. Antes de tocar Shopify directamente, comprobar si Plytix sobrescribe el campo. En etiquetas, preservar `odontograma`.

## Contexto a verificar

Flujo diario y unidireccional Sheet → Plytix → Shopify; nada inmediato ni bidireccional. `Shop Mexico` es la Smart List; `Shopify México` es a la vez el atributo de inclusión (`equals INCLUIDO`) y el nombre del canal: identificarlos por los IDs de `plytix.md`. Los demás destinos son catálogos, no tiendas con ventas.

Pendientes conocidos, investigar solo si son relevantes: pestaña `Hoja1` en la URL del feed frente a `Master`, perfil de importación efectivo, espacios y duplicados de SKU, padres que se referencian a sí mismos, conteos divergentes y campos sobrescritos. No convertir hallazgos históricos en reglas ni cambiar la URL del feed sin comprobar su respuesta.

## Entrega

Tabla de hallazgos: SKU/rango o ID, observación, efecto (confirmado o pendiente) y corrección propuesta, con fuente, fecha y límites de la lectura.

Con autorización, aplicar solo los campos y destinos acordados, releer y comparar lo esperado con lo obtenido. Un envío o reintento solo si está autorizado; si falla, diagnosticar antes de repetir.

Para documentar, actualizar el documento existente en el repo (español, fecha, índice) siguiendo su flujo de ramas y PR. Los documentos viven en este mismo repositorio, así que se editan directamente en `docs/`.
