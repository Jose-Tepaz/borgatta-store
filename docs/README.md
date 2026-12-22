# Documentación de Borgatta

Base de conocimiento para ayudar con la operación de la tienda y el mantenimiento de su theme. Aquí se registran los procesos reales del negocio y el contexto necesario para trabajar con Codex y Claude.

## Índice

- [Onboarding para el equipo](onboarding.md): accesos, conectores, primeros pasos y quién autoriza qué.
- [Acceso a la Admin API](acceso-admin-api.md): scopes autorizados, cómo reautorizar el CLI y reglas de uso; incluye la verificación de la whitelist de Cyber Monday.
- [Material gráfico Cyber Monday](cyber-monday-ui.md): implementación local de banner y portadas de PRO-2514, archivos de subida y video pendiente.
- [Theme Cyber Monday 2026](cyber-monday-theme.md): preview, chips y configuración exclusiva de campaña.
- [Home Cyber Monday (primera versión)](cyber-monday-home.md): cuadrícula `banner-grid` y subpágina 5+1 del 18 de noviembre; el home vigente es el de Material gráfico Cyber Monday.
- [Themes compartidos y campañas](themes-campanas.md): promoción de código común y aislamiento de la configuración de cada campaña.

- [Promociones finalizadas](promociones-finalizadas.md): páginas ocultas, badges apagados y estado de Joy y el aviso B-Silk.
- [Ticket Cyber Monday](ticket-cyber-monday.md): alcance de Acueducto, dependencias de Borgatta y criterios de aceptación; creado en Linear como JTS-1296.
- [Contexto de la tienda](contexto-tienda.md): información confirmada y temas por documentar.
- [Gestión del catálogo](gestion-catalogo.md): flujo Excel → Plytix → Shopify, lista global y canal principal.
- [Baja de un producto](baja-producto.md): cómo sacar un producto del Sheet, Plytix y Shopify, baja parcial o total, y qué se rompe en Almacen.
- [Brackets pieza suelta](brackets-pieza-suelta.md): alta directa en Shopify (sin Plytix) de los productos del odontograma, mapeo del excel de carga y validación.
- [Revisión de Plytix](plytix.md): feed diario, lista principal, canal, mapeo y advertencias observadas.
- [Análisis del catálogo](analisis-catalogo.md): pestañas, campos, fórmulas verificadas y hallazgos de la consulta del archivo.
- [Tags de la tienda](tags-tienda.md): inventario de tags de pedidos, clientes y productos, qué hace cada uno y propuesta de limpieza (PRO-2527).
- [Beneficios para estudiantes](beneficios-estudiantes.md): archivos del theme, app, metafields y tags de los que depende el programa.
- [Plantilla de documento](plantilla.md): formato para registrar procesos, reglas y decisiones.
- [Documentación del odontograma](../assets/odontograma-doc.md): referencia técnica del selector de variantes.
- [CLAUDE.md](../CLAUDE.md): reglas del repositorio, despliegue y skills (`AGENTS.md` es un enlace a este archivo para Codex).

## Cómo organizar la información

Crear un archivo Markdown por tema, con nombres descriptivos en minúsculas y guiones, y agregarlo al índice. Por ejemplo: `pedidos-envios.md`, `atencion-clientes.md`, `promociones.md` o `apps-integraciones.md`. Estos son temas sugeridos, todavía no documentados.

Usar la plantilla y registrar únicamente lo que se conozca. Marcar lo que falte como **Pendiente de confirmar**; una propuesta no debe aparecer como una política vigente. Cuando un proceso cambie, actualizar su contenido, fecha y decisiones relevantes.

La documentación puede abarcar catálogo, inventario, pedidos, envíos, pagos, atención al cliente, marketing, reportes, aplicaciones y procedimientos del equipo. Mantener aquí el contexto operativo y enlazar las referencias técnicas donde ya existan.

No incluir credenciales ni datos personales de clientes. Para ejemplos, usar datos ficticios. La documentación no se publica en el storefront ni requiere desplegar el theme por sí sola.
