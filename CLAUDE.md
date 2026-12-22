# CLAUDE.md

Instrucciones para agentes (Claude Code, Codex y otros) que trabajan en este repositorio. Es la fuente única. `AGENTS.md` es un enlace simbólico a este archivo para que Codex y otros agentes lean lo mismo; editar siempre `CLAUDE.md`.

## Cómo empezar una tarea

- **Ticket o pedido nuevo:** usar la skill [`borgatta-ticket`](.agents/skills/borgatta-ticket/SKILL.md), que clasifica el pedido, lee la documentación que corresponde y deriva a la skill especializada.
- Persona nueva en el equipo: leer [onboarding](docs/onboarding.md) (accesos, conectores y quién autoriza qué).

## Skills del repositorio

Viven en `.agents/skills/` (Codex) y se exponen a Claude Code mediante el enlace `.claude/skills → ../.agents/skills`. Editarlas aquí, por PR, como cualquier otro archivo.

| Skill | Cuándo |
| --- | --- |
| [borgatta-ticket](.agents/skills/borgatta-ticket/SKILL.md) | Punto de entrada para tickets y pedidos nuevos. |
| [borgatta-theme](.agents/skills/borgatta-theme/SKILL.md) | Cambios del theme: cards, banners, secciones, templates, flujo de ramas/QA. |
| [borgatta-promociones](.agents/skills/borgatta-promociones/SKILL.md) | Badges, avisos, campañas, themes aislados y cierre de promociones. |
| [borgatta-catalogo](.agents/skills/borgatta-catalogo/SKILL.md) | Catálogo Sheet → Plytix → Shopify: productos, SKU, precios, feed. |
| `shopify-discounts` (plugin externo) | Descuentos y códigos en el admin. Se instala desde el marketplace `Jose-Tepaz/shopify-discounts-skill`. |

## Documentación de la tienda

Este repositorio también guarda conocimiento sobre la operación general de Borgatta, además del código del theme. El punto de entrada es [`docs/README.md`](docs/README.md).

- Al comenzar una tarea, leer el índice y consultar los documentos relacionados antes de proponer cambios o pedir información que ya esté registrada.
- Registrar procesos, reglas de negocio, herramientas y decisiones en `docs/`, en español y con enlaces desde el índice. Usar `docs/plantilla.md` como base.
- Distinguir información confirmada, propuestas y pendientes. No inventar procesos, responsables, configuraciones ni políticas; indicar fuente y fecha de verificación cuando se conozcan.
- Cuando el usuario pida guardar conocimiento o documentar un cambio, actualizar el documento correspondiente y su fecha. Evitar duplicar información; enlazar la documentación técnica existente, incluido `assets/odontograma-doc.md`.
- La documentación sirve de contexto, no como autorización para ejecutar acciones en Shopify u otros servicios. Mantener las reglas de Git y despliegue de este archivo.
- No guardar contraseñas, tokens, claves API ni datos personales de clientes. Referenciar dónde se administran los accesos sin copiar los secretos.

## Restricciones de operación y autorización explícita

Estas restricciones se aplican a Codex y Claude, tanto mediante interfaz como mediante API, conectores, scripts o CLI. Tienen prioridad sobre los pasos de ejecución automática descritos más abajo.

### Estructura del Excel / Google Sheet de catálogo

**Nunca modificar las columnas del catálogo sin autorización explícita y específica del usuario.** Esto incluye agregar, eliminar, renombrar, reordenar, mover, ocultar o mostrar columnas, cambiar encabezados y modificar en bloque sus fórmulas, tipos, formatos o validaciones. El archivo de referencia está enlazado en `docs/gestion-catalogo.md`.

Una solicitud de analizar, revisar, limpiar o corregir productos no autoriza cambios de columnas. Antes de solicitar autorización, preparar el detalle de las columnas afectadas, el cambio propuesto y su posible efecto sobre la importación de Plytix. No aplicar el cambio hasta contar con autorización para ese alcance. Esta regla tampoco concede permiso para editar celdas o filas sin que la tarea lo autorice.

### Envíos y actualizaciones a Shopify

**Nunca enviar datos, ejecutar sincronizaciones ni aplicar actualizaciones a Shopify sin autorización explícita del usuario para la acción y el destino.** La restricción incluye:

- Ejecutar `Process`, `Process now`, reenvíos o resincronizaciones en Plytix que distribuyan datos a Shopify; limpiar la caché del canal para forzar una resincronización.
- Activar o modificar programaciones, automatizaciones, listas conectadas o mapeos que provoquen o alteren un envío a Shopify, aunque el envío ocurra después.
- Actualizar directamente productos, variantes, precios, inventario, colecciones, etiquetas, metafields u otra configuración de Shopify mediante cualquier herramienta.
- Subir o publicar cambios del theme, también en QA o preview: `shopify theme push`, publicación de themes y `shopify theme dev` cuando suba cambios a un theme de desarrollo.
- Hacer cambios en el catálogo o en Plytix que la sincronización programada vaya a propagar a Shopify, salvo que la autorización incluya expresamente esa propagación.

Pedir revisar, analizar, preparar o corregir código local no autoriza un envío. Preparar primero el resultado revisable y explicar qué se enviará, a qué tienda o theme y por qué vía. Una autorización ya concedida para esa acción y alcance sigue siendo válida; no extenderla a otros destinos ni cambios. Autorizar un merge no equivale por sí solo a autorizar un despliegue o una sincronización.

Se permiten las consultas de lectura, la descarga para comparación, la documentación, los cambios locales autorizados y las validaciones locales que no escriban en Shopify. Revisar una programación existente no autoriza modificarla; estas reglas no ordenan desactivar las sincronizaciones que ya funcionan.

### Tags de Acueducto en Shopify

**El único tag que Acueducto puede usar en la tienda es `acueducto-test`** (decisión de José, 2026-11-30). Sirve para marcar los clientes, pedidos o productos de prueba, para que el dashboard de Borgatta los excluya con un solo filtro.

- No crear otros tags de prueba (`test`, `Pruebas`, `Prueba Acueducto`, nombres de persona…) ni de asesor (`asesor:Acueducto`, `asesor:Asesor test`…).
- Si una campaña necesita un segmento o una whitelist de prueba, usar `customer_tags CONTAINS 'acueducto-test'`. No crear un tag nuevo.
- Los demás tags (asesores, campañas, apps, Plytix, funciones del theme como `odontograma`) los definen Borgatta, sus apps o el catálogo. No crearlos ni borrarlos sin autorización.
- Agregar `acueducto-test` a un registro sigue siendo una escritura en Shopify y requiere autorización según la sección anterior.

Inventario y limpieza de tags: [Tags de la tienda](docs/tags-tienda.md).

## Acceso a la Admin API de Shopify

**Herramientas establecidas (decisión de José, 2026-11-30):**

| Herramienta | Para qué | Escribe en la tienda |
| --- | --- | --- |
| Shopify CLI: `shopify store execute` | Leer y editar datos de la tienda vía Admin GraphQL (productos, variantes, inventario, páginas, etc.) | Solo con `--allow-mutations` y autorización |
| Shopify Dev MCP (`shopify-dev-mcp` en `.mcp.json`) | Documentación oficial y **validar queries/mutations contra el esquema** antes de ejecutarlas | No, no accede a la tienda |
| Storefront MCP (`shopify-storefront` en `.mcp.json`) | Consultar el catálogo público como lo ve un cliente | No |

No se usan MCP de terceros para el Admin API: Shopify no publica uno oficial y obligarían a guardar tokens o client secrets. Flujo para editar: preparar la mutation → validarla con el Dev MCP → mostrarla con el alcance → ejecutar con la CLI tras la autorización → releer para verificar.

Para leer datos de la tienda (descuentos, segmentos, clientes, productos, pedidos) se usa `shopify store execute --store borgattastore.myshopify.com --query '...'`. Las mutaciones solo corren con `--allow-mutations`.

Scopes autorizados el 2026-11-24: `read_discounts`, `read_customers`, `read_products`, `write_products`, `read_orders`, `read_price_rules`, `read_themes`, `read_content`, `write_content`, `read_markets`, `read_inventory`. No hay escritura para descuentos, clientes, pedidos, inventario ni themes.

Si una consulta da `ACCESS_DENIED` por falta de scope, o la sesión expiró, la persona que trabaja repite el login con su propia cuenta de staff (con el prefijo `!` en Claude Code) pidiendo **todos** los scopes juntos:

```bash
shopify store auth --store borgattastore.myshopify.com --scopes read_discounts,read_customers,read_products,write_products,read_orders,read_price_rules,read_themes,read_content,write_content,read_markets,read_inventory
```

Tener un scope no autoriza la acción: cada escritura sigue necesitando autorización explícita de José, según las restricciones de arriba. No copiar datos de clientes ni tokens al repo. Detalle, reglas de productos y páginas, y la verificación de la whitelist de Cyber Monday: [Acceso a la Admin API](docs/acceso-admin-api.md).

## Descripción del proyecto

Theme de Shopify para Borgatta (tienda de insumos odontológicos), construido sobre el theme **Maestrooo "Warehouse"** (v2.3.1, ver `config/settings_schema.json`). Es un theme estándar Online Store 2.0 (templates JSON + sections/blocks), sin build step ni `package.json` — es Liquid/CSS/JS plano que se despliega directo con el Shopify CLI. Tiene una feature custom importante: un selector de variantes tipo odontograma (ver más abajo).

El locale principal del storefront es español (`locales/es.json`); `locales/en.default.json` es el locale de fallback que usa Shopify cuando falta una key en otro idioma.

## Comandos

Desarrollo vía Shopify CLI (`shopify`, v4.1.0 en esta máquina). Este checkout no tiene una tienda vinculada (no hay `shopify.theme.toml`), así que puede hacer falta pasar `--store` la primera vez.

```bash
# Servidor de desarrollo local con hot reload
# (NO sirve para probar los forms de cuentas de cliente, ver nota en Arquitectura)
shopify theme dev --store=<tienda>.myshopify.com

# Subir a un theme específico (no publicado) para QA
shopify theme push --theme=<THEME_ID> --store=<tienda>.myshopify.com

# Lintear el theme (Liquid, JSON schema, a11y, performance)
shopify theme check

# Traer configuración/contenido de un theme
shopify theme pull --theme=<THEME_ID> --store=<tienda>.myshopify.com
```

No hay tests automatizados en este repo.

## Reglas duras de Git / GitHub (obligatorias, sin excepciones)

Objetivo: nada llega a `main` sin pasar por revisión, y la promoción a producción es siempre un paso explícito y consciente.

**Flujo de ramas:** `development` → `staging` → `main`. `main` es producción.

1. **Nunca commitear directo a `development`, `staging` o `main`.** Todo cambio entra exclusivamente vía Pull Request.
2. **Toda tarea empieza con una rama nueva**, creada desde la última versión de `development`:
   ```bash
   git checkout development
   git pull
   git checkout -b tipo/nombre-corto-descriptivo
   ```
   Convención de nombres: `feature/…` (funcionalidad nueva), `fix/…` (corrección de bug), `chore/…` (mantenimiento/config), `hotfix/…` (corrección urgente sobre producción).
3. **El PR de la rama de trabajo va contra `development`**, nunca directo contra `staging` ni `main`. La promoción `development → staging` y `staging → main` es un PR aparte, separado del PR de la feature individual.
4. **Commits atómicos y descriptivos.** Un commit = un cambio lógico. El mensaje explica el *por qué*, no solo el *qué*.
5. **Todo PR necesita al menos una aprobación antes de mergear, salvo autorización explícita del usuario para un PR contra `development`.** Con esa autorización, Codex puede ejecutar el merge sin aprobación adicional en GitHub, siempre que complete las validaciones del punto 6 y GitHub permita el merge sin omitir protecciones. No usar `--admin` ni desactivar protecciones para forzarlo. Las promociones a `staging` y `main` siguen requiriendo aprobación. Si piden cambios, se resuelven con commits nuevos en la misma rama.
6. **Antes de mergear un PR:** `shopify theme check` sin errores nuevos, y si el cambio afecta UI, el preview del theme (`shopify theme push --theme=<ID>`) revisado visualmente.
7. **Prohibido:**
   - `git push --force` a `development`/`staging`/`main`.
   - `git commit --amend` o rebase interactivo sobre commits ya pusheados y compartidos.
   - Saltarse hooks de git (`--no-verify`).
   - `shopify theme push --live` fuera del flujo de promoción a producción acordado.
8. **Borrar la rama al mergear el PR.** No dejar ramas viejas acumulándose.
9. **Antes de cualquier operación destructiva** (`reset --hard`, `checkout --`, `clean -f`) correr `git status` primero y guardar/stashear lo que haya sin commitear.

### Notas de este repo en particular

- Repo: `Jose-Tepaz/borgatta-store`. Cada colaborador usa su propia cuenta de GitHub con acceso al repo. En la máquina de José, `gh` tiene dos cuentas logueadas (`JoseTepazE` y `Jose-Tepaz`) — solo **`Jose-Tepaz`** tiene permiso de push sobre este repo. Si `git push`/`gh pr` da 403 "Permission denied to JoseTepazE", correr `gh auth switch --user Jose-Tepaz --hostname github.com`.
- En el remoto existen `main`, `staging` y `development`, así que el flujo de arriba se sigue tal cual. Los PRs de promoción dejan merge commits en `staging` y `main` que no están en `development`; es normal y no hay que "arreglarlo".

## Reglas de despliegue a Shopify (obligatorias)

Objetivo: nunca romper producción. El theme **live es la fuente de verdad**: el equipo edita desde el editor de Shopify sin pasar por Git, así que `development` puede quedar atrasado respecto al live.

IDs de referencia (verificar con `shopify theme list --store=borgattastore.myshopify.com --json`; el ID del live cambia si se publica otro theme):
- Live: `191512871063` ("Beneficios | Registro Paciente-Especialista 17-12"), verificado el 2026-12-22. El anterior, `152441258135`, ya no está publicado.
- QA / preview: `189331931287` ("Development | Acueducto")

1. **Sincronizar con el live antes de trabajar.** Al empezar una tarea, bajar el live a una carpeta temporal (`shopify theme pull --theme=<LIVE_ID> --path=<carpeta> --force`) y compararlo con `development` (`diff -rq`). Si hay diferencias de código compartido, entran por un PR de sync aparte antes de seguir. Identificar y preservar las diferencias de configuración propias de cada theme según la regla de campañas de abajo. Nunca mezclar un sync con una feature en el mismo PR.
2. **Siempre QA primero, live después.** Todo cambio se sube primero a un theme no publicado y se revisa en el preview. Nunca se salta ese paso, aunque el cambio parezca chico.
3. **Verificar el rol del theme destino antes de cualquier push.** Usar `shopify theme list --json` y comprobar que el ID destino no sea `[live]`, salvo en una promoción acordada. Los IDs se parten en la tabla de texto: no copiarlos de ahí.
   **Un theme `unpublished` puede estar recibiendo tráfico real.** Un rollout de Shopify manda parte o todo el tráfico a otro theme sin publicarlo, y `theme list` no lo muestra. Así pasó con Cyber Monday el 2026-11-30: el theme de campaña figuraba como `unpublished` y recibía todo el tráfico. Antes de cualquier push, revisar qué theme sirve la tienda pública (`curl -sL https://tienda.borgatta.com.mx/ | grep -o 'Shopify.theme = {[^}]*}'`) y preguntar a José si hay un rollout activo. Un theme con rollout se trata como live.
4. **Nunca `theme push` del theme completo al live sin diff previo.** Bajar el live a una carpeta temporal y confirmar que solo difieren los archivos que se quieren subir. Si hay cualquier duda, usar `--only <archivos>`. Un push completo pisa las ediciones hechas desde el editor.
5. **Los datos van antes que el código.** Si el cambio lee metafields, metaobjects o colecciones nuevas, esas definiciones se crean en Shopify **antes** de subir el código. Dejarlo anotado en la descripción del PR.
6. **Probar con datos reales.** `shopify theme check` no basta: revisar en local o en el preview los casos límite (valor vacío, con y sin fallback al padre, ambos vacíos) y listarlos en el PR.
7. **`theme check` sin offenses nuevos.** Comparar el conteo antes y después (hoy hay errores y warnings heredados del theme base). La regla es no subir el número, no dejarlo en cero.
8. **Archivos de riesgo alto.** `assets/theme.js`, `assets/custom.js` y `config/settings_data.json` se tocan solo con justificación explícita en el PR. Para el odontograma, leer antes `assets/odontograma-doc.md`.
9. **Un cambio lógico por PR.** Así se puede revertir una sola cosa. Si un PR revierte algo de otro, decirlo explícitamente en la descripción.
10. **Antes de `git push` o `gh pr`, verificar la cuenta con `gh auth status`** (debe estar activa una cuenta con permiso de push; en la máquina de José, `Jose-Tepaz`).
11. **Después de subir al live, volver a bajarlo a una carpeta temporal y comparar** para confirmar que el código compartido enviado coincide con `development` y que live conserva su configuración aprobada; no exigir igualdad de configuraciones de campañas.

### Código compartido y configuración de campañas

- **Código nuevo o correcciones funcionales:** integrar por PR a `development`, validar en un theme no publicado y promover por `staging` → `main` con las autorizaciones y aprobaciones correspondientes. Distribuir el código a Development y producción cuando esté aprobado; mantener apagadas las funciones de campaña hasta su lanzamiento.
- **Configuración de campaña:** encender badges/chips, seleccionar colecciones, cambiar banners o activar secciones ya existentes únicamente en el theme aislado de esa campaña, por ejemplo `Cyber Monday`. No copiar esos ajustes al theme live ni a Development general.
- Se puede versionar y mergear una configuración de campaña como referencia, identificando su theme destino; **el merge no autoriza desplegarla en otros themes**. Al distribuir código compartido, conservar los valores propios del destino en `config/settings_data.json`, templates JSON y demás archivos que contengan configuración del editor. No hacer un push completo desde una configuración de campaña hacia otro theme.
- Al comparar o sincronizar themes, separar diferencias de código compartido de diferencias de configuración deliberadas. No borrar ni propagar estas últimas para conseguir igualdad de archivos. Tras desplegar, comprobar el código enviado y que se conserva la configuración aprobada del destino.
- Los descuentos y segmentos de clientes de Shopify son compartidos por la tienda: duplicar un theme no los aísla. Su activación, programación y whitelist requieren autorización independiente para ese alcance.

Decisión confirmada por José el 2026-11-18. Procedimiento y ejemplos: [Themes compartidos y campañas](docs/themes-campanas.md). Skill: [borgatta-promociones](.agents/skills/borgatta-promociones/SKILL.md).

## Arquitectura

### Estructura
Estructura estándar de theme de Shopify: `layout/` (theme.liquid + layouts de password/gift-card), `templates/` (mayormente `.json` estilo Online Store 2.0; quedan algunos `.liquid` legacy para páginas puntuales), `sections/`, `snippets/`, `config/` (`settings_schema.json` define los settings del editor, `settings_data.json` tiene los valores actuales), `locales/`, `assets/`.

### Locales y claves de traducción
Se sigue la convención de Shopify: una key de traducción lleva el sufijo `_html` si su valor contiene HTML crudo/placeholders interpolados (ej. `powered_by_html`, `shipping_policy_html`, `customer.recover_password.success_html`) — el filtro `t` no escapa HTML en ningún caso, pero el sufijo lo exige el linter de `theme-check` y deja claro el intent a quien lea después. Al agregar o editar un string visible al usuario, actualizarlo en **los 7 locales** (`en.default`, `es`, `fr`, `de`, `pt-BR`, `ja`, `nb`) para que ningún idioma quede con una key rota o en inglés por accidente.

### Cuentas de cliente (Classic)
La tienda usa el sistema **Classic** de cuentas de cliente de Shopify, no el sistema nuevo hosted — login/recuperar contraseña/registro se manejan con `{% form %}` de Liquid nativos en `sections/main-customers-login.liquid`.

Detalle importante: el form `recover_customer_password` **siempre devuelve `posted_successfully?`**, exista o no una cuenta con ese email — es intencional (previene enumeración de usuarios) y no se puede cambiar desde el theme. No intentar agregar un mensaje de "este email no existe"; el copy debe quedar neutral (ver el string `success_html` actual como referencia).

También: los submits de los forms de cuenta de cliente (login/recover/register) necesitan cookies atadas al dominio real de la tienda. Probarlos contra el proxy local de `shopify theme dev` (`http://127.0.0.1:9292/...`) da 401 — siempre probar contra la URL de preview real que imprime el CLI (`https://<tienda>.myshopify.com/?preview_theme_id=...`).

### El selector odontograma
La feature custom principal del theme: un selector de variantes tipo odontograma (14×2, numeración FDI) que reemplaza la capa *visual* del variant picker nativo en productos con el tag `odontograma`, mientras que toda la mecánica (precio/disponibilidad, AJAX del carrito) sigue siendo la nativa de la clase `ProductVariants` en `assets/theme.js`.

**La documentación completa —incluyendo el contrato exacto de DOM con `theme.js`/`custom.js`, el mapa de posiciones FDI, las reglas de carga de datos y un playbook de diagnóstico— vive en `assets/odontograma-doc.md`. Leerla antes de tocar cualquiera de estos archivos:**
- `snippets/odontograma-selector.liquid` — genera el markup
- `assets/odontograma.css` — estilos del componente (se carga condicionalmente en templates de producto)
- `assets/theme.js` — clase `ProductVariants` del theme base, cuyo markup el selector debe respetar (está minificado; buscar por contenido de texto, no por número de línea de DevTools, al debuggear)
- `assets/custom.js` — glue code del theme (ej. `updateBlockSwatchIcons`) con sus propias expectativas sobre el markup de los swatches

La restricción más importante, porque romperla tumba en silencio la selección de variante **y** el add-to-cart juntos (no solo el selector visual): los `.block-swatch` deben ser **hermanos directos** de su contenedor (sin `<div>` envolventes), porque el theme los resuelve vía `:nth-child` indexado contra `option.values`, no contra el selector. Ver `assets/odontograma-doc.md` §3 para el resto del contrato de DOM (reglas A–F) y §12 para el historial de fallos que originó esas reglas.

`product.tags contains 'odontograma'` es el interruptor on/off de esta feature por producto — es un tag plano, no un metafield, así que es fácil sacarlo sin darse cuenta de qué se rompe.
