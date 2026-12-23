## 1. Curación de proyectos y supresión de links inactivos

- [x] 1.1 Añadir `homepage?: string | null` a `ProjectOverride` en `src/lib/github/types.ts` y aplicarlo en `normalizeRepo` (`src/lib/github/normalize.ts`).
- [x] 1.2 Asegurar que `getProjects()` / `loadAll()` en `src/lib/github/projects.ts` aplique los overrides de `homepage` y `skills` de `projectsConfig` también cuando se sirve desde `projects.snapshot.json` o caché.
- [x] 1.3 Configurar `homepage: null` en `src/data/projects.config.ts` para `Dining-System-UNET-Backend`, `Dining-System-UNET-Front` y `HWC-Frontend-Integrations`, y añadir `skills: ["Odoo", "Python"]` para `Personal-Projects-Odoo`.

## 2. Datos de Skills e icono de Antigravity

- [x] 2.1 Crear `src/components/icons/Antigravity.astro` siguiendo el patrón de iconos SVG del proyecto (prop `class` opcional, `viewBox` propio, colores consistentes).
- [x] 2.2 Crear `src/data/skills.ts` con la definición tipada de las 8 skills (incluyendo descripción extendida, etiquetas de enfoque y reglas de matching con proyectos), redactando **Antigravity** en primera persona desde el punto de vista técnico.

## 3. UI interactiva de Skills y Carrusel (Opción A)

- [x] 3.1 Actualizar `src/components/CardSkills.astro` para renderizarse como botón interactivo accesible (`aria-pressed`, `aria-expanded`, `aria-controls`, estado activo con `--color-accent`).
- [x] 3.2 Actualizar `src/components/Skills.astro` para cargar proyectos con `getProjects("all")`, asociarlos a cada skill y renderizar el panel inspector integrado debajo del grid.
- [x] 3.3 Implementar el carrusel horizontal en el panel inspector (CSS `scroll-snap`, botones prev/next, navegación por teclado, contador `1 / N`, estado vacío para skills sin repos vinculados y soporte para `prefers-reduced-motion: reduce`).

## 4. Verificación

- [x] 4.1 Ejecutar `npm run build` y confirmar 0 errores de Astro, Vite o TypeScript.
- [x] 4.2 Verificar en navegador/HTML generado que los 3 proyectos 503 ya no muestran `$ abrir demo`, que `Odoo` muestra `Personal-Projects-Odoo`, que `Tailwind CSS` muestra `ProConnect` y que `Antigravity` aparece en la rejilla 4×2.
