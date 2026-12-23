import type { Project } from "../lib/github/types";

export type SkillIconId =
    | "python"
    | "java"
    | "js-ts"
    | "tailwind"
    | "odoo"
    | "claude"
    | "openai"
    | "antigravity";

export interface SkillItem {
    id: SkillIconId;
    title: string;
    description: string;
    extendedDescription: string;
    highlights: string[];
    matchTokens: string[];
    explicitProjects?: string[];
}

export const skillsData: SkillItem[] = [
    {
        id: "python",
        title: "Python",
        description:
            "Experiencia en el desarrollo de aplicaciones y scripts utilizando Python para diversas tareas, desde automatización hasta análisis de datos.",
        extendedDescription:
            "Uso Python principalmente para backends ligeros, scripts de automatización, monitoreo de sistema y herramientas de línea de comandos. Me enfoco en mantener código modular, tipado cuando el proyecto crece y listo para ejecutarse en contenedores.",
        highlights: ["APIs & Backends", "Automatización & CLI", "Visión / Scripts", "Docker"],
        matchTokens: ["python"],
    },
    {
        id: "java",
        title: "Java",
        description:
            "Conocimiento en la programación orientada a objetos y desarrollo de aplicaciones utilizando Java.",
        extendedDescription:
            "Aplico Java en arquitecturas orientadas a objetos, APIs REST con Spring Boot y aplicaciones de escritorio con Java Swing, cuidando la separación por capas, el modelado de dominio y la algoritmia.",
        highlights: ["Spring Boot", "POO & Patrones", "APIs REST", "Java Swing"],
        matchTokens: ["java", "java swing"],
    },
    {
        id: "js-ts",
        title: "JavaScript && TypeScript",
        description:
            "Conocimiento en la programación de interactividad y funcionalidades dinámicas con JavaScript y TypeScript.",
        extendedDescription:
            "Trabajo con TypeScript para dar seguridad de tipos tanto en frontend (Astro, React/componentes interactivos) como en servicios Node.js/Express, priorizando DOM nativo ligero, accesibilidad y consumo limpio de APIs.",
        highlights: ["TypeScript estricto", "Astro & DOM nativo", "Node.js / Express", "Integración de APIs"],
        matchTokens: ["javascript", "typescript"],
    },
    {
        id: "tailwind",
        title: "Tailwind CSS",
        description:
            "Experiencia en el desarrollo de aplicaciones web utilizando Tailwind CSS para crear interfaces modernas y responsivas.",
        extendedDescription:
            "Diseño sistemas de interfaz basados en tokens centralizados, layouts responsivos mobile-first y componentes reutilizables con contraste accesible y soporte para prefers-reduced-motion.",
        highlights: ["Design Tokens", "Responsive Mobile-First", "Accesibilidad AA", "UI Consistente"],
        matchTokens: ["tailwind", "tailwind css"],
        explicitProjects: ["ProConnect"],
    },
    {
        id: "odoo",
        title: "Odoo (17, 18 & 19)",
        description:
            "+1 año de experiencia en desarrollo, personalización e integración de módulos sobre Odoo 17, 18 y 19, tanto en ediciones Community como Enterprise.",
        extendedDescription:
            "Desarrollo módulos a medida, herencia de modelos y vistas XML/QWeb, reglas de negocio en Python y personalizaciones sobre Odoo Community y Enterprise en sus versiones 17, 18 y 19.",
        highlights: ["Odoo 17 / 18 / 19", "Módulos & Herencia", "QWeb & Vistas XML", "Community & Enterprise"],
        matchTokens: ["odoo"],
        explicitProjects: ["Personal-Projects-Odoo"],
    },
    {
        id: "claude",
        title: "Claude",
        description:
            "Uso de Claude como asistente en el desarrollo: revisión y refactorización de código, exploración de tecnologías nuevas y apoyo al aprendizaje.",
        extendedDescription:
            "Integro Claude en mi flujo técnico para auditar decisiones de arquitectura, detectar edge cases en código complejo, refactorizar módulos manteniendo compatibilidad y acelerar la curva de aprendizaje en nuevos stacks.",
        highlights: ["Code Review", "Refactorización", "Análisis de Arquitectura", "Debugging"],
        matchTokens: ["claude"],
    },
    {
        id: "openai",
        title: "ChatGPT && OpenAI",
        description:
            "Uso de ChatGPT para consulta técnica, depuración de errores y contraste de soluciones durante el desarrollo.",
        extendedDescription:
            "Utilizo ChatGPT y modelos de OpenAI como apoyo para contrastar enfoques técnicos, diagnosticar trazas de error, prototipar consultas y validar alternativas antes de llevarlas a producción.",
        highlights: ["Contraste Técnico", "Diagnóstico de Errores", "Prototipado Rápido", "Documentación"],
        matchTokens: ["openai", "chatgpt"],
    },
    {
        id: "antigravity",
        title: "Antigravity",
        description:
            "Entorno de ingeniería agéntica que uso para diseñar specs con OpenSpec, orquestar desarrollo asistido y mantener calidad en cada entrega.",
        extendedDescription:
            "En mi día a día técnico uso Antigravity como plataforma de ingeniería agéntica: parto explorando el código y definiendo especificaciones con OpenSpec (/opsx:explore y /opsx:propose), delego tareas acotadas manteniendo control sobre la arquitectura en Astro, TypeScript o Python, y automatizo verificaciones de build junto a un flujo Git estricto por Pull Requests hacia develop y main.",
        highlights: ["Spec-Driven (OpenSpec)", "Orquestación Agéntica", "Git Flow & PRs", "Verificación Continua"],
        matchTokens: ["antigravity"],
        explicitProjects: ["Portafolio-Web"],
    },
];

/**
 * Devuelve los proyectos asociados a una skill comparando sus tokens contra
 * `skills` y `languages` del proyecto, además de los slugs explícitos.
 */
export function getProjectsForSkill(skill: SkillItem, projects: Project[]): Project[] {
    const tokens = new Set(skill.matchTokens.map((t) => t.toLowerCase()));
    const explicit = new Set((skill.explicitProjects ?? []).map((s) => s.toLowerCase()));

    return projects.filter((project) => {
        if (explicit.has(project.slug.toLowerCase())) return true;

        const projectTags = [...project.skills, ...project.languages].map((t) => t.toLowerCase());
        return projectTags.some((tag) => tokens.has(tag));
    });
}
