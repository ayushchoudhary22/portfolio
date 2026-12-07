import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Download,
  ExternalLink,
  Code2,
  Shield,
  Database,
  Terminal,
  Award,
  Cpu,
  Eye,
  X,
  Layers,
  Globe,
  Copy,
  Check,
  ChevronRight,
  Sparkles,
  Bot,
  Briefcase,
  GraduationCap,
  MapPin,
  Menu,
  Phone,
  Gem,
  Leaf,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./index.css";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const projectCategories = [
  "All",
  "Client & Full-Stack",
  "AI & RAG",
  "Cybersecurity",
  "Data Science & IoT",
];

const projectsData = [
  {
    title: "ForeverJewelStudio",
    category: "Client & Full-Stack",
    badge: "Client Project • Live",
    featured: true,
    icon: <Gem size={22} />,
    desc: "Client-facing fine jewelry e-commerce storefront designed, developed, and deployed on Vercel for certified moissanite solitaire rings.",
    longDesc:
      "Independently designed, developed, and deployed a production jewelry e-commerce storefront for ForeverJewells on Vercel. Translated client business requirements into a conversion-focused shopping experience featuring certified VVS1 D-Color moissanite solitaire rings, eternity bands, category browsing, search, wishlist, cart, Razorpay checkout, and order tracking.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "Supabase",
      "Razorpay",
      "Resend",
      "Vercel",
    ],
    githubLink: "https://github.com/apex97493-tech/ring",
    liveLink: "https://www.foreverjewells.com/",
    achievements: [
      "Independently designed, developed, and deployed a client-facing jewelry storefront on Vercel, translating business requirements into a responsive, conversion-focused shopping experience.",
      "Built product-focused interfaces showcasing moissanite solitaire rings and fine jewelry with intuitive navigation, responsive layouts, and polished UI/UX.",
      "Implemented end-to-end e-commerce workflows including product search, category filtering, wishlist, cart, Razorpay checkout, order tracking, and admin management.",
    ],
  },
  {
    title: "Krishna Vedic",
    category: "Client & Full-Stack",
    badge: "Client Project • Live",
    featured: true,
    icon: <Leaf size={22} />,
    desc: "End-to-end business web application and e-commerce storefront built for an artisanal cold-pressed oil and stone-ground spice brand.",
    longDesc:
      "Developed and deployed a full-stack business web application for Krishna Vedic, transforming client requirements into a responsive, product-focused storefront and admin operations console. Built on a TypeScript monorepo with a React + Vite frontend, Express + Prisma backend, shared Zod schemas, inventory/coupon workflows, and Vercel deployment.",
    tags: [
      "React.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "Zod",
    ],
    githubLink: "https://github.com/Teamkrishnavedic/Krishna-Vedic",
    liveLink: "https://krishna-vedic.vercel.app/",
    achievements: [
      "Developed and deployed a business website for a client, transforming business requirements into a responsive product-focused web application.",
      "Executed end-to-end development including frontend implementation, multi-variant product presentation, cart/checkout flows, and Vercel deployment.",
      "Collaborated using Git-based version control and monorepo workflows with shared Zod contracts, Prisma ORM, RBAC admin governance, and security hardening.",
    ],
  },
  {
    title: "MadadgaarAI",
    category: "AI & RAG",
    badge: "Flagship AI • 47/47 Tests",
    featured: true,
    icon: <Bot size={22} />,
    desc: "45-route FastAPI real-time funding intelligence & multi-tenant RAG platform achieving 87.5% Hit@5 at 4.28 ms median latency.",
    longDesc:
      "An end-to-end real-time funding intelligence and multi-tenant RAG platform. Features 17 asynchronous live scrapers with a TLS-first Anti-404 guard, hybrid retrieval fusing BM25 and dense vectors via Reciprocal Rank Fusion (k=60) plus Cross-Encoder reranking, strict multi-tenant isolation across PostgreSQL (pgvector HNSW) and SQLite WAL, and an SSE-streamed Gemini 2.5 RAG assistant with clickable chunk citations.",
    tags: [
      "FastAPI",
      "Python",
      "Gemini 2.5 API",
      "PostgreSQL (pgvector)",
      "SQLite WAL",
      "BM25 + RRF",
      "Google OAuth 2.0",
      "JWT",
      "Pytest",
    ],
    githubLink: "https://github.com/3tbhai/MadadgarAI",
    liveLink: "",
    achievements: [
      "Engineered a 45-route FastAPI platform with 17 async live scrapers, a TLS-first Anti-404 guard, and a hybrid search pipeline fusing BM25 and dense vectors via Reciprocal Rank Fusion (k=60) plus Cross-Encoder reranking, achieving 87.5% Hit@5 at 4.28 ms median latency.",
      "Built multi-tenant Google OAuth 2.0 and rotating HTTP-only JWT authentication with strict tenant isolation across PostgreSQL (pgvector HNSW) and SQLite WAL, powering an SSE-streamed Gemini 2.5 RAG assistant with clickable chunk citations.",
      "Implemented PDF/DOCX resume skill matching (130+ skills), on-demand circular parsing, AI SOP/grant drafting, and automated SMTP/webhook/Web Push deadline alerts; verified with 47/47 Pytest tests.",
    ],
  },
  {
    title: "JKLU Cafeteria Portal",
    category: "Client & Full-Stack",
    badge: "Campus Production",
    featured: true,
    icon: <Globe size={22} />,
    desc: "Full-stack campus cafeteria management platform with encrypted dynamic QR codes, Azure AD SSO, RBAC, and Razorpay HMAC verification.",
    longDesc:
      "A digitized check-in and meal booking portal for JK Lakshmipat University students. Secures student authentication via Microsoft Azure AD SSO with role-based access control, generates encrypted dynamic QR codes for instant cafeteria entry, and processes online meal bookings through Razorpay with HMAC-SHA256 signature verification.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Azure AD SSO",
      "Razorpay",
      "RBAC",
      "Tailwind CSS",
    ],
    githubLink: "https://github.com/JKLU-MessPortal/Mess-Portal-",
    liveLink: "https://mess-portal-frontend.vercel.app/",
    achievements: [
      "Developed a full-stack campus cafeteria management platform featuring encrypted dynamic QR codes, Azure AD SSO, and role-based access control to digitize cafeteria entry and meal tracking.",
      "Integrated Razorpay payments with HMAC-SHA256 signature verification to enable secure online meal bookings.",
      "Built clean Tailwind UI with animated modals, real-time QR scanning feed, and meal preference management.",
    ],
  },
  {
    title: "Offline RAG Document Q&A",
    category: "AI & RAG",
    icon: <Sparkles size={22} />,
    desc: "100% offline Retrieval-Augmented Generation (RAG) Document Q&A web application built in Streamlit using TF-IDF and BM25 retrieval.",
    longDesc:
      "Developed during the Celebal Technologies Data Science internship, this completely offline Document Q&A system enables users to upload PDFs and query local documents privately using custom TF-IDF vectorization and BM25 lexical scoring with highlighted section extraction.",
    tags: ["Python", "Streamlit", "RAG", "TF-IDF", "BM25", "PyPDF", "NLP"],
    githubLink: "",
    liveLink: "",
    achievements: [
      "Built an offline RAG-based Document Q&A application in Streamlit using TF-IDF and BM25 retrieval techniques.",
      "Implemented custom document chunking, synonym-aware section extraction, and context boosting for accurate offline citation retrieval.",
      "Eliminated external API dependencies to support confidential local PDF querying.",
    ],
  },
  {
    title: "TalentPulse",
    category: "Client & Full-Stack",
    icon: <Layers size={22} />,
    desc: "AI-powered career placement & ATS intelligence platform featuring structured Pydantic schemas, blind screening mode, and rate limiting.",
    longDesc:
      "A modern career placement and ATS tracking ecosystem powered by FastAPI and React, integrating Google Gemini AI to deliver structured ATS alignment analysis, personalized career roadmaps, and hardened authentication security.",
    tags: [
      "React.js",
      "FastAPI",
      "Python",
      "MongoDB",
      "Google Gemini API",
      "PBKDF2 Hashing",
      "Pydantic",
      "Tailwind CSS",
    ],
    githubLink: "https://github.com/ayushchoudhary22/TalentPulse",
    liveLink: "",
    achievements: [
      "Architected a career placement and ATS tracking ecosystem using React and FastAPI, reducing candidate screening latency by 45%.",
      "Integrated Google Gemini AI via structured Pydantic schemas to deliver multi-metric ATS alignment and personalized career roadmaps.",
      "Hardened credential security using PBKDF2-HMAC-SHA256 with dynamic salts, sliding-window rate limiting, and blind screening mode.",
    ],
  },
  {
    title: "AI Penetration Testing Suite",
    category: "Cybersecurity",
    icon: <Shield size={22} />,
    desc: "Automated vulnerability scanner combining multi-threaded crawlers, Nmap port diagnostics, SQLi/XSS detectors, and Gemini AI remediation.",
    longDesc:
      "A modular cybersecurity audit tool written in Python & Flask. Featuring high-speed network diagnostics, spider crawling, and active vulnerability verification, the app provides real-time terminal log streaming and structured audit reporting.",
    tags: [
      "Python",
      "Flask",
      "WebSockets",
      "Nmap",
      "SQLMap",
      "Google Gemini API",
      "Security Auditing",
    ],
    githubLink: "https://github.com/ayushchoudhary22/Pentration-Tool",
    liveLink: "",
    achievements: [
      "Built custom multi-threaded crawler to index targets, extract headers and cookies, and discover hidden endpoints.",
      "Designed active detection engines for error-based SQL Injection and reflective Cross-Site Scripting (XSS).",
      "Integrated Google Gemini API to analyze vulnerability payloads and generate actionable step-by-step code remediations.",
    ],
  },
  {
    title: "Spam Email Detection & Anti-Phishing",
    category: "Cybersecurity",
    icon: <Terminal size={22} />,
    desc: "Hybrid voting classifier and Keras 1D-CNN deep learning models classifying spam & phishing emails with 98.83% accuracy.",
    longDesc:
      "A machine learning and deep learning project analyzing SMS and email datasets. Contrasts classical TF-IDF ensemble classifiers against a 1D Convolutional Neural Network (CNN) for high-accuracy spam and phishing detection.",
    tags: [
      "Python",
      "NLP",
      "Scikit-Learn",
      "TensorFlow",
      "Keras",
      "Streamlit",
      "CNN",
    ],
    githubLink: "https://github.com/ayushchoudhary22/Spam-Email-Detection",
    liveLink:
      "https://spam-email-detection-88eesv2sbzfhcpumxacwil.streamlit.app/",
    achievements: [
      "Developed a Hybrid VotingClassifier (Naive Bayes + Linear SVM + Random Forest) hitting 97.66% accuracy.",
      "Trained a Keras CNN (Embedding, Conv1D, MaxPooling, Dropout) achieving 98.83% spam/phishing detection accuracy.",
      "Created a live Streamlit web portal allowing users to evaluate email text and headers dynamically.",
    ],
  },
  {
    title: "IoT Smart Water Supply Monitoring",
    category: "Data Science & IoT",
    icon: <Cpu size={22} />,
    desc: "Arduino-based smart water supply monitoring system with real-time serial telemetry and Python WhatsApp alerts (JNU Internship).",
    longDesc:
      "Built during the IoT internship at Jawaharlal Nehru University (JNU), this system bridges Arduino hardware sensors with automated Python monitoring to stream real-time water supply telemetry and dispatch instant WhatsApp notifications on threshold events.",
    tags: ["Arduino", "Python", "PySerial", "PyWhatKit", "IoT", "Automation"],
    githubLink: "",
    liveLink: "",
    achievements: [
      "Built an Arduino-based smart water supply monitoring system with continuous real-time serial telemetry.",
      "Created Python automation scripts using pyserial and pywhatkit to parse sensor logs and trigger automated WhatsApp alerts.",
      "Implemented cooldown and threshold validation protocols to prevent duplicate alert spam.",
    ],
  },
  {
    title: "Desktop E-Voting System",
    category: "Data Science & IoT",
    icon: <Code2 size={22} />,
    desc: "Python desktop GUI application featuring role-based voter/admin workflows, duplicate-vote prevention, and persistent JSON storage.",
    longDesc:
      "A local desktop GUI application built with Python and Tkinter to manage electronic elections. Features distinct panels for voters and administrators, duplicate-vote verification, and persistent JSON data storage.",
    tags: ["Python", "Tkinter", "Pillow (PIL)", "JSON DB", "Desktop GUI"],
    githubLink: "https://github.com/ayushchoudhary22/voting-Machine-using-python",
    liveLink: "",
    achievements: [
      "Designed a role-based login system separating standard voters from administrative operators.",
      "Utilized JSON file storage to persistently track candidate records, vote tallies, and credentials.",
      "Enforced voter verification to prevent duplicate votes within the same election session.",
    ],
  },
];

const certificationsData = [
  {
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google / Coursera",
    featured: true,
    desc: "8-course credential covering incident triage, SIEM & SOC workflows, Linux security, network defense, packet analysis, and SQL.",
    tags: ["Cybersecurity", "SIEM", "Linux", "Network Defense"],
    link: "/certificates/coursera-google-1.pdf",
    isImage: false,
  },
  {
    title: "IBM Python for Data Science, AI & Development",
    issuer: "IBM / Coursera",
    featured: true,
    desc: "Validates proficiency in core Python programming, data analysis libraries (Pandas, NumPy), and consuming RESTful web APIs.",
    tags: ["Python", "Data Science", "AI", "REST APIs"],
    link: "/certificates/python-ds-ai.pdf",
    isImage: false,
  },
  {
    title: "Red Hat System Administration I (RH124)",
    issuer: "Red Hat",
    featured: true,
    desc: "Official Red Hat RH124 training verifying Linux systems administration, user permissions, storage management, and process controls.",
    tags: ["Linux", "Red Hat", "SysAdmin", "Security"],
    link: "/certificates/red-hat.png",
    isImage: true,
  },
  {
    title: "Ethical Hacking Foundation",
    issuer: "Cybersecurity Training",
    featured: true,
    desc: "Validates core principles of penetration testing lifecycle, network vulnerability scanning, threat identification, and remediation.",
    tags: ["Penetration Testing", "Ethical Hacking", "InfoSec"],
    link: "/certificates/ehf.pdf",
    isImage: false,
  },
  {
    title: "EC-Council Certified Ethical Hacker (CEH v13)",
    issuer: "EC-Council",
    featured: false,
    desc: "ANSI-accredited cybersecurity credential verifying penetration testing methodologies, vulnerability assessments, and network countermeasures.",
    tags: ["CEH v13", "Penetration Testing", "OWASP", "Network Defense"],
    link: "/certificates/ECC-CEH-ANSI-Certificate.pdf",
    isImage: false,
  },
  {
    title: "Big Data & Apache Spark",
    issuer: "Academic Credential",
    featured: false,
    desc: "Demonstrates parallel computing paradigms, Spark DataFrames, distributed datasets, and real-time batch/stream processing.",
    tags: ["Big Data", "Apache Spark", "Distributed Computing"],
    link: "/certificates/big-data.pdf",
    isImage: false,
  },
];

const techPills = [
  { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", invert: true },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "PyTorch", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
  { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((proj) => proj.category === activeFilter);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("ayushchoudhary18481@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Certifications", href: "#credentials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="app-container">
      {/* Modern Mesh Grid Background */}
      <div className="modern-mesh-bg" />

      {/* Floating Navbar */}
      <nav className="navbar">
        <a href="#" className="nav-brand">
          Ayush Choudhary
          <span className="nav-badge">Full-Stack &amp; AI</span>
        </a>

        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a href="#contact" className="nav-cta">
            Let&apos;s Connect <ChevronRight size={14} />
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mobile-drawer"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-drawer-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
                <ChevronRight size={15} />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section
        id="about"
        className="section-container"
        style={{ minHeight: "92vh", display: "flex", flexDirection: "column", justifyContent: "center" }}
      >
        <div className="hero-content">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.div variants={fadeIn} className="status-indicator">
              <span className="pulse-dot" />
              <span>Jaipur, India • Open to Full-Stack &amp; AI Roles</span>
            </motion.div>

            <motion.h1 variants={fadeIn} className="hero-name">
              Shipping Production, <br />
              <span className="hero-name-gradient">Full-Stack &amp; AI Apps</span>.
            </motion.h1>

            <motion.div variants={fadeIn} className="hero-roles">
              <span>Full-Stack Developer</span>
              <span style={{ color: "var(--accent-emerald)" }}>•</span>
              <span style={{ color: "var(--accent-cyan)" }}>AI &amp; RAG Engineer</span>
              <span style={{ color: "var(--accent-emerald)" }}>•</span>
              <span>JKLU CSE &apos;27</span>
            </motion.div>

            <motion.p variants={fadeIn} className="hero-bio">
              I&apos;m <strong style={{ color: "white" }}>Ayush Choudhary</strong>, a B.Tech CSE student (2023–2027) at{" "}
              <strong style={{ color: "white" }}>JK Lakshmipat University</strong> with experience building and deploying
              client-facing web applications (
              <a href="https://www.foreverjewells.com/" target="_blank" rel="noopener noreferrer" className="inline-link">
                ForeverJewelStudio
              </a>
              ,{" "}
              <a href="https://krishna-vedic.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-link">
                Krishna Vedic
              </a>
              ) and AI-integrated products (
              <a href="https://github.com/3tbhai/MadadgarAI" target="_blank" rel="noopener noreferrer" className="inline-link">
                MadadgaarAI
              </a>
              ). Skilled in React, Next.js, FastAPI, Node.js, MongoDB, PostgreSQL, REST APIs, and Google Gemini API.
            </motion.p>

            <motion.div variants={fadeIn} className="hero-badges-strip">
              <span className="hero-tag highlight">🚀 2 Live Client Storefronts</span>
              <span className="hero-tag">⚡ React / Next.js &amp; FastAPI</span>
              <span className="hero-tag">🤖 Gemini 2.5 &amp; Hybrid RAG</span>
              <span className="hero-tag">🔐 OAuth 2.0 / JWT / RBAC</span>
              <span className="hero-tag">🐧 Linux (RH124) &amp; Docker</span>
            </motion.div>

            <motion.div variants={fadeIn} className="hero-cta-row">
              <a href="/Ayush_Choudhary_Resume.pdf" download className="btn btn-primary">
                <Download size={18} /> Download Resume
              </a>
              <a href="#projects" className="btn btn-secondary">
                Explore Projects
              </a>
              <div className="hero-social-pills">
                <a
                  href="https://github.com/ayushchoudhary22"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label="GitHub Profile"
                  title="GitHub"
                >
                  <FaGithub size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/ayush-choudhary-767080285/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                >
                  <FaLinkedin size={18} />
                </a>
                <a
                  href="mailto:ayushchoudhary18481@gmail.com"
                  className="social-icon-btn"
                  aria-label="Send Email"
                  title="Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Photo & Developer Terminal Hub */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hero-visual-col"
          >
            {/* Real Headshot Profile Card */}
            <div className="hero-photo-card glass-panel">
              <div className="hero-photo-wrapper">
                <img
                  src="/profile.png"
                  alt="Ayush Choudhary"
                  className="hero-profile-img"
                />
                <div className="hero-photo-badge">
                  <Sparkles size={14} color="var(--accent-emerald)" />
                  <span>Full-Stack &amp; AI Engineer</span>
                </div>
              </div>
              <div className="hero-photo-footer">
                <div>
                  <h3 className="hero-photo-name">Ayush Choudhary</h3>
                  <p className="hero-photo-role">React • FastAPI • Node.js • Gemini AI</p>
                </div>
                <div className="hero-photo-status">
                  <span className="pulse-dot" />
                  <span>JKLU CSE &apos;27</span>
                </div>
              </div>
            </div>

            {/* Terminal Window */}
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="terminal-dot red" />
                  <span className="terminal-dot yellow" />
                  <span className="terminal-dot green" />
                </div>
                <span className="terminal-title">ayush@dev-node:~ (zsh)</span>
                <Terminal size={14} color="var(--accent-emerald)" />
              </div>

              <div className="terminal-body">
                <div className="terminal-line">
                  <span className="terminal-prompt">ayush@dev-node:~$ </span>
                  <span className="terminal-cmd">whoami</span>
                  <div className="terminal-output">
                    Ayush Choudhary — Full-Stack &amp; AI Developer @ JKLU
                  </div>
                </div>

                <div className="terminal-line">
                  <span className="terminal-prompt">ayush@dev-node:~$ </span>
                  <span className="terminal-cmd">ls ./production-launches</span>
                  <div className="terminal-output">
                    <span className="terminal-gold">[LIVE] ForeverJewelStudio — foreverjewells.com</span>
                    <br />
                    <span className="terminal-gold">[LIVE] Krishna Vedic — krishna-vedic.vercel.app</span>
                    <br />
                    <span>[AI] MadadgaarAI — 45-Route FastAPI + Gemini 2.5 RAG</span>
                  </div>
                </div>

                <div className="terminal-line" style={{ marginBottom: 0 }}>
                  <span className="terminal-prompt">ayush@dev-node:~$ </span>
                  <span className="terminal-cmd">echo $CORE_STACK</span>
                  <div className="terminal-output terminal-highlight">
                    React • Next.js • FastAPI • Node.js • PostgreSQL • MongoDB • Gemini
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Strip */}
        <div className="stats-strip">
          <div className="stat-item">
            <div className="stat-number">2<span> Live</span></div>
            <div className="stat-label">Client Storefronts Deployed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">87.5<span>%</span></div>
            <div className="stat-label">Hybrid RAG Hit@5 @ 4.28 ms</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">47<span>/47</span></div>
            <div className="stat-label">MadadgaarAI Pytest Verified</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">2<span></span></div>
            <div className="stat-label">Internships (Celebal &amp; JNU)</div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-container">
        <div className="section-header">
          <span className="section-tag">
            <Code2 size={14} /> Production &amp; Engineering Work
          </span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Client-facing web storefronts deployed on Vercel, multi-tenant RAG AI systems, campus platforms, and security tooling.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="filter-container">
          {projectCategories.map((cat, i) => (
            <button
              key={i}
              type="button"
              className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className={`glass-panel project-card ${project.featured ? "project-card-featured" : ""}`}
              >
                <div className="project-card-header">
                  <div className="project-icon-box">{project.icon}</div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.35rem" }}>
                    {project.badge && (
                      <span className="project-featured-badge">{project.badge}</span>
                    )}
                    <span className="project-category-tag">{project.category}</span>
                  </div>
                </div>

                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.desc}</p>

                <div className="project-tags">
                  {project.tags.slice(0, 4).map((tag, i) => (
                    <span key={i} className="tag">
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="tag">+{project.tags.length - 4} more</span>
                  )}
                </div>

                <div className="project-links-row">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="project-btn-link"
                  >
                    <Eye size={15} /> Details
                  </button>
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn-link"
                    >
                      <FaGithub size={15} /> GitHub
                    </a>
                  )}
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn-link project-live-pill"
                    >
                      <ExternalLink size={14} /> Open Live
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Experience & Education Section */}
      <section id="experience" className="section-container">
        <div className="section-header">
          <span className="section-tag">
            <Briefcase size={14} /> Career Journey
          </span>
          <h2 className="section-title">Experience &amp; Education</h2>
          <p className="section-subtitle">
            Industry internships in Data Science &amp; IoT alongside formal Computer Science engineering education.
          </p>
        </div>

        <div className="timeline">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="timeline-item">
            <div className="timeline-dot" />
            <span className="timeline-date">MAY 2026 — JULY 2026</span>
            <h3 className="timeline-title">Data Science Intern</h3>
            <h4 className="timeline-company">Celebal Technologies • Remote</h4>
            <ul className="timeline-bullets">
              <li>
                Built an offline RAG-based Document Q&amp;A application in Streamlit using <strong>TF-IDF</strong> and <strong>BM25</strong> retrieval techniques.
              </li>
              <li>
                Analyzed and visualized datasets using <strong>SARIMA</strong> sales forecasting with GridSearchCV and <strong>K-Means / DBSCAN / PCA</strong> clustering of 167 countries.
              </li>
              <li>
                Developed deep learning models using <strong>PyTorch</strong> and <strong>TensorFlow</strong>, including a CIFAR-10 CNN (<strong>68.99% accuracy</strong>) and an MNIST denoising autoencoder.
              </li>
            </ul>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="timeline-item">
            <div className="timeline-dot" style={{ borderColor: "var(--accent-cyan)" }} />
            <span className="timeline-date">MAY 2025 — JULY 2025</span>
            <h3 className="timeline-title">IoT Intern</h3>
            <h4 className="timeline-company">Jawaharlal Nehru University (JNU) • Delhi, India</h4>
            <ul className="timeline-bullets">
              <li>
                Built an Arduino-based smart water supply monitoring system with real-time serial telemetry and Python-based WhatsApp alerts using <strong>pyserial</strong> and <strong>pywhatkit</strong>.
              </li>
            </ul>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="timeline-item">
            <div className="timeline-dot" style={{ borderColor: "var(--accent-amber)" }} />
            <span className="timeline-date">2023 — 2027</span>
            <h3 className="timeline-title" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <GraduationCap size={22} color="var(--accent-amber)" />
              B.Tech in Computer Science Engineering
            </h3>
            <h4 className="timeline-company">JK Lakshmipat University • Jaipur, Rajasthan</h4>
            <ul className="timeline-bullets">
              <li>
                Core coursework: Data Structures &amp; Algorithms, Computer Networks, Operating Systems, Database Management Systems, and Software Engineering.
              </li>
              <li>
                Applying engineering fundamentals across production client storefronts, multi-tenant RAG systems, Linux administration, and application security.
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-container">
        <div className="section-header">
          <span className="section-tag">
            <Terminal size={14} /> Technical Arsenal
          </span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Full-stack frameworks, AI &amp; RAG pipelines, databases, cloud deployment, and security engineering tools.
          </p>
        </div>

        {/* Tech Icon Badges */}
        <div className="tech-icons-row">
          {techPills.map((tech, i) => (
            <div key={i} className="tech-icon-pill">
              <img
                src={tech.icon}
                alt={tech.name}
                style={tech.invert ? { filter: "invert(1) brightness(1.1)" } : undefined}
              />
              <span>{tech.name}</span>
            </div>
          ))}
        </div>

        {/* Categorized Skills */}
        <div className="skills-grid">
          {[
            {
              title: "Full Stack Development",
              icon: <Code2 size={22} color="var(--accent-cyan)" />,
              skills: [
                "HTML, CSS, JavaScript & TypeScript",
                "React.js, Next.js & Tailwind CSS",
                "Node.js, Express.js & REST APIs",
                "FastAPI & Python Backend Services",
                "Prisma ORM & Zod Validation",
                "Client Requirements to Production UI",
              ],
            },
            {
              title: "AI, RAG & Machine Learning",
              icon: <Bot size={22} color="var(--accent-emerald)" />,
              skills: [
                "Google Gemini 2.5 API & SSE Streaming",
                "Hybrid RAG (BM25 + Dense Vectors + RRF)",
                "Cross-Encoder Reranking & pgvector HNSW",
                "PyTorch & TensorFlow (CNNs, Autoencoders)",
                "SARIMA Forecasting, K-Means, DBSCAN & PCA",
                "Streamlit Apps & AI-Assisted Engineering",
              ],
            },
            {
              title: "Databases & Deployment",
              icon: <Database size={22} color="var(--accent-amber)" />,
              skills: [
                "SQL, PostgreSQL & pgvector",
                "MongoDB & MySQL",
                "SQLite WAL & Supabase",
                "Vercel Production Deployments",
                "Git & GitHub Collaborative Workflows",
                "Docker & Linux Systems (RHEL / Ubuntu)",
              ],
            },
            {
              title: "Security & Testing",
              icon: <Shield size={22} color="var(--accent-blue)" />,
              skills: [
                "JWT (Rotating HTTP-only) & Google OAuth 2.0",
                "Azure AD SSO & Razorpay HMAC-SHA256",
                "Bcrypt, PBKDF2 Hashing & RBAC",
                "Rate Limiting & Multi-Tenant Isolation",
                "Nmap & Wireshark Network Diagnostics",
                "Postman API Testing & Pytest Suites",
              ],
            },
          ].map((cat, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0, transition: { delay: idx * 0.08 } },
              }}
              className="glass-panel skill-card"
            >
              <div className="skill-card-top">
                {cat.icon}
                <h4 className="skill-card-title">{cat.title}</h4>
              </div>
              <ul className="skill-items-list">
                {cat.skills.map((skill, i) => (
                  <li key={i} className="skill-item-row">
                    <span className="skill-bullet" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Certifications Section */}
      <section id="credentials" className="section-container">
        <div className="section-header">
          <span className="section-tag">
            <Award size={14} /> Verified Credentials
          </span>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Industry credentials spanning Cybersecurity, Python &amp; AI Development, Linux System Administration, and Big Data.
          </p>
        </div>

        <div className="certs-grid">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { delay: index * 0.07 } },
              }}
              className={`glass-panel cert-card ${cert.featured ? "cert-card-resume" : ""}`}
            >
              <div className="cert-card-header">
                <div className="cert-icon-wrapper">
                  <Award size={22} />
                </div>
                <div>
                  <h4 className="cert-title">{cert.title}</h4>
                  <span style={{ fontSize: "0.8rem", color: "var(--accent-cyan)", fontFamily: "'Fira Code', monospace" }}>
                    {cert.issuer}
                  </span>
                </div>
              </div>

              <p className="cert-desc">{cert.desc}</p>

              <div className="project-tags" style={{ marginBottom: "1.2rem" }}>
                {cert.tags.map((tag, i) => (
                  <span key={i} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn-link"
              >
                {cert.isImage ? "View Certificate Image" : "Open PDF Credential"}
                <ExternalLink size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
            <motion.div
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
            >
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap", marginBottom: "0.7rem" }}>
                <span className="project-category-tag">{selectedProject.category}</span>
                {selectedProject.badge && (
                  <span className="project-featured-badge">{selectedProject.badge}</span>
                )}
              </div>

              <h3 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "1rem", color: "white" }}>
                {selectedProject.title}
              </h3>

              <p style={{ color: "var(--text-secondary)", fontSize: "1.02rem", lineHeight: "1.65", marginBottom: "1.5rem" }}>
                {selectedProject.longDesc}
              </p>

              <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "white", marginBottom: "0.8rem" }}>
                Key Technical Highlights
              </h4>
              <ul className="timeline-bullets" style={{ marginBottom: "1.8rem" }}>
                {selectedProject.achievements.map((ach, i) => (
                  <li key={i}>{ach}</li>
                ))}
              </ul>

              <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "white", marginBottom: "0.8rem" }}>
                Technologies Used
              </h4>
              <div className="project-tags" style={{ marginBottom: "2rem" }}>
                {selectedProject.tags.map((tag, i) => (
                  <span key={i} className="tag" style={{ borderColor: "rgba(16, 185, 129, 0.3)", color: "var(--accent-emerald)" }}>
                    {tag}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", borderTop: "1px solid rgba(255, 255, 255, 0.08)", paddingTop: "1.5rem" }}>
                {selectedProject.liveLink && (
                  <a href={selectedProject.liveLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: "0.65rem 1.35rem" }}>
                    <ExternalLink size={16} /> Open Live Website
                  </a>
                )}
                {selectedProject.githubLink && (
                  <a href={selectedProject.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: "0.65rem 1.35rem" }}>
                    <FaGithub size={16} /> View GitHub Repo
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Contact Section */}
      <section id="contact" className="section-container">
        <div className="section-header">
          <span className="section-tag">
            <Mail size={14} /> Direct Connection
          </span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Available for full-stack software engineering roles, AI-integrated product builds, and client web projects.
          </p>
          <div className="contact-location-row">
            <span><MapPin size={15} /> Jaipur, Rajasthan, India</span>
            <a href="tel:+918387072406"><Phone size={15} /> (+91) 8387072406</a>
          </div>
        </div>

        <div className="contact-grid">
          <div className="glass-panel contact-card">
            <div className="contact-icon-box">
              <Mail size={22} />
            </div>
            <div className="contact-label">Email Address</div>
            <a href="mailto:ayushchoudhary18481@gmail.com" className="contact-value">
              ayushchoudhary18481@gmail.com
            </a>
            <button type="button" onClick={handleCopyEmail} className="copy-btn">
              {copiedEmail ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
              {copiedEmail ? "Copied to Clipboard!" : "Copy Email"}
            </button>
          </div>

          <div className="glass-panel contact-card">
            <div className="contact-icon-box">
              <FaLinkedin size={22} />
            </div>
            <div className="contact-label">LinkedIn Profile</div>
            <a
              href="https://www.linkedin.com/in/ayush-choudhary-767080285/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-value"
            >
              linkedin.com/in/ayush-choudhary
            </a>
            <a
              href="https://www.linkedin.com/in/ayush-choudhary-767080285/"
              target="_blank"
              rel="noopener noreferrer"
              className="copy-btn"
              style={{ textDecoration: "none" }}
            >
              Open LinkedIn <ExternalLink size={13} />
            </a>
          </div>

          <div className="glass-panel contact-card">
            <div className="contact-icon-box">
              <FaGithub size={22} />
            </div>
            <div className="contact-label">GitHub Repositories</div>
            <a
              href="https://github.com/ayushchoudhary22"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-value"
            >
              github.com/ayushchoudhary22
            </a>
            <a
              href="https://github.com/ayushchoudhary22"
              target="_blank"
              rel="noopener noreferrer"
              className="copy-btn"
              style={{ textDecoration: "none" }}
            >
              Open GitHub <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-inner">
          <p>
            © {new Date().getFullYear()} Ayush Choudhary • Built with React &amp; Framer Motion.
          </p>
          <div className="footer-links">
            <a href="/Ayush_Choudhary_Resume.pdf" download>Resume PDF</a>
            <a href="https://www.foreverjewells.com/" target="_blank" rel="noopener noreferrer">ForeverJewelStudio</a>
            <a href="https://krishna-vedic.vercel.app/" target="_blank" rel="noopener noreferrer">Krishna Vedic</a>
            <a href="https://github.com/3tbhai/MadadgarAI" target="_blank" rel="noopener noreferrer">MadadgaarAI</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
