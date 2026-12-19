---
summary: Reglas de ingeniería, flujo Git (develop/main con PRs) y estándares de desarrollo para agentes de IA en Portafolio-Web.
---

# Reglas de Trabajo para IA — Portafolio-Web

Este archivo define las reglas obligatorias que todo agente de IA debe seguir al colaborar en este repositorio.

---

## 1. Flujo de Ramas y Pull Requests (Git Flow Estricto)

1. **Ramas permanentes gemelas**: `develop` (integración) y `main` (producción) deben mantenerse como ramas gemelas al finalizar cada ciclo de desarrollo.
2. **Ramas nacidas de `develop`**: Todo nuevo trabajo (`feature/`, `fixes/`, `docs/`, `refactor/`, `chore/`) **debe** desarrollarse en una rama nueva creada a partir de `develop`:
   - `feature/<nombre-corto>` — nueva funcionalidad
   - `fixes/<nombre-corto>` — corrección de bug
   - `docs/<nombre-corto>` — documentación
   - `refactor/<nombre-corto>` — refactorización sin cambio funcional
   - `chore/<nombre-corto>` — mantenimiento, dependencias o configuración
3. **Prohibido mezclar sin PR**: **Nunca** hacer `commit` directo ni `git merge` directo sobre `develop` o `main`.
4. **Integración en dos pasos vía PR**:
   - Paso 1: Abrir **Pull Request** desde la rama de trabajo hacia `develop` y mergearlo tras validar.
   - Paso 2: Abrir **Pull Request** desde `develop` hacia `main` para liberar a producción.
5. **Conventional Commits**: Usar prefijos estándar (`feature:`, `fix:`, `docs:`, `refactor:`, `chore:`) con alcance opcional (ej. `feature(skills): ...`) y descripción clara en español.

---

## 2. Arquitectura y Estándares del Proyecto

6. **Tokens de diseño centralizados**: Todos los colores y fuentes se consumen exclusivamente desde `src/styles/global.css` (`--color-canvas`, `--color-surface`, `--color-raised`, `--color-line`, `--color-fg`, `--color-dim`, `--color-accent`, `--color-accent-2`, `--color-warn`, `--font-mono`). No usar valores hexadecimales ni `rgb()` literales dentro de componentes `.astro` (salvo SVGs de iconos de marca).
7. **Accesibilidad y movimiento reducido**: Toda animación o efecto visual debe respetar `@media (prefers-reduced-motion: reduce)` y mantener contraste AA sobre `#0d1117`.
8. **Curación de proyectos**: La configuración de proyectos visibles, ocultos, bots excluidos y overrides se gestiona únicamente en `src/data/projects.config.ts`. No editar manualmente `src/data/projects.snapshot.json`; para actualizarlo usar `npm run sync:github`.
9. **Componentes pequeños y reutilizables**: Mantener componentes `.astro` enfocados, tipando sus `Props` con TypeScript y reutilizando helpers de `src/lib/github/` y componentes base (`TerminalWindow`, `TerminalPrompt`, `ButtonPrimary`, `CardSkills`).

---

## 3. Verificación, Seguridad y Calidad

10. **Build obligatorio antes de PR**: Antes de abrir o mergear cualquier PR hacia `develop` o `main`, ejecutar `npm run build` y confirmar que finaliza sin errores de Astro, Vite o TypeScript.
11. **Seguridad y secretos**: Nunca commitear `.env`, `.env.local`, tokens de GitHub ni credenciales. Si se agrega una variable de entorno nueva, documentarla en `.env.example`.
12. **Sin cambios no solicitados**: Mantener los cambios acotados al alcance de la rama/tarea actual y preservar comentarios y documentación existentes que no estén relacionados con el cambio.
13. **Uso de Skills**: Para integrar PRs a `develop` y liberar a `main`, seguir el procedimiento definido en `.agents/skills/pr-release-flow/SKILL.md`.
