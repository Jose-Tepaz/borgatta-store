# Onboarding para el equipo

Estado: borrador; permisos del equipo pendientes de confirmar.
Última actualización: 2026-12-01.
Fuente: configuración del repositorio y José.
Responsable: José.

## Objetivo y alcance

Qué necesita una persona nueva para resolver tickets de la tienda Borgatta con Claude Code o Codex, usando este repositorio como fuente de reglas, documentación y skills.

## Accesos necesarios

Cada persona usa sus propias cuentas. No compartir contraseñas ni tokens por chat ni guardarlos en el repo.

| Acceso | Para qué | Quién lo da |
| --- | --- | --- |
| GitHub: colaborador en `Jose-Tepaz/borgatta-store` | Clonar, crear ramas y PRs | José |
| GitHub: lectura de `Jose-Tepaz/shopify-discounts-skill` (si es privado) | Instalar el plugin `shopify-discounts` | José |
| Shopify: cuenta de staff en `borgattastore.myshopify.com` con permisos de themes | Shopify CLI (`theme dev`, `pull`, `push` a QA) | Pendiente de confirmar |
| Shopify CLI autorizado (`shopify store auth`, ver [Acceso a la Admin API](acceso-admin-api.md)) | Consultas de lectura de la Admin API | La propia persona, con su cuenta |
| Linear: cuenta con acceso al workspace `acueducto` (tickets `PRO-xxxx`, ver [Linear](#linear)) | Leer tickets y comentarios de QA desde el agente | Pendiente de confirmar |
| Google Sheet del catálogo y Plytix (solo si trabaja catálogo) | Diagnóstico de catálogo | Pendiente de confirmar |

## Procedimiento

0. Instalar Node.js (para `npx`, que usa el Dev MCP) y Shopify CLI (`npm install -g @shopify/cli`).
1. Clonar el repo y trabajar desde `development`: `git clone https://github.com/Jose-Tepaz/borgatta-store.git`.
2. Abrir la carpeta con Claude Code (app de escritorio o terminal) o con Codex. `CLAUDE.md` (o `AGENTS.md` en Codex, que es un enlace al mismo archivo) y las skills de `.agents/skills/` se cargan solas.
3. Al abrirlo en Claude Code, aceptar el marketplace `shopify-discounts-skill`, los plugins sugeridos (`shopify-discounts`, `linear`) y los servidores MCP de `.mcp.json` (`shopify-dev-mcp`, `shopify-storefront` y `linear-acueducto`). Para editar datos de la tienda se usa la Shopify CLI, ver [Acceso a la Admin API](acceso-admin-api.md).
4. Autorizar la CLI de Shopify con la propia cuenta (paso 3 de [Acceso a la Admin API](acceso-admin-api.md)).
5. Conectar Linear al workspace `acueducto`: en `/mcp`, elegir `linear-acueducto`, autenticarse con la propia cuenta y, si Linear pregunta, seleccionar **acueducto**. Comprobar pidiendo al agente un ticket PRO conocido (por ejemplo, `PRO-2162`). Detalle en [Linear](#linear).
6. Probar: pedir al agente "¿qué skills tienes disponibles?" y luego resolver un ticket ya cerrado con la skill `borgatta-ticket` para comprobar que no hace falta preguntar nada fuera de la documentación.

## Linear

Los tickets de Borgatta llegan en dos workspaces de Linear:

| Tickets | Workspace | URL |
| --- | --- | --- |
| `PRO-xxxx` (tickets de Acueducto para Borgatta) | `acueducto`, equipo Central | `linear.app/acueducto/issue/PRO-…` |
| `JTS-xxxx` (tickets internos, p. ej. JTS-1296) | VST Studio | `linear.app/vsstudio/issue/JTS-…` |

- Los `PRO` se leen con el servidor MCP `linear-acueducto`, declarado en `.mcp.json` (`https://mcp.linear.app/mcp`). El archivo no guarda tokens: cada persona se autentica con su propia cuenta y la sesión queda solo en su máquina.
- El plugin `linear` (activado en `.claude/settings.json`) se conecta al workspace que se elija al autorizarlo. Si la cuenta tiene varios workspaces, puede quedar en otro y no ver los `PRO`.
- Si `linear-acueducto` responde "Could not find referenced Issue" con un `PRO` que existe, está autenticado en otro workspace: limpiar su autenticación en `/mcp` y volver a autenticarse eligiendo **acueducto**.
- Codex no lee `.mcp.json`. Para leer tickets desde Codex, agregar el mismo servidor (`https://mcp.linear.app/mcp`) en la configuración de MCP de Codex.
- Leer tickets no autoriza escribir en ellos: comentar o cambiar el estado solo cuando lo pidan (ver [borgatta-ticket](../.agents/skills/borgatta-ticket/SKILL.md)).

## Quién autoriza qué

Las reglas de [CLAUDE.md](../CLAUDE.md) exigen autorización explícita para subir themes (también a QA), publicar, sincronizar Plytix y escribir datos en Shopify. Hoy esa autorización la da José.

Para marcar clientes, pedidos o productos de prueba en la tienda, Acueducto usa solo el tag `acueducto-test` ([CLAUDE.md](../CLAUDE.md#tags-de-acueducto-en-shopify)).

**Pendiente de confirmar:** si algún miembro del equipo podrá autorizar por sí mismo acciones acotadas (por ejemplo, `theme push` al theme de QA). Hasta que se registre aquí, toda escritura fuera del repo local requiere autorización de José.

## Pendientes

- Permisos del equipo en Shopify, Linear, Sheet y Plytix.
- Delegación de autorizaciones (sección anterior).
- Si se mantiene el plugin `linear` en `.claude/settings.json`: con `linear-acueducto` en `.mcp.json`, para los tickets `PRO` es redundante.

## Decisiones e historial

- 2026-12-01: los tickets `PRO` se leen con el servidor MCP `linear-acueducto`, declarado en `.mcp.json`. El plugin `linear` de José había quedado en VST Studio y no encontraba los `PRO`. Verificado leyendo `PRO-2162` y su comentario de QA. Decisión de José.
- 2026-11-30: las skills de Borgatta se unificaron en este repo (`.agents/skills/`, expuestas a Claude en `.claude/skills/`). `borgatta-themes` se fusionó en `borgatta-promociones` y `borgatta-theme`. `shopify-discounts` queda como plugin externo.

## Referencias

- [Índice de documentación](README.md)
- [CLAUDE.md](../CLAUDE.md)
