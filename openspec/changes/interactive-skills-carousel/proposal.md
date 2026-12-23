## Why

La sección de habilidades (`Skills.astro`) actualmente muestra tarjetas estáticas con una descripción breve, sin permitir explorar en profundidad la experiencia detrás de cada tecnología ni los proyectos reales donde se ha aplicado. Además, existen 3 proyectos con enlaces `homepage` caídos (HTTP 503 en Vercel: `Dining-System-UNET-Backend`, `Dining-System-UNET-Front` y `HWC-Frontend-Integrations`) que degradan la experiencia al hacer clic en `$ abrir demo`, y proyectos clave como `Personal-Projects-Odoo` no tienen tecnologías etiquetadas para vincularse con la skill correspondiente.

Por último, el flujo de trabajo técnico actual incorpora **Antigravity** como entorno de ingeniería agéntica (flujos Spec-Driven con OpenSpec, automatización de PRs y desarrollo asistido), por lo que debe quedar reflejado como skill en primera persona junto al resto de herramientas de IA.

## What Changes

- **Panel Inspector interactivo en Skills (Opción A):**
  - Las tarjetas en `Skills.astro` / `CardSkills.astro` pasan a ser botones interactivos con estado activo (`aria-pressed`, `aria-expanded`).
  - Debajo del grid de skills se integra un panel estilo sub-terminal (`$ inspect --skill=<slug>`) que muestra:
    1. **Información extendida** de la skill seleccionada (enfoque técnico, herramientas/ecosistema y contexto de uso).
    2. **Carrusel horizontal** de proyectos asociados (tarjetas compactas con título, descripción, chips de tecnologías, enlace al repo y demo activa si existe), con botones anterior/siguiente, soporte táctil (`scroll-snap`), navegación por teclado y contador de posición.
- **Nueva skill: Antigravity:**
  - Se añade la tarjeta de **Antigravity** con su componente de icono `src/components/icons/Antigravity.astro`, redactada en primera persona desde el punto de vista técnico de Leonardo.
  - Con 8 tarjetas en total, la rejilla `md:grid-cols-2` queda balanceada en 4 filas exactas.
- **Curación de proyectos y limpieza de links inactivos:**
  - Se extiende `ProjectOverride` en `src/lib/github/types.ts` y `normalizeRepo` en `src/lib/github/normalize.ts` para soportar `homepage?: string | null`.
  - Se configura `homepage: null` en `src/data/projects.config.ts` para los 3 repositorios cuyas demos devuelven HTTP 503 (`Dining-System-UNET-Backend`, `Dining-System-UNET-Front`, `HWC-Frontend-Integrations`).
  - Se añade override para `Personal-Projects-Odoo` etiquetándolo con `Odoo` y se mantiene `ProConnect` vinculado a `Tailwind CSS`.

**No forma parte de este cambio:** Rediseñar `CardProject.astro` en la sección principal de proyectos, paginar `/projects`, ni editar manualmente `src/data/projects.snapshot.json`.

## Capabilities

### New Capabilities

- `interactive-skills-inspector`: Experiencia interactiva de inspección de skills con panel integrado bajo el grid, detalle técnico extendido, carrusel horizontal accesible de proyectos asociados y soporte para la nueva skill Antigravity.

### Modified Capabilities

- `github-repo-sync`: Soporte de `homepage?: string | null` en `ProjectOverride` para suprimir URLs de demo inactivas desde `projects.config.ts` sin alterar el flujo de sincronización con GitHub.

## Impact

**Código afectado**
- `src/data/skills.ts` (nuevo) — definición tipada de skills, detalle extendido, reglas de matching con proyectos y textos en primera persona para Antigravity.
- `src/components/Skills.astro` — grid interactivo, obtención de proyectos vía `getProjects("all")`, panel inspector y lógica cliente del carrusel.
- `src/components/CardSkills.astro` — botón accesible con atributos `data-*` y estado visual activo.
- `src/components/icons/Antigravity.astro` (nuevo) — icono SVG siguiendo el patrón del repositorio.
- `src/lib/github/types.ts` & `src/lib/github/normalize.ts` — soporte de `homepage` en `ProjectOverride`.
- `src/data/projects.config.ts` — `homepage: null` para los 3 repos 503 y override de `skills` para `Personal-Projects-Odoo`.

**Sin efecto sobre**
- `src/data/projects.snapshot.json` no se edita manualmente.
- El resto de secciones (`Hero`, `Projects`, `AboutMe`, `RoadMap`, `Footer`) mantienen su estructura actual.
