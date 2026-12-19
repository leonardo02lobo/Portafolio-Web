---
name: pr-release-flow
description: >-
  Procedimiento estándar para integrar ramas de trabajo mediante Pull Request hacia develop
  y luego promover develop a main (producción) manteniendo ambas ramas gemelas.
  Úsalo cuando el usuario pida abrir un PR, mergear un PR o llevar cambios a producción.
---

# PR & Release Flow (`rama` → `develop` → `main`)

Sigue este procedimiento siempre que se integre una rama de feature/fix/docs y se libere a producción. Nunca hagas `git merge` directo a `develop` ni a `main` sin Pull Request.

---

## Pre-checks obligatorios

1. Verifica la rama actual y que no estés trabajando directamente sobre `develop` o `main`:
   ```bash
   git branch --show-current
   git status -s
   ```
2. Ejecuta el build de producción para garantizar que no haya errores:
   ```bash
   npm run build
   ```
3. Asegúrate de que todos los cambios estén commiteados con Conventional Commits.

---

## Fase 1: Integración a `develop` (PR `rama` → `develop`)

1. Sube la rama actual al remoto:
   ```bash
   git push -u origin <rama-actual>
   ```
2. Crea el Pull Request apuntando a `develop`:
   ```bash
   gh pr create --base develop --head <rama-actual> --title "<tipo>(<alcance>): <resumen>" --body "## Resumen
   - <cambio 1>
   - <cambio 2>

   ## Verificación
   - \`npm run build\` ejecutado sin errores."
   ```
3. Revisa el estado del PR y los checks (si existen):
   ```bash
   gh pr view --web || gh pr checks
   ```
4. Mergea el PR hacia `develop` y elimina la rama de feature:
   ```bash
   gh pr merge --merge --delete-branch
   ```

---

## Fase 2: Pase a Producción (PR `develop` → `main`)

1. Actualiza `develop` local tras el merge del PR:
   ```bash
   git checkout develop
   git pull origin develop
   ```
2. Valida que el build en `develop` pasa limpio:
   ```bash
   npm run build
   ```
3. Revisa los commits que entrarán a producción:
   ```bash
   git log origin/main..develop --oneline
   ```
4. Crea el Pull Request de `develop` hacia `main`:
   ```bash
   gh pr create --base main --head develop --title "release: integrar cambios de develop a main" --body "## Cambios incluidos
   <lista de commits o resumen>

   ## Verificación
   - \`npm run build\` aprobado en \`develop\`."
   ```
5. Mergea el PR a `main` (**NO** uses `--delete-branch`, `develop` es permanente):
   ```bash
   gh pr merge --merge
   ```
6. Sincroniza `main` y `develop` localmente para que sigan siendo ramas gemelas:
   ```bash
   git checkout main
   git pull origin main
   git checkout develop
   git merge --ff-only origin/main || git pull origin develop
   ```
   Si el merge en GitHub creó un merge commit en `main`, sincroniza `develop` con `main` mediante un PR o fast-forward si aplica para mantenerlas exactamente gemelas.
