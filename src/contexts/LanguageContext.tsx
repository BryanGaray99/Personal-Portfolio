import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "es" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.tech": "Tech Stack",
    "nav.projects": "Projects",
    "nav.pitch": "Pitch",
    "nav.contact": "Contact",

    "hero.role": "QA Automation Engineer | Software Engineer",
    "hero.greeting": "Hi, I'm Bryan Garay.",
    "hero.tagline": "Engineering quality.",
    "hero.cta": "View My Work",
    "hero.cv": "Download CV",

    "about.title": "About Me",
    "about.summary": "Software engineer focused on test automation and quality, with 3+ years of experience on international projects. ISTQB CTFL certified (95%). Specializes in modern testing strategies integrating automation, CI/CD, and AI-based tools.",

    "featured.label": "Featured Project",
    "featured.title": "Omega Testing",
    "featured.desc": "End-to-end QA automation platform with a product-focused approach. Integrates modern testing patterns, CI/CD pipelines, and AI-driven test generation to deliver reliable, scalable software quality.",
    "featured.stack": "Stack",
    "featured.watch": "Watch Demo",

    "exp.title": "Experience",
    "exp.role1": "Test Automation Engineer – QA Analyst",
    "exp.company1": "Globant · Nov 2023 – Present",
    "exp.time1": "Nov 2023 – Present",
    "exp.item1.1": "Led an AI-augmented testing strategy by integrating the automation framework with Jira via MCPs and Amazon Q (Claude Sonnet), automating test case & ticket generation from user stories.",
    "exp.item1.2": "Co-developed a Robot Framework (Python) workspace, migrating 50% of legacy Postman manual tests to 200+ automated scenarios in GitLab CI with scheduled regressions and ReportPortal reporting.",
    "exp.item1.3": "Identified and documented 40+ high-impact bugs, preventing critical defect escapes for Disney Media pipelines.",
    "exp.item1.disney": "Disney Media & Entertainment Distribution (USA)",
    "exp.item1.inter": "Interbanking (Argentina) — ETL & data testing in financial pipelines using Python & Excel.",
    "exp.item1.laliga": "Sportian – La Liga (Spain) — 150+ automated web & API tests (Selenium/Java, Postman, BDD/Jira-Xray).",
    "exp.role2": "Software Development Intern",
    "exp.company2": "Kodim · Oct – Nov 2023",
    "exp.time2": "Oct – Nov 2023",
    "exp.item2.1": "Designed backend models and database migrations in Ruby on Rails.",
    "exp.item2.2": "Built factory-based unit tests to support backend test automation.",
    "exp.role3": "Junior Systems Developer",
    "exp.company3": "ANAI · Dec 2022 – Apr 2023",
    "exp.time3": "Dec 2022 – Apr 2023",
    "exp.item3.1": "Developed full-stack apps with React, Spring Boot, and React Native.",
    "exp.item3.2": "Managed deployments to Android/iOS using Docker, GitLab, and MariaDB.",
    "edu.title": "Education",
    "edu.degree1": "B.Sc. in Software Engineering",
    "edu.school1": "Universidad Internacional SEK, Ecuador",
    "edu.time1": "2022 – 2026",
    "edu.thesis1": "Thesis: \"Design and Implementation of an Intelligent Agent for Functional Testing of REST APIs with Playwright\"",
    "edu.degree2": "ISTQB® CTFL — Score: 95%",
    "edu.school2": "Brightest GmbH / Self-guided (Udemy + official materials)",
    "edu.time2": "Oct 2024 – Apr 2025",
    "edu.desc2": "Covers test levels, techniques, planning, defect management, and tool support across the SDLC.",

    "tech.title": "Tech Stack",
    "tech.qa": "Testing & QA",
    "tech.backend": "Backend",
    "tech.frontend": "Frontend",
    "tech.ai": "AI & IoT",

    "projects.title": "Projects",
    "projects.primary": "With Demo or Video",
    "projects.secondary": "Open Source",
    "projects.demo": "Live Demo",
    "projects.repo": "Repository",
    "projects.video": "Watch Video",
    "projects.play": "Play",

    "p.omega.title": "Omega Testing",
    "p.omega.desc": "QA automation platform with product-focused approach.",
    "p.mobile.title": "Mobile Automation Suite",
    "p.mobile.desc": "Full automation suite for mobile environments.",
    "p.social.title": "Social Canvas Platform",
    "p.social.desc": "Real-time social drawing app with WebSockets.",
    "p.android.title": "Android GitHub Manager",
    "p.android.desc": "Minimalist mobile app for GitHub repos.",
    "p.ionic.title": "Ionic Hybrid Apps",
    "p.ionic.desc": "Cross-platform mobile apps built with Ionic.",
    "p.iot.temp.title": "IoT Temperature Control",
    "p.iot.temp.desc": "Automated temperature system with ESP32.",
    "p.iot.gas.title": "IoT Gas Detection",
    "p.iot.gas.desc": "Real-time gas & fire monitoring system.",
    "p.ml.title": "Decision Intelligence Simulator",
    "p.ml.desc": "ML applied to a web product for disaster prediction.",
    "p.astro.title": "Astro Place Ecosystem",
    "p.astro.desc": "Complete e-commerce: frontend, backend, admin.",
    "p.game.title": "Logic Game",
    "p.game.desc": "Interactive browser-based logic game.",
    "p.todo.title": "TODO App",
    "p.todo.desc": "Task management app built with React.",
    "p.qaai.title": "Intelligent QA Assistant",
    "p.qaai.desc": "AI-powered test automation with case generation.",
    "p.playwright.title": "Playwright Architecture",
    "p.playwright.desc": "Scalable E2E testing framework for e-commerce.",
    "p.cicd.title": "CI/CD Quality Integration",
    "p.cicd.desc": "Testing integrated in CI/CD pipelines.",
    "p.nest.title": "Scalable NestJS API",
    "p.nest.desc": "Clean and scalable backend API architecture.",
    "p.portfolio.title": "Responsive Web Portfolio",
    "p.portfolio.desc": "Responsive UI/UX portfolio template.",

    "pitch.title": "Cómo presento un proyecto de ingeniería",
    "pitch.desc": "A 60-second view into how I think about engineering and quality.",

    "certs.title": "Certifications",
    "certs.1": "ISTQB CTFL Certified — 95%",
    "certs.2": "3+ Years International Experience",
    "certs.3": "Projects at Disney & La Liga (Globant)",

    "contact.title": "Let's Work Together",
    "contact.desc": "Open to new opportunities. Reach out and I'll get back to you.",
    "contact.email": "Send Email"
  },
  es: {
    "nav.about": "Sobre mí",
    "nav.experience": "Experiencia",
    "nav.tech": "Tecnologías",
    "nav.projects": "Proyectos",
    "nav.pitch": "Pitch",
    "nav.contact": "Contacto",

    "hero.role": "QA Automation Engineer | Software Engineer",
    "hero.greeting": "Hola, soy Bryan Garay.",
    "hero.tagline": "Engineering quality.",
    "hero.cta": "Ver mi trabajo",
    "hero.cv": "Descargar CV",

    "about.title": "Sobre mí",
    "about.summary": "Ingeniero de software con enfoque en automatización de pruebas y calidad, con más de 3 años de experiencia en proyectos internacionales. Certificado ISTQB CTFL (95%) y especializado en estrategias de testing modernas, integrando automatización, CI/CD e IA.",

    "featured.label": "Proyecto Destacado",
    "featured.title": "Omega Testing",
    "featured.desc": "Plataforma de automatización QA con enfoque en producto. Integra patrones de testing modernos, pipelines CI/CD y generación de pruebas con IA para entregar calidad de software confiable y escalable.",
    "featured.stack": "Stack",
    "featured.watch": "Ver Demo",

    "exp.title": "Experiencia",
    "exp.role1": "Test Automation Engineer – QA Analyst",
    "exp.company1": "Globant · Nov 2023 – Presente",
    "exp.time1": "Nov 2023 – Presente",
    "exp.item1.1": "Lideré una estrategia de testing aumentada con IA integrando el framework con Jira vía MCPs y Amazon Q (Claude Sonnet), automatizando la generación de casos de prueba y tickets desde user stories.",
    "exp.item1.2": "Co-desarrollé un workspace con Robot Framework (Python), migrando el 50% de pruebas manuales de Postman a 200+ escenarios automatizados en GitLab CI con regresiones programadas y reportes en ReportPortal.",
    "exp.item1.3": "Identifiqué y documenté 40+ bugs de alto impacto, previniendo escapes de defectos críticos en pipelines de Disney Media.",
    "exp.item1.disney": "Disney Media & Entertainment Distribution (USA)",
    "exp.item1.inter": "Interbanking (Argentina) — Testing ETL y datos en pipelines financieros con Python y Excel.",
    "exp.item1.laliga": "Sportian – La Liga (España) — 150+ pruebas automatizadas web y API (Selenium/Java, Postman, BDD/Jira-Xray).",
    "exp.role2": "Software Development Intern",
    "exp.company2": "Kodim · Oct – Nov 2023",
    "exp.time2": "Oct – Nov 2023",
    "exp.item2.1": "Diseñé modelos backend y migraciones de base de datos en Ruby on Rails.",
    "exp.item2.2": "Construí unit tests basados en factories para soportar la automatización del backend.",
    "exp.role3": "Junior Systems Developer",
    "exp.company3": "ANAI · Dic 2022 – Abr 2023",
    "exp.time3": "Dic 2022 – Abr 2023",
    "exp.item3.1": "Desarrollé apps full-stack con React, Spring Boot y React Native.",
    "exp.item3.2": "Administré despliegues a Android/iOS usando Docker, GitLab y MariaDB.",
    "edu.title": "Educación",
    "edu.degree1": "Ingeniería en Software",
    "edu.school1": "Universidad Internacional SEK, Ecuador",
    "edu.time1": "2022 – 2026",
    "edu.thesis1": "Tesis: \"Diseño e Implementación de un Agente Inteligente para Testing Funcional de REST APIs con Playwright\"",
    "edu.degree2": "ISTQB® CTFL — Puntaje: 95%",
    "edu.school2": "Brightest GmbH / Autoaprendizaje (Udemy + materiales oficiales)",
    "edu.time2": "Oct 2024 – Abr 2025",
    "edu.desc2": "Cubre niveles de prueba, técnicas, planificación, gestión de defectos y soporte de herramientas en el SDLC.",

    "tech.title": "Stack Tecnológico",
    "tech.qa": "Testing & QA",
    "tech.backend": "Backend",
    "tech.frontend": "Frontend",
    "tech.ai": "IA & IoT",

    "projects.title": "Proyectos",
    "projects.primary": "Con Demo o Video",
    "projects.secondary": "Open Source",
    "projects.demo": "Demo",
    "projects.repo": "Repositorio",
    "projects.video": "Ver Video",
    "projects.play": "Reproducir",

    "p.omega.title": "Omega Testing",
    "p.omega.desc": "Plataforma de automatización QA con enfoque en producto.",
    "p.mobile.title": "Suite de Automatización Móvil",
    "p.mobile.desc": "Suite de automatización completa para entornos móviles.",
    "p.social.title": "Social Canvas Platform",
    "p.social.desc": "App de dibujo social en tiempo real con WebSockets.",
    "p.android.title": "Gestor de GitHub Android",
    "p.android.desc": "App móvil minimalista para repositorios de GitHub.",
    "p.ionic.title": "Apps Híbridas Ionic",
    "p.ionic.desc": "Apps multiplataforma desarrolladas con Ionic.",
    "p.iot.temp.title": "Control de Temperatura IoT",
    "p.iot.temp.desc": "Sistema de control de temperatura automatizado con ESP32.",
    "p.iot.gas.title": "Detección de Gas IoT",
    "p.iot.gas.desc": "Sistema de monitoreo de gas e incendios en tiempo real.",
    "p.ml.title": "Simulador de Inteligencia de Decisiones",
    "p.ml.desc": "ML aplicado a un producto web para predicción de desastres.",
    "p.astro.title": "Ecosistema Astro Place",
    "p.astro.desc": "E-commerce completo: frontend, backend y panel admin.",
    "p.game.title": "Logic Game",
    "p.game.desc": "Juego lógico interactivo para el navegador.",
    "p.todo.title": "TODO App",
    "p.todo.desc": "App de gestión de tareas construida con React.",
    "p.qaai.title": "Asistente QA Inteligente",
    "p.qaai.desc": "Automatización con IA y generación automática de casos de prueba.",
    "p.playwright.title": "Arquitectura Playwright",
    "p.playwright.desc": "Framework E2E escalable para e-commerce.",
    "p.cicd.title": "Integración CI/CD Quality",
    "p.cicd.desc": "Testing integrado en pipelines de CI/CD.",
    "p.nest.title": "API Escalable NestJS",
    "p.nest.desc": "Arquitectura backend limpia y escalable.",
    "p.portfolio.title": "Portfolio Web Responsive",
    "p.portfolio.desc": "Template de portfolio UI/UX responsive.",

    "pitch.title": "Cómo presento un proyecto de ingeniería",
    "pitch.desc": "60 segundos sobre cómo pienso la ingeniería y la calidad.",

    "certs.title": "Certificaciones",
    "certs.1": "Certificación ISTQB CTFL — 95%",
    "certs.2": "3+ Años de Experiencia Internacional",
    "certs.3": "Proyectos en Disney & La Liga (Globant)",

    "contact.title": "Trabajemos Juntos",
    "contact.desc": "Abierto a nuevas oportunidades. Escríbeme y te respondo pronto.",
    "contact.email": "Enviar Email"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es");

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-lang") as Language;
    if (saved && (saved === "en" || saved === "es")) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    localStorage.setItem("portfolio-lang", lang);
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    const translation = translations[language][key as keyof typeof translations["en"]];
    return translation || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
