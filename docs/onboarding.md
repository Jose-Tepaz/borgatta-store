# Onboarding para el equipo

Estado: borrador; permisos del equipo pendientes de confirmar.
Última actualización: 2026-11-30.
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
| Linear (workspace donde llegan los tickets) | Leer tickets desde el agente | Pendiente de confirmar |
| Google Sheet del catálogo y Plytix (solo si trabaja catálogo) | Diagnóstico de catálogo | Pendiente de confirmar |

## Procedimiento

0. Instalar Node.js (para `npx`, que usa el Dev MCP) y Shopify CLI (`npm install -g @shopify/cli`).
1. Clonar el repo y trabajar desde `development`: `git clone https://github.com/Jose-Tepaz/borgatta-store.git`.
2. Abrir la carpeta con Claude Code (app de escritorio o terminal) o con Codex. `CLAUDE.md` (o `AGENTS.md` en Codex, que es un enlace al mismo archivo) y las skills de `.agents/skills/` se cargan solas.
3. Al abrirlo en Claude Code, aceptar el marketplace `shopify-discounts-skill` y los plugins sugeridos (`shopify-discounts`, `linear`) y los servidores MCP de `.mcp.json` (`shopify-dev-mcp` y `shopify-storefront`). Para editar datos de la tienda se usa la Shopify CLI, ver [Acceso a la Admin API](acceso-admin-api.md).
4. Autorizar la CLI de Shopify con la propia cuenta (paso 3 de [Acceso a la Admin API](acceso-admin-api.md)).
5. Probar: pedir al agente "¿qué skills tienes disponibles?" y luego resolver un ticket ya cerrado con la skill `borgatta-ticket` para comprobar que no hace falta preguntar nada fuera de la documentación.

## Quién autoriza qué

Las reglas de [CLAUDE.md](../CLAUDE.md) exigen autorización explícita para subir themes (también a QA), publicar, sincronizar Plytix y escribir datos en Shopify. Hoy esa autorización la da José.

**Pendiente de confirmar:** si algún miembro del equipo podrá autorizar por sí mismo acciones acotadas (por ejemplo, `theme push` al theme de QA). Hasta que se registre aquí, toda escritura fuera del repo local requiere autorización de José.

## Pendientes

- Permisos del equipo en Shopify, Linear, Sheet y Plytix.
- Delegación de autorizaciones (sección anterior).

## Decisiones e historial

- 2026-11-30: las skills de Borgatta se unificaron en este repo (`.agents/skills/`, expuestas a Claude en `.claude/skills/`). `borgatta-themes` se fusionó en `borgatta-promociones` y `borgatta-theme`. `shopify-discounts` queda como plugin externo.

## Referencias

- [Índice de documentación](README.md)
- [CLAUDE.md](../CLAUDE.md)
