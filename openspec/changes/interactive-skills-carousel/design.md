## Context

El portafolio está construido con Astro 5, Tailwind CSS v4 y TypeScript, usando tokens centralizados en `src/styles/global.css` (`--color-canvas`, `--color-surface`, `--color-raised`, `--color-line`, `--color-fg`, `--color-dim`, `--color-accent`, `--color-accent-2`, `--color-warn`, `--font-mono`).

Actualmente:
- `Skills.astro` contiene las 7 tarjetas hardcodeadas en el marcado y no consume `getProjects()`.
- `ProjectOverride` (`src/lib/github/types.ts`) solo permite sobrescribir `title`, `description`, `imageUrl` y `skills`, pero no `homepage`.
- Los proyectos con demos caídas en Vercel (HTTP 503) siguen mostrando el enlace `$ abrir demo` porque `repo.homepage` viene del snapshot o de la API de GitHub.

## Goals / Non-Goals

**Goals:**
- Permitir al visitante hacer clic en cualquier skill para inspeccionar más información técnica y recorrer sus proyectos asociados en un carrusel horizontal dentro de un panel integrado debajo del grid (Opción A).
- Mantener la estética de terminal, contraste AA sobre `#0d1117` y respeto estricto a `prefers-reduced-motion: reduce`.
- Incorporar **Antigravity** como octava skill (equilibrando el grid `md:grid-cols-2` a 4×2) con narrativa técnica en primera persona.
- Eliminar los enlaces `homepage` inactivos (HTTP 503) desde `projects.config.ts` sin romper la sincronización automática con GitHub.
- Asociar `Personal-Projects-Odoo` a Odoo y `ProConnect` a Tailwind CSS.

**Non-Goals:**
- No usar librerías externas de carrusel (Swiper, Embla, etc.); se implementará con CSS `scroll-snap` + Vanilla TypeScript ligero en `<script>`, igual que `ProjectFilters.astro`.
- No editar manualmente `src/data/projects.snapshot.json`.

## Decisions

### 1. Datos de Skills centralizados en `src/data/skills.ts`
En lugar de duplicar metadata en atributos HTML gigantes o mantener arrays dispersos, se crea `src/data/skills.ts` con la lista tipada de skills:
- `id` / `slug`: identificador único (`python`, `java`, `js-ts`, `tailwind`, `odoo`, `claude`, `openai`, `antigravity`).
- `title`, `shortDescription`, `extendedDescription`, `highlights: string[]` (chips de enfoque técnico).
- `matchTokens: string[]` y `explicitProjects?: string[]`: criterios para asociar proyectos de `getProjects("all")` comparando contra `project.skills`, `project.languages` y `project.slug`.
  - Ejemplo: `odoo` incluye `matchTokens: ["odoo"]` y `explicitProjects: ["Personal-Projects-Odoo"]`.
  - Ejemplo: `tailwind` incluye `matchTokens: ["tailwind css", "tailwind"]` y `explicitProjects: ["ProConnect"]`.

### 2. Panel Inspector integrado bajo el grid (Opción A) + Carrusel CSS Scroll-Snap
- Se renderizan los paneles/datos de cada skill en build/SSR dentro de `Skills.astro` (ocultos con `hidden` salvo el activo, o un único contenedor inspector que cambia el contenido visible), evitando peticiones fetch adicionales en cliente.
- **Comportamiento:**
  - Al pulsar una `CardSkills`, se marca como activa (`aria-pressed="true"`, `aria-expanded="true"`, borde `--color-accent`), se muestra el panel inspector `$ inspect --skill=<slug>` justo debajo del grid y se hace scroll suave hacia él solo si queda fuera del viewport (respetando `prefers-reduced-motion`).
  - Pulsar la misma skill activa o el botón `$ close` cierra el panel.
- **Carrusel:**
  - Contenedor `flex overflow-x-auto snap-x snap-mandatory scroll-smooth` (con `scroll-auto` bajo `prefers-reduced-motion: reduce`).
  - Tarjetas compactas (`snap-start shrink-0 w-full sm:w-[calc(50%-0.625rem)]`) mostrando: nombre, descripción acotada (`line-clamp-3`), hasta 4 chips de skills, enlace `$ ver repo` y enlace `$ abrir demo` (solo si `project.homepage` no es `null`).
  - Controles: botones `← prev` / `next →`, indicador `1 / N` con `aria-live="polite"`, y soporte de flechas izquierda/derecha cuando el foco está en los controles del carrusel.
  - Si una skill no tiene repositorios asociados (ej. herramientas de IA sin repo público específico), el área del carrusel muestra un estado vacío informativo en estilo terminal en lugar de un hueco roto.

### 3. Supresión de `homepage` inactivos vía `ProjectOverride`
- En `src/lib/github/types.ts`, se agrega `homepage?: string | null` a `ProjectOverride`.
- En `src/lib/github/normalize.ts`, `normalizeRepo` evalúa:
  ```ts
  homepage: override.homepage !== undefined ? override.homepage : (repo.homepage || null),
  ```
- En `src/data/projects.config.ts`, se añade `homepage: null` para:
  - `Dining-System-UNET-Backend`
  - `Dining-System-UNET-Front`
  - `HWC-Frontend-Integrations`
- Esto garantiza que incluso si `projects.snapshot.json` o la API de GitHub conservan la URL vieja, la UI no renderizará `$ abrir demo` para esas páginas caídas.

### 4. Contenido técnico de Antigravity (en primera persona)
- Se crea `src/components/icons/Antigravity.astro` con estética consistente con los demás iconos.
- La tarjeta y su panel extendido describen en primera persona cómo utilizo Antigravity en mi flujo de ingeniería: desarrollo asistido por agentes, especificación previa con OpenSpec (`/opsx:explore`, `/opsx:propose`), refactorización controlada, validación de builds y cumplimiento estricto de Git Flow (`develop`/`main` mediante Pull Requests).

## Risks / Trade-offs

- **Desfase entre `projects.snapshot.json` y `projects.config.ts`:** Como `projects.snapshot.json` almacena objetos `Project` ya normalizados, cuando la app cae en el fallback de `snapshot` (si GitHub API no responde), `loadAll()` devuelve el snapshot tal cual sin re-aplicar `projects.config.ts`. *Mitigación:* Verificar si `loadAll()` o `getProjects()` aplica `projectsConfig.overrides` sobre el snapshot o si basta con documentar la ejecución de `npm run sync:github`. Para garantizar que `homepage: null` y el override de `Personal-Projects-Odoo` funcionen **incluso en modo snapshot offline**, podemos aplicar los overrides de `projectsConfig` en un paso ligero o asegurarnos en `getProjects()` / `normalize.ts` de que `overrides` se respeten también al leer `snapshot`.
- **Ancho del carrusel en móvil vs escritorio:** En móvil se muestra 1 tarjeta por vista (`w-full`) y en pantallas `sm+` se muestran 2 tarjetas simultáneas para aprovechar el ancho de `max-w-6xl`.
