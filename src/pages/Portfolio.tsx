import React, { useState, useRef, useEffect } from 'react';
import bryanaPhoto from '@assets/yo-profesional_1775694043360.png';
import certISTQB from '@assets/Certificacion_ISTQB_CTFL_1775694133983.png';
import certGlobantAI from '@assets/CERT_Globant_Enterprise_AI_page-0001_1775694102520.jpg';
import certGlobantTA from '@assets/Training_Certificate_The_Test_Automation_Course_1775694377530.jpg';
import certPlatzi from '@assets/diploma-javascript-full-stack_page-0001_1775694117462.jpg';
import certML from '@assets/Altair_ML_1775694377533.jpg';
import certAWS from '@assets/aws_cloud_quest_practitioner_1775694377534.jpg';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Download,
  Code2,
  TerminalSquare,
  Cpu,
  BrainCircuit,
  TestTube2,
  Server,
  Layout,
  Sun,
  Moon,
  Globe,
  Menu,
  X,
  Play,
  Award,
  CheckCircle2,
  Mic,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  SiSelenium,
  SiCypress,
  SiPython,
  SiNodedotjs,
  SiReact,
  SiNestjs,
  SiJenkins,
  SiGitlab,
  SiPostman,
  SiTypescript,
  SiJavascript,
  SiAngular,
  SiTailwindcss,
  SiSpring,
} from 'react-icons/si';

function YouTubeThumbnail({
  videoId,
  title,
  compact = false,
}: {
  videoId: string;
  title: string;
  compact?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const thumb = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full border-0"
      />
    );
  }

  return (
    <button
      onClick={() => setPlaying(true)}
      className="relative w-full h-full group/thumb overflow-hidden block"
      aria-label={`Play ${title}`}
      data-testid={`play-${videoId}`}
    >
      <img
        src={thumb}
        alt={title}
        className={`w-full h-full object-cover transition-transform duration-700 group-hover/thumb:scale-105 ${compact ? 'object-center' : ''}`}
        onError={(e) => {
          (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        }}
      />
      <div className="absolute inset-0 bg-black/40 group-hover/thumb:bg-black/20 transition-colors duration-300 flex items-center justify-center">
        <motion.div
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 rounded-full bg-white/95 flex items-center justify-center shadow-2xl"
        >
          <Play className="w-5 h-5 text-gray-900 ml-1" fill="currentColor" />
        </motion.div>
      </div>
    </button>
  );
}

function Navbar() {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: t('nav.about') },
    { href: '#experience', label: t('nav.experience') },
    { href: '#tech', label: t('nav.tech') },
    { href: '#projects', label: t('nav.projects') },
    { href: '#pitch', label: t('nav.pitch') },
    { href: '#contact', label: t('nav.contact') },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/70 backdrop-blur-xl border-b border-border/40">
      <div className="container max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <motion.a
          href="#"
          className="font-bold text-xl tracking-tight"
          data-testid="nav-logo"
          whileHover={{ scale: 1.05 }}
        >
          B<span className="text-primary">.</span>G
        </motion.a>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-testid={`nav-${link.href.replace('#', '')}`}
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-3 border-l border-border pl-5 ml-1">
            <button
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded border border-border/60 hover:border-border"
              data-testid="toggle-language"
            >
              <Globe className="w-3.5 h-3.5" />
              {language === 'en' ? 'ES' : 'EN'}
            </button>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              data-testid="toggle-theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          data-testid="mobile-menu-toggle"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 border-b border-border px-6 py-5 space-y-4 overflow-hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-sm font-medium text-foreground py-1.5"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <button
                onClick={() => { setLanguage(language === 'en' ? 'es' : 'en'); setIsOpen(false); }}
                className="flex items-center gap-2 text-sm font-medium"
              >
                <Globe className="w-4 h-4" />
                {language === 'en' ? 'Español' : 'English'}
              </button>
              <button
                onClick={() => { setTheme(theme === 'dark' ? 'light' : 'dark'); setIsOpen(false); }}
                className="flex items-center gap-2 text-sm font-medium"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                {theme === 'dark' ? 'Light' : 'Dark'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stagger = {
  container: {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  },
  item: {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
  },
};

function CyclingText({ wordsEs, wordsEn, language }: { wordsEs: string[]; wordsEn: string[]; language: string }) {
  const words = language === 'es' ? wordsEs : wordsEn;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <span className="relative inline-block overflow-hidden h-[1.2em] align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-110%', opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="block text-primary whitespace-nowrap"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface Project {
  id: string;
  titleKey: string;
  descKey: string;
  stack: string[];
  videoId?: string;
  demo?: string;
  repo?: string;
  image?: string;
}

function VideoCard({ project, t }: { project: Project; t: (k: string) => string }) {
  const videoId = project.videoId!;
  return (
    <motion.div
      className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col group"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      data-testid={`project-card-${project.id}`}
    >
      <div className="aspect-video w-full overflow-hidden bg-black relative">
        <YouTubeThumbnail videoId={videoId} title={t(project.titleKey)} compact />
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h4 className="font-semibold text-base mb-1 group-hover:text-primary transition-colors">{t(project.titleKey)}</h4>
        <p className="text-muted-foreground text-sm mb-4 flex-grow leading-relaxed">{t(project.descKey)}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.stack.map((s) => (
            <span key={s} className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-md font-medium">{s}</span>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border border-border hover:border-primary/60 hover:bg-primary/5 transition-colors"
            data-testid={`video-link-${project.id}`}
          >
            <Play className="w-3 h-3" fill="currentColor" />
            {t('projects.video')}
          </a>
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border border-border hover:border-border/80 hover:bg-secondary transition-colors"
              data-testid={`repo-link-${project.id}`}
            >
              <Github className="w-3 h-3" />
              {t('projects.repo')}
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function DemoCard({ project, t }: { project: Project; t: (k: string) => string }) {
  return (
    <motion.div
      className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col group"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      data-testid={`project-card-${project.id}`}
    >
      <div className="aspect-video w-full overflow-hidden bg-muted relative">
        {project.image ? (
          <img
            src={project.image}
            alt={t(project.titleKey)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-secondary/50">
            <div className="text-center space-y-2">
              <ExternalLink className="w-8 h-8 text-primary/40 mx-auto" />
              <p className="text-xs text-muted-foreground font-medium">Live Demo</p>
            </div>
          </div>
        )}
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          data-testid={`demo-overlay-${project.id}`}
        >
          <span className="inline-flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
            <ExternalLink className="w-4 h-4" />
            {t('projects.demo')}
          </span>
        </a>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h4 className="font-semibold text-base mb-1 group-hover:text-primary transition-colors">{t(project.titleKey)}</h4>
        <p className="text-muted-foreground text-sm mb-4 flex-grow leading-relaxed">{t(project.descKey)}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.stack.map((s) => (
            <span key={s} className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-md font-medium">{s}</span>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
            data-testid={`demo-link-${project.id}`}
          >
            <ExternalLink className="w-3 h-3" />
            {t('projects.demo')}
          </a>
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border border-border hover:border-border/80 hover:bg-secondary transition-colors"
              data-testid={`repo-link-${project.id}`}
            >
              <Github className="w-3 h-3" />
              {t('projects.repo')}
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function SmallRepoCard({ project, t }: { project: Project; t: (k: string) => string }) {
  return (
    <motion.a
      href={project.repo}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-card border border-border rounded-xl p-4 flex items-start gap-3 group hover:border-primary/40 transition-colors"
      whileHover={{ x: 3 }}
      transition={{ duration: 0.2 }}
      data-testid={`repo-card-${project.id}`}
    >
      <Github className="w-4 h-4 mt-0.5 text-muted-foreground flex-shrink-0 group-hover:text-primary transition-colors" />
      <div className="min-w-0">
        <h4 className="font-medium text-sm mb-0.5 group-hover:text-primary transition-colors truncate">{t(project.titleKey)}</h4>
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{t(project.descKey)}</p>
        <div className="flex flex-wrap gap-1 mt-2">
          {project.stack.slice(0, 3).map((s) => (
            <span key={s} className="text-xs px-1.5 py-0.5 bg-secondary text-muted-foreground rounded">{s}</span>
          ))}
        </div>
      </div>
      <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0 mt-0.5 group-hover:text-primary transition-colors ml-auto" />
    </motion.a>
  );
}

const techCategories = [
  {
    labelKey: 'tech.qa',
    icon: <TestTube2 className="w-4 h-4" />,
    items: [
      { name: 'Playwright', Icon: null },
      { name: 'Selenium', Icon: SiSelenium },
      { name: 'Cypress', Icon: SiCypress },
      { name: 'Appium', Icon: null },
      { name: 'Postman', Icon: SiPostman },
      { name: 'GitLab CI', Icon: SiGitlab },
      { name: 'Jenkins', Icon: SiJenkins },
    ],
  },
  {
    labelKey: 'tech.backend',
    icon: <Server className="w-4 h-4" />,
    items: [
      { name: 'Node.js', Icon: SiNodedotjs },
      { name: 'NestJS', Icon: SiNestjs },
      { name: 'Express', Icon: null },
      { name: 'Python', Icon: SiPython },
      { name: 'Java', Icon: null },
      { name: 'Spring Boot', Icon: SiSpring },
    ],
  },
  {
    labelKey: 'tech.frontend',
    icon: <Layout className="w-4 h-4" />,
    items: [
      { name: 'React', Icon: SiReact },
      { name: 'TypeScript', Icon: SiTypescript },
      { name: 'JavaScript', Icon: SiJavascript },
      { name: 'Angular', Icon: SiAngular },
      { name: 'Tailwind', Icon: SiTailwindcss },
    ],
  },
  {
    labelKey: 'tech.ai',
    icon: <BrainCircuit className="w-4 h-4" />,
    items: [
      { name: 'Amazon Q', Icon: null },
      { name: 'Claude AI', Icon: null },
      { name: 'AI Testing', Icon: null },
      { name: 'ESP32', Icon: null },
      { name: 'MQTT', Icon: null },
    ],
  },
];

export default function Portfolio() {
  const { t, language } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const primaryProjects: Project[] = [
    {
      id: 'mobile',
      titleKey: 'p.mobile.title',
      descKey: 'p.mobile.desc',
      stack: ['Appium', 'Mobile', 'Python'],
      videoId: '0RnwAUYsJsU',
      repo: 'https://github.com/BryanGaray99/mobile-automation-practice',
    },
    {
      id: 'social',
      titleKey: 'p.social.title',
      descKey: 'p.social.desc',
      stack: ['WebSockets', 'Node.js', 'React'],
      videoId: 't34edsnhzso',
      repo: 'https://github.com/BryanGaray99/backend-social-canvas-socket',
    },
    {
      id: 'android',
      titleKey: 'p.android.title',
      descKey: 'p.android.desc',
      stack: ['Android', 'Java', 'GitHub API'],
      videoId: 'hZjFdzrLz2k',
      repo: 'https://github.com/BryanGaray99/Minimal-Github-Repo-Manager',
    },
    {
      id: 'ionic',
      titleKey: 'p.ionic.title',
      descKey: 'p.ionic.desc',
      stack: ['Ionic', 'Angular', 'Mobile'],
      videoId: 'nNMiyjAqh4I',
    },
    {
      id: 'iot-temp',
      titleKey: 'p.iot.temp.title',
      descKey: 'p.iot.temp.desc',
      stack: ['ESP32', 'IoT', 'MQTT'],
      videoId: '9m3REcRIBwo',
      repo: 'https://github.com/BryanGaray99/esp32-ubidots-temperature-control',
    },
    {
      id: 'iot-gas',
      titleKey: 'p.iot.gas.title',
      descKey: 'p.iot.gas.desc',
      stack: ['ESP32', 'IoT', 'Sensors'],
      videoId: 'sCVUJHfonZM',
      repo: 'https://github.com/BryanGaray99/esp32-ubidots-gas-leakage-fire-alert-system',
    },
    {
      id: 'ml',
      titleKey: 'p.ml.title',
      descKey: 'p.ml.desc',
      stack: ['Python', 'Django', 'ML'],
      demo: 'https://decision-tree-simulator.onrender.com/',
      image: 'https://i.ibb.co/6mvdCDD/preview.png',
      repo: 'https://github.com/BryanGaray99/ML-Predicci-n-de-Nivel-de-Afectados-en-Desastres-Naturales',
    },
    {
      id: 'astro',
      titleKey: 'p.astro.title',
      descKey: 'p.astro.desc',
      stack: ['React', 'Express', 'Fullstack'],
      demo: 'https://astro-place-b.netlify.app/',
    },
    {
      id: 'game',
      titleKey: 'p.game.title',
      descKey: 'p.game.desc',
      stack: ['JavaScript', 'Logic', 'Browser'],
      demo: 'https://bg-lcc-game.onrender.com/games',
    },
    {
      id: 'todo',
      titleKey: 'p.todo.title',
      descKey: 'p.todo.desc',
      stack: ['React', 'JavaScript'],
      demo: 'https://bryangaray99.github.io/TODO-Machine-with-React/',
    },
  ];

  const secondaryProjects: Project[] = [
    {
      id: 'qaai',
      titleKey: 'p.qaai.title',
      descKey: 'p.qaai.desc',
      stack: ['Playwright', 'TypeScript', 'AI'],
      repo: 'https://github.com/BryanGaray99/qa-ai-assistant-for-test-automation',
    },
    {
      id: 'playwright',
      titleKey: 'p.playwright.title',
      descKey: 'p.playwright.desc',
      stack: ['Playwright', 'E2E', 'Architecture'],
      repo: 'https://github.com/BryanGaray99/e-commerce.playwright-testing-model',
    },
    {
      id: 'cicd',
      titleKey: 'p.cicd.title',
      descKey: 'p.cicd.desc',
      stack: ['CI/CD', 'GitLab', 'Jenkins'],
      repo: 'https://github.com/BryanGaray99/ci_cd_practice',
    },
    {
      id: 'nest',
      titleKey: 'p.nest.title',
      descKey: 'p.nest.desc',
      stack: ['NestJS', 'API', 'Architecture'],
      repo: 'https://github.com/BryanGaray99/nest-api-model',
    },
    {
      id: 'portfolio-repo',
      titleKey: 'p.portfolio.title',
      descKey: 'p.portfolio.desc',
      stack: ['HTML', 'CSS', 'Responsive'],
      repo: 'https://github.com/BryanGaray99/ipc-portfolio-responsive',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />

      {/* ── HERO ── */}
      <section id="about" ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated grid background */}
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
            style={{
              backgroundImage: `linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-primary/5 rounded-full blur-[100px] -z-10" />
        </div>

        {/* Full-bleed photo — right side, blends into background */}
        <motion.div
          className="absolute right-0 inset-y-0 hidden md:block pointer-events-none select-none"
          style={{ width: 'clamp(340px, 42%, 560px)' }}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: EASE_OUT }}
        >
          <img
            src={bryanaPhoto}
            alt="Bryan Garay"
            className="w-full h-full object-cover object-top"
            data-testid="hero-photo"
          />
          {/* Fade left */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, var(--color-background) 0%, transparent 45%)' }} />
          {/* Fade right */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to left, var(--color-background) 0%, transparent 30%)' }} />
          {/* Fade top */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, var(--color-background) 0%, transparent 25%)' }} />
          {/* Fade bottom */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, var(--color-background) 0%, transparent 30%)' }} />
        </motion.div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 container max-w-6xl mx-auto px-6 pt-28 pb-20 w-full">
          <motion.div variants={stagger.container} initial="hidden" animate="show" className="max-w-xl">
            <motion.div variants={stagger.item} className="mb-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20 uppercase tracking-wider">
                <TerminalSquare className="w-3 h-3" />
                Guayaquil, Ecuador
              </span>
            </motion.div>

            <motion.h1 variants={stagger.item} className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-3 leading-[1.05]">
              Bryan Garay
            </motion.h1>

            <motion.div variants={stagger.item} className="text-xl sm:text-2xl font-semibold mb-6 flex items-center h-9 overflow-hidden">
              <CyclingText
                language={language}
                wordsEs={['QA Engineer', 'Software Engineer', 'Tech Educator', 'AI Test Builder']}
                wordsEn={['QA Engineer', 'Software Engineer', 'Tech Educator', 'AI Test Builder']}
              />
            </motion.div>

            <motion.p variants={stagger.item} className="text-base text-muted-foreground mb-8 max-w-md leading-relaxed">
              {t('about.summary')}
            </motion.p>

            <motion.div variants={stagger.item} className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 text-sm"
                data-testid="hero-cta-projects"
              >
                {t('hero.cta')}
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="https://drive.google.com/file/d/1yflmjAWxrLST2bfnsumgg2aYz_aeZ6DX/view"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold border border-border hover:bg-secondary transition-colors text-sm"
                data-testid="hero-cta-cv"
              >
                <Download className="w-4 h-4" />
                {t('hero.cv')}
              </a>
              <div className="flex items-center gap-1">
                {[
                  { href: 'https://github.com/BryanGaray99', icon: <Github className="w-5 h-5" />, label: 'GitHub' },
                  { href: 'https://www.linkedin.com/in/bryan-garay-adm/', icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn' },
                  { href: 'mailto:b.garay.adm@gmail.com', icon: <Mail className="w-5 h-5" />, label: 'Email' },
                ].map(({ href, icon, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                    data-testid={`hero-link-${label.toLowerCase()}`}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div variants={stagger.item} className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-border/40">
              {[
                { value: '3+', labelEs: 'Años exp.', labelEn: 'Years exp.' },
                { value: '200+', labelEs: 'Escenarios auto.', labelEn: 'Scenarios auto.' },
                { value: '95%', labelEs: 'ISTQB CTFL', labelEn: 'ISTQB CTFL' },
                { value: '40+', labelEs: 'Bugs críticos', labelEn: 'Critical bugs' },
              ].map(({ value, labelEs, labelEn }) => (
                <div key={value} data-testid={`stat-${value}`}>
                  <div className="text-2xl font-bold text-foreground">{value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{language === 'es' ? labelEs : labelEn}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── FEATURED PROJECT ── */}
      <section className="py-16 md:py-24 border-y border-border/50 bg-secondary/20">
        <div className="container max-w-6xl mx-auto px-6">
          <FadeIn className="mb-3">
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">{t('featured.label')}</span>
          </FadeIn>
          <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 md:gap-16 items-center">
            <FadeIn>
              <div className="rounded-2xl overflow-hidden border border-border shadow-2xl aspect-video bg-black">
                <YouTubeThumbnail videoId="R-3dU2MArw8" title={t('featured.title')} />
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('featured.title')}</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">{t('featured.desc')}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {['Playwright', 'Robot Framework', 'CI/CD', 'Python', 'AI'].map((s) => (
                  <span key={s} className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-medium">{s}</span>
                ))}
              </div>
              <a
                href="https://www.youtube.com/watch?v=R-3dU2MArw8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/25"
                data-testid="featured-watch-link"
              >
                <Play className="w-4 h-4" fill="currentColor" />
                {t('featured.watch')}
              </a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="py-20 md:py-28">
        <div className="container max-w-6xl mx-auto px-6">
          <FadeIn className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <Code2 className="text-primary w-5 h-5" />
              <h2 className="text-3xl font-bold">{t('exp.title')}</h2>
            </div>
            <div className="h-px bg-border mt-4" />
          </FadeIn>

          <div className="relative">
            <div className="hidden md:block absolute left-[8rem] top-0 bottom-0 w-px bg-border" />
            <div className="space-y-8">

              {/* Globant */}
              <FadeIn delay={0}>
                <div className="relative md:grid md:grid-cols-[8rem_1fr] gap-8">
                  <div className="hidden md:flex flex-col items-end pr-4 pt-5">
                    <span className="text-xs font-semibold text-primary">2023</span>
                    <span className="text-xs text-muted-foreground">Present</span>
                  </div>
                  <div className="absolute left-0 md:left-[8rem] w-3 h-3 rounded-full -translate-x-1.5 mt-5 bg-primary shadow-[0_0_14px_rgba(99,179,237,0.6)]" />
                  <div className="bg-card border border-primary/30 rounded-2xl p-6 hover:border-primary/60 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <h3 className="text-lg font-semibold">{t('exp.role1')}</h3>
                      <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full md:hidden">{t('exp.time1')}</span>
                    </div>
                    <div className="text-primary font-semibold text-sm mb-4">{t('exp.company1')}</div>

                    {/* Sub-projects */}
                    <div className="mb-4 space-y-1">
                      {[t('exp.item1.disney'), t('exp.item1.inter'), t('exp.item1.laliga')].map((proj, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground/80">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-primary/40 flex-shrink-0" />
                          <span><strong className="text-foreground/70">{proj.split('—')[0]}</strong>{proj.includes('—') ? `— ${proj.split('—')[1]}` : ''}</span>
                        </div>
                      ))}
                    </div>

                    <ul className="space-y-2 border-t border-border/50 pt-4">
                      {[t('exp.item1.1'), t('exp.item1.2'), t('exp.item1.3')].map((item, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {['Robot Framework', 'Python', 'GitLab CI', 'Amazon Q', 'MCP', 'ReportPortal', 'Jira/Xray', 'Selenium/Java', 'Postman'].map(tag => (
                        <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Kodim */}
              <FadeIn delay={0.1}>
                <div className="relative md:grid md:grid-cols-[8rem_1fr] gap-8">
                  <div className="hidden md:flex flex-col items-end pr-4 pt-5">
                    <span className="text-xs text-muted-foreground">Oct – Nov</span>
                    <span className="text-xs text-muted-foreground">2023</span>
                  </div>
                  <div className="absolute left-0 md:left-[8rem] w-3 h-3 rounded-full -translate-x-1.5 mt-5 bg-border" />
                  <div className="bg-card border border-border rounded-2xl p-6 hover:border-border/80 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <h3 className="text-lg font-semibold">{t('exp.role2')}</h3>
                      <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full md:hidden">{t('exp.time2')}</span>
                    </div>
                    <div className="text-muted-foreground font-medium text-sm mb-4">{t('exp.company2')}</div>
                    <ul className="space-y-2">
                      {[t('exp.item2.1'), t('exp.item2.2')].map((item, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-border" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {['Ruby on Rails', 'Unit Testing'].map(tag => (
                        <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* ANAI */}
              <FadeIn delay={0.2}>
                <div className="relative md:grid md:grid-cols-[8rem_1fr] gap-8">
                  <div className="hidden md:flex flex-col items-end pr-4 pt-5">
                    <span className="text-xs text-muted-foreground">Dec 2022</span>
                    <span className="text-xs text-muted-foreground">Apr 2023</span>
                  </div>
                  <div className="absolute left-0 md:left-[8rem] w-3 h-3 rounded-full -translate-x-1.5 mt-5 bg-border" />
                  <div className="bg-card border border-border rounded-2xl p-6 hover:border-border/80 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <h3 className="text-lg font-semibold">{t('exp.role3')}</h3>
                      <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full md:hidden">{t('exp.time3')}</span>
                    </div>
                    <div className="text-muted-foreground font-medium text-sm mb-4">{t('exp.company3')}</div>
                    <ul className="space-y-2">
                      {[t('exp.item3.1'), t('exp.item3.2')].map((item, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-border" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {['React', 'Spring Boot', 'React Native', 'Docker', 'GitLab', 'MariaDB'].map(tag => (
                        <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* ── EDUCATION ── */}
          <div className="mt-16">
            <FadeIn className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <Award className="text-primary w-5 h-5" />
                <h2 className="text-2xl font-bold">{t('edu.title')}</h2>
              </div>
              <div className="h-px bg-border mt-3" />
            </FadeIn>
            <div className="grid md:grid-cols-2 gap-5">
              <FadeIn delay={0}>
                <div className="bg-card border border-border rounded-2xl p-6 h-full hover:border-primary/30 transition-colors">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-semibold text-base">{t('edu.degree1')}</h3>
                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full shrink-0">{t('edu.time1')}</span>
                  </div>
                  <div className="text-primary text-sm font-medium mb-3">{t('edu.school1')}</div>
                  <p className="text-sm text-muted-foreground italic">{t('edu.thesis1')}</p>
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <div className="bg-card border border-border rounded-2xl p-6 h-full hover:border-primary/30 transition-colors">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-semibold text-base">{t('edu.degree2')}</h3>
                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full shrink-0">{t('edu.time2')}</span>
                  </div>
                  <div className="text-primary text-sm font-medium mb-3">{t('edu.school2')}</div>
                  <p className="text-sm text-muted-foreground">{t('edu.desc2')}</p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section id="tech" className="py-20 md:py-28 bg-secondary/20 border-y border-border/50">
        <div className="container max-w-6xl mx-auto px-6">
          <FadeIn className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <Cpu className="text-primary w-5 h-5" />
              <h2 className="text-3xl font-bold">{t('tech.title')}</h2>
            </div>
            <div className="h-px bg-border mt-4" />
          </FadeIn>

          <motion.div
            className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5"
            variants={stagger.container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {techCategories.map((cat) => (
              <motion.div
                key={cat.labelKey}
                variants={stagger.item}
                className="bg-card border border-border rounded-2xl p-5 hover:border-primary/40 transition-colors group"
              >
                <div className="flex items-center gap-2 mb-5 text-primary">
                  {cat.icon}
                  <h3 className="font-semibold text-sm">{t(cat.labelKey)}</h3>
                </div>
                <div className="space-y-2">
                  {cat.items.map(({ name, Icon }) => (
                    <div key={name} className="flex items-center gap-2.5 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors">
                      {Icon ? (
                        <Icon className="w-4 h-4 flex-shrink-0 text-muted-foreground" />
                      ) : (
                        <span className="w-4 h-4 flex-shrink-0 flex items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                        </span>
                      )}
                      {name}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="py-20 md:py-28">
        <div className="container max-w-6xl mx-auto px-6">
          <FadeIn className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <Code2 className="text-primary w-5 h-5" />
              <h2 className="text-3xl font-bold">{t('projects.title')}</h2>
            </div>
            <div className="h-px bg-border mt-4" />
          </FadeIn>

          <FadeIn className="mb-4">
            <h3 className="text-base font-semibold text-muted-foreground uppercase tracking-wider text-sm mb-6">
              {t('projects.primary')}
            </h3>
          </FadeIn>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16"
            variants={stagger.container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
          >
            {primaryProjects.map((project) => (
              <motion.div key={project.id} variants={stagger.item}>
                {project.videoId ? (
                  <VideoCard project={project} t={t} />
                ) : (
                  <DemoCard project={project} t={t} />
                )}
              </motion.div>
            ))}
          </motion.div>

          <FadeIn className="mb-5">
            <div className="flex items-center gap-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                {t('projects.secondary')}
              </h3>
              <div className="flex-1 h-px bg-border" />
            </div>
          </FadeIn>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
            variants={stagger.container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
          >
            {secondaryProjects.map((project) => (
              <motion.div key={project.id} variants={stagger.item}>
                <SmallRepoCard project={project} t={t} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ELEVATOR PITCH ── */}
      <section id="pitch" className="py-20 md:py-28 bg-secondary/20 border-y border-border/50">
        <div className="container max-w-6xl mx-auto px-6">
          <FadeIn className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <Mic className="text-primary w-5 h-5" />
              <h2 className="text-3xl font-bold">{t('pitch.title')}</h2>
            </div>
            <p className="text-muted-foreground mt-3">{t('pitch.desc')}</p>
            <div className="h-px bg-border mt-4" />
          </FadeIn>
          <FadeIn>
            <div className="max-w-3xl mx-auto rounded-2xl overflow-hidden border border-border shadow-2xl aspect-video bg-black">
              <YouTubeThumbnail videoId="WmkkNWSADGU" title={t('pitch.title')} />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section id="certs" className="py-20 md:py-28">
        <div className="container max-w-6xl mx-auto px-6">
          <FadeIn className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <Award className="text-primary w-5 h-5" />
              <h2 className="text-3xl font-bold">{t('certs.title')}</h2>
            </div>
            <div className="h-px bg-border mt-4" />
          </FadeIn>
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            variants={stagger.container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {[
              { img: certISTQB, label: 'ISTQB® CTFL', sub: 'Brightest GmbH · 2025' },
              { img: certGlobantAI, label: 'Globant Enterprise AI', sub: 'Globant University · 2025' },
              { img: certGlobantTA, label: 'Test Automation Course', sub: 'Globant University · 2024' },
              { img: certPlatzi, label: 'Full Stack JS Developer', sub: 'Platzi · 2023' },
              { img: certML, label: 'Machine Learning Master', sub: 'Altair RapidMiner' },
              { img: certAWS, label: 'AWS Cloud Quest', sub: 'Amazon Web Services · 2024' },
            ].map(({ img, label, sub }, i) => (
              <motion.div
                key={i}
                variants={stagger.item}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all hover:shadow-xl hover:-translate-y-1 cursor-zoom-in"
                onClick={() => window.open(img, '_blank')}
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={img}
                    alt={label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="px-4 py-3 border-t border-border/60">
                  <p className="font-semibold text-sm leading-tight">{label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-20 md:py-28 bg-secondary/20 border-t border-border/50">
        <div className="container max-w-6xl mx-auto px-6">
          <FadeIn>
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-5">{t('contact.title')}</h2>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">{t('contact.desc')}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="mailto:b.garay.adm@gmail.com"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
                  data-testid="contact-email-btn"
                >
                  <Mail className="w-5 h-5" />
                  {t('contact.email')}
                </a>
                {[
                  { href: 'https://github.com/BryanGaray99', icon: <Github className="w-5 h-5" />, label: 'GitHub' },
                  { href: 'https://www.linkedin.com/in/bryan-garay-adm/', icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn' },
                  {
                    href: 'https://drive.google.com/file/d/1yflmjAWxrLST2bfnsumgg2aYz_aeZ6DX/view',
                    icon: <Download className="w-5 h-5" />,
                    label: 'CV',
                  },
                ].map(({ href, icon, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/5 transition-colors"
                    data-testid={`contact-link-${label.toLowerCase()}`}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <footer className="py-6 text-center text-sm text-muted-foreground border-t border-border">
        <p>© {new Date().getFullYear()} Bryan Garay — QA Automation Engineer</p>
      </footer>
    </div>
  );
}
