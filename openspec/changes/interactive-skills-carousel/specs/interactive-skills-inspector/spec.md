# interactive-skills-inspector Specification

## Purpose
Definir el comportamiento interactivo de la sección de habilidades (`Skills`), permitiendo inspeccionar información técnica extendida de cada tecnología, navegar por sus proyectos asociados en un carrusel horizontal e incorporar la skill Antigravity.

## Requirements

### Requirement: Selección interactiva de habilidades y panel inspector integrado
Cada tarjeta de habilidad en la sección de Skills SHALL actuar como un control interactivo que despliega o actualiza un panel inspector integrado debajo de la rejilla de habilidades.

#### Scenario: Activar una habilidad muestra su panel inspector
- **WHEN** el visitante presiona una tarjeta de habilidad que no estaba seleccionada
- **THEN** la tarjeta seleccionada muestra un estado visual activo usando el token `--color-accent` y actualiza `aria-pressed="true"` y `aria-expanded="true"`
- **AND** se muestra el panel inspector debajo del grid con la información técnica extendida de esa habilidad y sus proyectos asociados

#### Scenario: Cambiar de habilidad actualiza el panel
- **WHEN** el panel inspector está abierto para una habilidad y el visitante presiona otra tarjeta
- **THEN** la tarjeta anterior pierde el estado activo
- **AND** el panel inspector muestra el contenido y el carrusel de la nueva habilidad seleccionada

#### Scenario: Cerrar el panel inspector
- **WHEN** el visitante presiona nuevamente la tarjeta ya activa o presiona el botón de cierre del panel
- **THEN** el panel inspector se oculta y ninguna tarjeta queda marcada como activa

### Requirement: Carrusel horizontal de proyectos asociados
Cuando una habilidad tiene proyectos asociados, el panel inspector SHALL mostrarlos en un carrusel horizontal navegable.

#### Scenario: Navegación del carrusel con controles y teclado
- **WHEN** el carrusel contiene más proyectos de los visibles simultáneamente
- **THEN** el visitante puede desplazarse horizontalmente mediante los botones anterior/siguiente, gestos táctiles (`scroll-snap`) o teclas de flecha
- **AND** un indicador de posición muestra el elemento o página actual

#### Scenario: Tarjeta de proyecto dentro del carrusel
- **WHEN** se renderiza un proyecto dentro del carrusel
- **THEN** muestra su nombre, descripción breve, tecnologías asociadas y el enlace al repositorio en GitHub
- **AND** muestra el enlace a la demo únicamente si `homepage` no es nulo

#### Scenario: Habilidad sin repositorios asociados
- **WHEN** la habilidad seleccionada no tiene proyectos asociados en el catálogo
- **THEN** el panel muestra un mensaje informativo con estética de terminal indicando que es una competencia transversal o de flujo de trabajo sin repositorio público vinculado

### Requirement: Inclusión de Antigravity como skill en primera persona
La sección de Skills SHALL incluir **Antigravity** como una tarjeta más de la rejilla, redactada en primera persona desde el punto de vista técnico.

#### Scenario: Presencia y equilibrio visual en la rejilla
- **WHEN** se renderiza la sección de Skills
- **THEN** muestra 8 tarjetas (4 filas completas en `md:grid-cols-2`), incluyendo Antigravity con su icono SVG dedicado
- **AND** tanto la descripción breve como el detalle extendido están escritos en primera persona reflejando su uso técnico en ingeniería agéntica y desarrollo

### Requirement: Accesibilidad y movimiento reducido
La interacción del panel inspector y del carrusel MUST cumplir con los estándares de accesibilidad y respetar `prefers-reduced-motion: reduce`.

#### Scenario: Usuario con movimiento reducido activado
- **WHEN** el visitante tiene `prefers-reduced-motion: reduce`
- **THEN** el desplazamiento del carrusel y la apertura del panel se ejecutan sin transiciones animadas ni `scroll-behavior: smooth`
