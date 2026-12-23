# github-repo-sync Delta Specification

## ADDED Requirements

### Requirement: Supresión de enlaces homepage inactivos mediante configuración
`ProjectOverride` SHALL permitir sobrescribir la propiedad `homepage` (incluyendo `null`) desde `src/data/projects.config.ts` para ocultar enlaces de demos que ya no están activas, sin depender de editar manualmente `src/data/projects.snapshot.json`.

#### Scenario: Proyecto con homepage inactivo configurado en null
- **WHEN** un repositorio tiene una URL en GitHub `homepage` pero `projectsConfig.overrides[slug].homepage` es `null`
- **THEN** el proyecto normalizado tiene `homepage: null`
- **AND** la tarjeta del proyecto (tanto en la sección de Proyectos como en el carrusel de Skills) omite el enlace `$ abrir demo`

#### Scenario: Proyectos con demos inactivas limpiados en configuración
- **WHEN** se cargan los proyectos `Dining-System-UNET-Backend`, `Dining-System-UNET-Front` y `HWC-Frontend-Integrations`
- **THEN** ninguno expone su enlace de Vercel caído (HTTP 503) en la interfaz

### Requirement: Etiquetado manual de tecnologías para asociación con Skills
`projectsConfig.overrides` SHALL mantener las tecnologías necesarias para proyectos cuyo lenguaje principal o metadatos en GitHub no reflejan la herramienta principal.

#### Scenario: Proyecto Odoo asociado correctamente
- **WHEN** se normaliza o carga `Personal-Projects-Odoo`
- **THEN** incluye `"Odoo"` en su lista de `skills` para vincularse con la skill Odoo en el inspector interactivo
