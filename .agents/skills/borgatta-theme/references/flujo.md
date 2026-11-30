# Flujo de edición y promoción

Aplicar primero las reglas vigentes de `CLAUDE.md` del checkout; este archivo las resume y añade lo aprendido del historial.

## Lecciones del historial del repo

- **Editor y Git divergen.** Varios PR solo sincronizaron contenido de live o conservaron templates editados en Shopify. El checkout no es copia completa del contenido actual.
- **Capacidad y contenido son capas distintas.** Añadir formatos de imagen a Kits Grid fue código; configurar una cuadrícula promocional en el home fue contenido.
- **Los fallbacks importan.** Los banners de colección por metafields se corrigieron para no usar la imagen de colección como banner por defecto, y para leer el tipo real del metaobject.
- **No reactivar por arrastre.** Tras centralizar badges y avisos, el cierre de promociones mostró que subir JSON histórico puede reactivar settings viejos.
- **Código compartido ≠ configuración de theme** (regla confirmada el 2026-11-18, `docs/themes-campanas.md`). Las diferencias deliberadas de configuración entre live, Development y themes de campaña no son desincronización.

Son evidencias de decisiones concretas, no permisos permanentes ni garantía del estado remoto.

## Inicio de una implementación

1. Leer la documentación relacionada y `git status`. Preservar trabajo ajeno (puede haber archivos sin commitear de otra tarea) y no mezclarlo.
2. Crear rama nueva desde la última `development` con `feature/`, `fix/`, `chore/` o `hotfix/`. No commitear directo en `development`, `staging` o `main`.
3. Consultar themes con `shopify theme list --store=borgattastore.myshopify.com --json` y bajar live a una carpeta temporal (nunca encima del checkout). Comparar con `development` excluyendo docs, `.git` y archivos locales.
4. **Clasificar las diferencias:**
   - Código compartido (secciones, snippets, schema, assets, locales): si diverge, PR de sync aparte antes de la feature.
   - Configuración del editor (valores en templates JSON, `config/settings_data.json`): identificar si es deliberada del destino. Preservarla; no copiarla a otros themes ni borrarla para conseguir igualdad.
5. Si QA/Development tiene ediciones propias, compararlas también. No sustituir live por QA como fuente de verdad. La rama `development` y el theme Development no son el mismo estado.
6. Registrar la línea base de `shopify theme check`. No hay suite automatizada; no inventar un build con npm.

## Preparación y revisión

- Un cambio lógico por PR, destino `development`. Promociones `development → staging` y `staging → main` en PR separados.
- Justificar en el PR cualquier cambio a `assets/theme.js`, `assets/custom.js` y `config/settings_data.json`.
- Strings traducibles visibles: actualizar los siete locales (`en.default`, `es`, `fr`, `de`, `pt-BR`, `ja`, `nb`), con sufijo `_html` si llevan HTML. Los copies que son contenido del editor no se convierten en claves.
- Theme Check antes/después: no subir el conteo respecto a la base actual.
- No sobrescribir un JSON completo para cambiar una card: mantener secciones, bloques, IDs, orden, estados y referencias a imágenes/apps.
- Los datos van antes que el código: crear definiciones y datos en Shopify (si está autorizado) antes de subir código que los lea. Si falta autorización, anotarlo en el PR y dejar la implementación preparada.

## QA y merge

Antes de subir: presentar archivos, tienda y theme exactos; verificar por JSON que el ID no sea live. IDs de referencia en `CLAUDE.md`; nunca usarlos sin verificar.

Con autorización vigente, subir solo los archivos necesarios (`--only`). Revisar el preview real en escritorio y móvil: imágenes, recorte, copy, CTA, orden, casos vacíos y destinos de enlace. Documentar lo observado y lo no probado.

Antes de mergear: Theme Check sin problemas nuevos y, para UI, preview revisado. Sin QA autorizado, la implementación puede quedar preparada, pero el PR no se marca listo para merge.

Antes de `git push` o `gh pr`: `gh auth status` con `Jose-Tepaz` activa (no `JoseTepazE`). Todo PR requiere aprobación salvo autorización explícita para mergear a `development`; sin `--admin` ni saltar protecciones. Staging y main siempre con aprobación. Borrar la rama al mergear. No force-push a ramas protegidas, no saltar hooks, no reescribir commits compartidos.

## Promoción a live

Requiere autorización propia y los PR de promoción. Volver a bajar live justo antes y confirmar que solo difieren los archivos a subir; si hay dudas, `--only`. Nunca `theme push --live` ni push completo fuera de la promoción acordada.

Después de subir: bajar otra vez el destino y comprobar que **el código compartido enviado coincide con `development` y que el destino conserva su configuración aprobada**. No exigir igualdad de configuración de campañas. Normalizaciones de Shopify o diferencias inesperadas se documentan y reconcilian por PR, sin sobrescribirlas a ciegas.

Al guardar conocimiento en el repo, seguir `docs/plantilla.md`, actualizar fecha e índice y no incluir secretos ni datos personales.

---
Análisis basado en `CLAUDE.md` y el historial del repo hasta el PR #44 (2026-11-18).
