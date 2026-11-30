# borgatta-catalogo

Skill para diagnosticar el catálogo de Borgatta (Google Sheet → Plytix → Shopify México). Este README es para personas; el agente usa `SKILL.md`.

La skill no concede accesos ni contiene el catálogo. Cada persona necesita sus propios accesos a Sheets, Plytix y Shopify conectados en su asistente (ver [onboarding](../../../docs/onboarding.md)).

## Estructura

```text
borgatta-catalogo/
├── SKILL.md
├── README.md
├── agents/openai.yaml          # metadatos para Codex
└── references/
    └── diagnostico.md          # recetas propias de la skill
```

La skill vive dentro del repo `borgatta-store` y enlaza con rutas relativas a `AGENTS.md`, `docs/` y `assets/odontograma-doc.md`. Para añadir otra fuente, enlazarla desde `SKILL.md` con ruta relativa; no copiar ni crear enlaces simbólicos.

## Uso

Al abrir el repo con Claude Code (`.claude/skills/`) o Codex (`.agents/skills/`) la skill se carga sola. Se invoca según el pedido, con `/borgatta-catalogo` en Claude Code o con `$borgatta-catalogo` en Codex.

## Ejemplos de uso

```text
Revisa los SKU duplicados del catálogo de Borgatta y prepara una propuesta de corrección, sin aplicar cambios.
```

```text
El precio de <SKU> en Shopify no coincide con el Excel. Encuentra el origen y la corrección.
```

```text
Compara los SKU marcados INCLUIDO en el Sheet con la lista Shop Mexico de Plytix y reporta diferencias.
```
