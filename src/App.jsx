import { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Code2, 
  Sparkles, 
  Smartphone, 
  Cpu, 
  Rocket, 
  Send, 
  Mail, 
  MessageSquare, 
  Check, 
  ExternalLink, 
  Briefcase, 
  Laptop,
  ArrowRight,
  Globe,
  FileCode2,
  GitBranch,
  Copy,
  Star,
  BookOpen,
  Layers
} from 'lucide-react';
import './App.css';

// Custom inline SVG components for Brand icons not included in recent lucide versions
const GithubIcon = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 18, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const PhoneIcon = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const WhatsappIcon = ({ size = 18, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const CONTACT_EMAIL = "davidanibedaniel@gmail.com";

// Flagship Featured Projects displayed with visual priority
const FEATURED_PROJECTS = [
  {
    id: "slap-bible-challenge",
    title: "SLAP Bible Challenge",
    badge: "Flagship Project",
    subtitle: "Interactive Scripture Quiz & Challenge Platform",
    description: "An engaging, responsive web challenge platform crafted for fast scripture trivia, interactive rounds, score progression, and seamless play across mobile and desktop devices.",
    tags: ["React.js", "JavaScript", "Interactive UI", "Responsive Design"],
    link: "https://github.com/Anibe007",
    linkLabel: "View on GitHub",
    type: "quiz",
    icon: BookOpen
  },
  {
    id: "gamad-ii",
    title: "GAMAD II",
    badge: "Flagship Project",
    subtitle: "Next-Generation Web Experience & Interface",
    description: "A second-generation frontend architecture engineered with clean modular components, fluid layout transitions, intuitive navigation, and a refined modern glass-inspired interface.",
    tags: ["React.js", "UI Architecture", "CSS3", "Performance"],
    link: "https://github.com/Anibe007",
    linkLabel: "View on GitHub",
    type: "platform",
    icon: Layers
  }
];

// Additional live deployed projects
const INITIAL_PROJECTS = [
  {
    id: 1,
    title: "E-Commerce Website",
    description: "Responsive online store with checkout capabilities, interactive product search, cart counters, and smooth item manipulation.",
    tags: ["JavaScript", "HTML5", "CSS3", "Vercel"],
    link: "https://amazon-project-u2tp.vercel.app/",
    type: "ecommerce"
  },
  {
    id: 2,
    title: "YouTube Clone",
    description: "Built a fully functional UI replica of YouTube featuring responsive sidebar toggling, search input fields, and embedded preview frames.",
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    link: "https://youtube-theta-eight.vercel.app/",
    type: "clone"
  },
  {
    id: 3,
    title: "Static Insure Portfolio",
    description: "A gorgeous, responsive modern landing page developed for a dummy insurance firm utilizing micro-animations and custom grid systems.",
    tags: ["HTML5", "CSS3", "Animations", "Vercel"],
    link: "https://insure-david.vercel.app/",
    type: "landing"
  }
];

const SERVICES = [
  {
    id: 1,
    icon: Laptop,
    title: "Frontend Development",
    description: "Architecting responsive, semantic, and modern client-side architectures using clean, standard, and optimized React/Javascript."
  },
  {
    id: 2,
    icon: Code2,
    title: "UI Implementation",
    description: "Translating pixel-perfect Figma/XD layouts into performant, dynamic CSS sheets, guaranteeing a visually stunning user experience."
  },
  {
    id: 3,
    icon: Cpu,
    title: "Website Optimization",
    description: "Analyzing script performance, minifying files, compressing graphics, and securing high Lighthouse audits for SEO success."
  }
];

const SKILLS = [
  { name: "React.js", icon: Code2 },
  { name: "JavaScript", icon: FileCode2 },
  { name: "HTML5", icon: Globe },
  { name: "CSS3", icon: Sparkles },
  { name: "Git", icon: GitBranch },
  { name: "GitHub", icon: GithubIcon }
];

const INITIAL_TESTIMONIALS = [
  {
    id: 1,
    name: "Samuel Lawal",
    role: "Project Lead",
    text: "David's work is incredible! He delivered my website exactly as I imagined, ahead of schedule, with clean code and amazing performance."
  },
  {
    id: 2,
    name: "Kezia Eleojo",
    role: "UX Researcher",
    text: "Highly professional and creative. David Anibe turned our visual specs into a pixel-perfect, snappy app. The interface has never looked this good!"
  },
  {
    id: 3,
    name: "Aaron Anibiet",
    role: "Fullstack Architect",
    text: "Excellent frontend skills, timely delivery, and amazing communication. He knows how to bridge the gap between design and functionality."
  }
];

const TYPING_PHRASES = [
  "modern web apps",
  "responsive interfaces",
  "interactive experiences",
  "clean user interfaces"
];

function App() {
  // Navigation State
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);

  // Typing Animation State
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typedText, setTypedText] = useState("");

  // Testimonials State
  const [testimonials, setTestimonials] = useState(() => {
    const saved = localStorage.getItem("david_portfolio_testimonials");
    return saved ? JSON.parse(saved) : INITIAL_TESTIMONIALS;
  });
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [newTestimonialName, setNewTestimonialName] = useState("");
  const [newTestimonialRole, setNewTestimonialRole] = useState("");
  const [newTestimonialText, setNewTestimonialText] = useState("");

  // Contact Form State
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success"); // success, error
  const [showToast, setShowToast] = useState(false);

  // Scroll Progress Bar
  const [scrollProgress, setScrollProgress] = useState(0);

  // Typing Effect Logic
  useEffect(() => {
    const currentPhrase = TYPING_PHRASES[phraseIndex];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentPhrase.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentPhrase.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      }, 90);
    }

    // Pause at full word
    if (!isDeleting && charIndex === currentPhrase.length) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 1500);
    }

    // Finished deleting, go to next phrase
    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex(prev => (prev + 1) % TYPING_PHRASES.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  // Scroll Listeners
  useEffect(() => {
    const handleScroll = () => {
      // Header scrolled state
      if (window.scrollY > 50) {
        setIsHeaderScrolled(true);
      } else {
        setIsHeaderScrolled(false);
      }

      // Scroll progress indicator
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // Track active section
      const sections = ["home", "services", "projects", "skills", "about", "testimonials", "contact"];
      const currentScroll = window.scrollY + 120; // offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (currentScroll >= top && currentScroll < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Save Testimonials to LocalStorage
  useEffect(() => {
    localStorage.setItem("david_portfolio_testimonials", JSON.stringify(testimonials));
  }, [testimonials]);

  // Handle Review Submission
  const handleAddTestimonial = (e) => {
    e.preventDefault();
    if (!newTestimonialName.trim() || !newTestimonialText.trim()) {
      triggerToast("Please fill in Name and Review message", "error");
      return;
    }

    const newReview = {
      id: Date.now(),
      name: newTestimonialName.trim(),
      role: newTestimonialRole.trim() || "Visitor",
      text: newTestimonialText.trim()
    };

    const updated = [newReview, ...testimonials];
    setTestimonials(updated);
    
    // Reset fields
    setNewTestimonialName("");
    setNewTestimonialRole("");
    setNewTestimonialText("");
    
    // Jump to the newly added review
    setCurrentTestimonialIndex(0);
    triggerToast("Thank you! Your testimonial has been posted.", "success");
  };

  // Handle Contact Submission
  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim()) {
      triggerToast("Name and Email are required", "error");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${contactName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${contactName.trim()}\nEmail: ${contactEmail.trim()}\n\nMessage:\n${contactMessage.trim() || "Hello David, I would like to connect with you."}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    triggerToast(`Opening your email app to send a message to ${CONTACT_EMAIL}.`, "success");
    setContactName("");
    setContactEmail("");
    setContactMessage("");
  };

  // Copy Email Helper
  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        triggerToast(`Copied ${CONTACT_EMAIL} to clipboard.`, "success");
      } else {
        triggerToast(`Email: ${CONTACT_EMAIL}`, "success");
      }
    } catch {
      triggerToast(`Email: ${CONTACT_EMAIL}`, "success");
    }
  };

  // Helper for Toasts
  const triggerToast = (msg, type = "success") => {
    setToastMessage(msg);
    setToastType(type);
    setShowToast(true);
    
    const timer = setTimeout(() => {
      setShowToast(false);
    }, 4000);

    return () => clearTimeout(timer);
  };

  // Testimonial Nav
  const handlePrevTestimonial = () => {
    setCurrentTestimonialIndex(prev => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNextTestimonial = () => {
    setCurrentTestimonialIndex(prev => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const activeTestimonial = testimonials[currentTestimonialIndex];

  return (
    <>
      {/* Ambient Background Orbs for Glass Refraction */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-orb orb-1"></div>
        <div className="ambient-orb orb-2"></div>
        <div className="ambient-orb orb-3"></div>
        <div className="ambient-grid"></div>
      </div>

      {/* Scroll Progress Bar */}
      <div 
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "3px",
          background: "linear-gradient(90deg, #3b82f6, #06b6d4)",
          width: `${scrollProgress}%`,
          zIndex: 2000,
          transition: "width 0.1s"
        }}
      />

      {/* HEADER & NAVIGATION */}
      <header className={`header ${isHeaderScrolled ? "scrolled" : ""}`}>
        <div className="container nav-container">
          <a href="#home" className="logo" onClick={() => setIsMenuOpen(false)}>
            <Sparkles size={20} className="text-gradient" style={{ strokeWidth: 3 }} />
            <span>dAViD_ANiBE</span>
          </a>

          {/* Nav Menu */}
          <nav className={`nav-menu ${isMenuOpen ? "open" : ""}`}>
            <a 
              href="#home" 
              className={`nav-link ${activeSection === "home" ? "active" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </a>
            <a 
              href="#services" 
              className={`nav-link ${activeSection === "services" ? "active" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </a>
            <a 
              href="#projects" 
              className={`nav-link ${activeSection === "projects" ? "active" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Projects
            </a>
            <a 
              href="#skills" 
              className={`nav-link ${activeSection === "skills" ? "active" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Tech Stack
            </a>
            <a 
              href="#about" 
              className={`nav-link ${activeSection === "about" ? "active" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </a>
            <a 
              href="#testimonials" 
              className={`nav-link ${activeSection === "testimonials" ? "active" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Reviews
            </a>
            <a 
              href="#contact" 
              className={`nav-link ${activeSection === "contact" ? "active" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </a>
            <a
              href="#contact"
              className="btn-secondary mobile-hire-btn"
              onClick={() => setIsMenuOpen(false)}
            >
              Hire Me
            </a>
          </nav>

          {/* Nav Right CTA & Burger */}
          <div className="nav-actions">
            <a href="#contact" className="btn-secondary nav-hire-btn">
              Hire Me
            </a>
            <button 
              className="menu-toggle"
              onClick={() => setIsMenuOpen(prev => !prev)}
              aria-label="Toggle Navigation Menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="hero-section section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-tagline">Welcome to my space</span>
            <h1 className="hero-title">
              Build Your<br />
              <span className="text-gradient">Digital Future</span>
            </h1>
            <p className="hero-desc">
              I am a Frontend Developer crafting <span className="typing-cursor text-gradient" style={{ fontWeight: 600 }}>{typedText}</span>. 
              I design and build premium, responsive, and high-performance user interfaces with clean architecture.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                View Projects <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn-secondary">
                Get Started
              </a>
            </div>
          </div>

          {/* Interactive CSS Mockup Graphic */}
          <div className="hero-visual">
            <div className="mockup-window">
              <div className="mockup-header">
                <div className="mockup-dots">
                  <div className="mockup-dot dot-red"></div>
                  <div className="mockup-dot dot-yellow"></div>
                  <div className="mockup-dot dot-green"></div>
                </div>
                <div className="mockup-tab">PortfolioDashboard.jsx</div>
                <div style={{ width: '30px' }}></div>
              </div>
              <div className="mockup-content">
                <div className="code-block" style={{ marginBottom: '1rem' }}>
                  <div className="code-line">
                    <span className="code-keyword">const</span> <span className="code-name">Developer</span> = &#123;
                  </div>
                  <div className="code-line" style={{ paddingLeft: '1rem' }}>
                    name: <span className="code-value">"David Anibe Daniel"</span>,
                  </div>
                  <div className="code-line" style={{ paddingLeft: '1rem' }}>
                    role: <span className="code-value">"Frontend Developer"</span>,
                  </div>
                  <div className="code-line" style={{ paddingLeft: '1rem' }}>
                    status: <span className="code-value">"Open to Opportunities"</span>
                  </div>
                  <div className="code-line">&#125;;</div>
                </div>

                {/* Dashboard graphic preview */}
                <div className="dashboard-preview">
                  <div className="preview-grid">
                    <div className="preview-chart-box">
                      <div className="chart-bar-container">
                        <div className="chart-bar" style={{ height: '40%' }}></div>
                        <div className="chart-bar" style={{ height: '75%' }}></div>
                        <div className="chart-bar" style={{ height: '55%' }}></div>
                        <div className="chart-bar" style={{ height: '90%' }}></div>
                        <div className="chart-bar" style={{ height: '65%' }}></div>
                        <div className="chart-bar" style={{ height: '80%' }}></div>
                      </div>
                    </div>
                    <div className="preview-circle-box">
                      <div className="circle-progress"></div>
                    </div>
                  </div>

                  <div className="preview-list-box">
                    <div className="list-item-skeleton"></div>
                    <div className="list-item-skeleton half"></div>
                    <div className="list-item-skeleton third"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="section section-band">
        <div className="container">
          <div className="section-title-wrapper">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              We provide comprehensive front-end engineering solutions to help your web assets thrive in the modern digital age.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map(service => {
              const IconComponent = service.icon;
              return (
                <div key={service.id} className="service-card glass-card">
                  <div className="service-icon-wrapper">
                    <IconComponent size={26} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="section">
        <div className="container">
          <div className="section-title-wrapper">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Flagship builds and deployed web applications crafted with clean frontend architecture and modern glass UI.
            </p>
          </div>

          {/* Priority Flagship Projects */}
          <div className="featured-projects-grid">
            {FEATURED_PROJECTS.map(project => {
              const IconComponent = project.icon;
              return (
                <article key={project.id} className="project-card project-featured glass-card">
                  <div className="project-preview project-preview-featured">
                    <div className="featured-pill">
                      <Star size={13} />
                      <span>{project.badge}</span>
                    </div>
                    <div className="project-mockup project-mockup-featured">
                      <div className="mockup-bar">
                        <div className="mockup-circle"></div>
                        <div className="mockup-circle"></div>
                        <div className="mockup-circle"></div>
                        <span className="mockup-url">{project.title.toLowerCase().replace(/\s+/g, "-")}.app</span>
                      </div>
                      <div className="mockup-inner featured-mockup-inner">
                        <div className="featured-icon-orb">
                          <IconComponent size={24} />
                        </div>
                        <span className="project-badge">{project.subtitle}</span>
                      </div>
                    </div>
                  </div>
                  <div className="project-info">
                    <div className="project-tags">
                      {project.tags.map((tag, idx) => (
                        <span key={idx} className="tag">{tag}</span>
                      ))}
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-actions">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        {project.linkLabel} <ExternalLink size={15} />
                      </a>
                      <a
                        href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Inquiry about ${project.title}`)}`}
                        className="project-link-secondary"
                      >
                        Request Demo <ArrowRight size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Additional Deployed Projects */}
          <div className="projects-subsection-label">
            <span>More Deployed Builds</span>
          </div>

          <div className="projects-grid">
            {INITIAL_PROJECTS.map(project => (
              <div key={project.id} className="project-card glass-card">
                <div className="project-preview">
                  <div className="project-mockup">
                    <div className="mockup-bar">
                      <div className="mockup-circle"></div>
                      <div className="mockup-circle"></div>
                      <div className="mockup-circle"></div>
                    </div>
                    <div className="mockup-inner">
                      <span className="project-badge">{project.type}</span>
                      <p className="project-tag">Live Deployment</p>
                    </div>
                  </div>
                </div>
                <div className="project-info">
                  <div className="project-tags">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="tag">{tag}</span>
                    ))}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-link"
                  >
                    Launch Live Site <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK SECTION */}
      <section id="skills" className="section section-band">
        <div className="container">
          <div className="section-title-wrapper">
            <h2 className="section-title">Developer Tech Stack</h2>
            <p className="section-subtitle">
              A breakdown of the programming environments, tools, and libraries utilized to build responsive layouts.
            </p>
          </div>

          <div className="skills-grid">
            {SKILLS.map((skill, idx) => {
              const IconComp = skill.icon;
              return (
                <div key={idx} className="skill-card">
                  <div className="skill-icon-box">
                    <IconComp size={24} />
                  </div>
                  <span className="skill-name">{skill.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <section id="about" className="section">
        <div className="container about-grid">
          <div className="about-visual">
            <div className="profile-frame">
              <img 
                src="/images/profile.jpg" 
                alt="David Anibe Daniel" 
                className="profile-image" 
                onError={(e) => {
                  if (!e.target.dataset.fallbackApplied) {
                    e.target.dataset.fallbackApplied = "true";
                    e.target.src = "/images/dave.jpg";
                  }
                }}
              />
            </div>
          </div>
          <div className="about-content glass-card">
            <div className="about-header-wrapper">
              <h2 className="about-title">David Anibe Daniel</h2>
              <span className="about-tag">Frontend Architect & UI Developer</span>
            </div>
            <div className="about-bio">
              <p>
                I am a passionate Frontend Developer dedicated to transforming creative design concepts into beautiful, fully responsive, and interactive digital experiences.
              </p>
              <p>
                With a strict eye for alignment and modern UI details, I build performant interfaces utilizing modern technologies like React, JavaScript, and semantic style structures.
              </p>
              <p>
                From fluid layout transitions to custom data-binding structures, my core objective is the delivery of memorable software that matches aesthetic standards with operational speed.
              </p>
            </div>
            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">Location</span>
                <span className="detail-value">Nigeria</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Focus Area</span>
                <span className="detail-value">React, Web Apps</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="section section-band">
        <div className="container">
          <div className="section-title-wrapper">
            <h2 className="section-title">Client Testimonials</h2>
            <p className="section-subtitle">
              Read honest reviews from project collaborators or write your own feedback dynamically below.
            </p>
          </div>

          <div className="testimonials-container">
            {/* Active testimonial display */}
            <div className="testimonials-slider-box glass-card">
              {activeTestimonial && (
                <div className="testimonial-card-active" key={activeTestimonial.id}>
                  <MessageSquare className="quote-icon" size={60} />
                  <p className="testimonial-text">
                    "{activeTestimonial.text}"
                  </p>
                  <div className="testimonial-author-wrapper">
                    <div className="testimonial-author-info">
                      <h4>{activeTestimonial.name}</h4>
                      <p>{activeTestimonial.role}</p>
                    </div>
                    <div className="slider-navigation">
                      <button 
                        className="slider-btn" 
                        onClick={handlePrevTestimonial}
                        aria-label="Previous Review"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button 
                        className="slider-btn" 
                        onClick={handleNextTestimonial}
                        aria-label="Next Review"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Testimonial Form Input */}
            <div className="testimonial-form-box glass-card">
              <h3>Post a Review</h3>
              <p>Your feedback helps build better products.</p>
              <form onSubmit={handleAddTestimonial}>
                <div className="form-group">
                  <label className="form-label" htmlFor="review-name">Name</label>
                  <input 
                    type="text" 
                    id="review-name"
                    className="form-input" 
                    placeholder="E.g. Samuel Lawal"
                    value={newTestimonialName}
                    onChange={(e) => setNewTestimonialName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="review-role">Role/Company</label>
                  <input 
                    type="text" 
                    id="review-role"
                    className="form-input" 
                    placeholder="E.g. Tech Lead"
                    value={newTestimonialRole}
                    onChange={(e) => setNewTestimonialRole(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="review-msg">Review Content</label>
                  <textarea 
                    id="review-msg"
                    className="form-input form-textarea" 
                    placeholder="Share your experience working together..."
                    value={newTestimonialText}
                    onChange={(e) => setNewTestimonialText(e.target.value)}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Post Review
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT ME SECTION */}
      <section id="contact" className="section">
        <div className="container contact-grid">
          <div className="contact-info-column">
            <div className="contact-intro">
              <h3>Start Your Journey</h3>
              <p>
                Have a project idea, a position to fill, or simply wish to say hello? Leave a note and let's construct solutions together.
              </p>
            </div>

            <div className="contact-methods">
              <div className="contact-item contact-item-email">
                <a href={`mailto:${CONTACT_EMAIL}`} className="contact-item-link">
                  <div className="contact-icon">
                    <Mail size={20} />
                  </div>
                  <div className="contact-item-text">
                    <h4>Email Address</h4>
                    <p>{CONTACT_EMAIL}</p>
                  </div>
                </a>
                <button
                  type="button"
                  className="copy-email-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                >
                  <Copy size={15} />
                  <span>Copy</span>
                </button>
              </div>

              <div className="contact-item contact-item-phones">
                <div className="contact-icon">
                  <PhoneIcon size={20} />
                </div>
                <div className="contact-item-text">
                  <h4>Phone Numbers</h4>
                  <div className="phone-links-group">
                    <a href="tel:+2348155180000" className="phone-link-pill">
                      +234 815 518 0000
                    </a>
                    <a href="tel:+2348100900094" className="phone-link-pill">
                      +234 810 090 0094
                    </a>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/2348155180000"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-icon contact-icon-whatsapp">
                  <WhatsappIcon size={20} />
                </div>
                <div className="contact-item-text">
                  <h4>WhatsApp Direct Chat</h4>
                  <p>+234 815 518 0000</p>
                </div>
              </a>
            </div>

            <div className="social-links">
              <a 
                href={`mailto:${CONTACT_EMAIL}`}
                className="social-btn email"
              >
                <Mail size={16} />
                Email
              </a>
              <a 
                href="https://wa.me/2348155180000" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-btn whatsapp"
              >
                <WhatsappIcon size={16} />
                WhatsApp
              </a>
              <a 
                href="https://www.linkedin.com/in/david-daniel-a82366335" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-btn linkedin"
              >
                <LinkedinIcon size={16} />
                LinkedIn
              </a>
              <a 
                href="https://www.instagram.com/danieldavidanibe?cnvx=MWtreDl3ZTJkdmdiNQ==" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-btn instagram"
              >
                <InstagramIcon size={16} />
                Instagram
              </a>
              <a 
                href="https://github.com/Anibe007" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-btn github"
              >
                <GithubIcon size={16} />
                GitHub
              </a>
            </div>
          </div>

          {/* Messaging Form */}
          <div className="contact-form-box glass-card">
            <h3>Send Message</h3>
            <form onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">Full Name</label>
                <input 
                  type="text" 
                  id="contact-name"
                  className="form-input" 
                  placeholder="Your Name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">Email Address</label>
                <input 
                  type="email" 
                  id="contact-email"
                  className="form-input" 
                  placeholder="name@example.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-msg">Message Content</label>
                <textarea 
                  id="contact-msg"
                  className="form-input form-textarea" 
                  placeholder="Explain your project goals or inquiries here..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  rows="4"
                ></textarea>
              </div>
              <button type="submit" className="btn-primary submit-btn">
                Send Message <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-logo">
            © 2026 David Daniel
          </div>
          <div>
            Built with React.js & Vite | Designed for Visual Excellence
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a 
        href="https://wa.me/2348155180000" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="whatsapp-float"
        aria-label="Contact via WhatsApp"
      >
        <Send size={24} style={{ transform: "rotate(45deg)", marginLeft: "-2px" }} />
      </a>

      {/* Dynamic Success Toast */}
      {showToast && (
        <div className={`toast-notification ${toastType}`}>
          <div className="toast-icon">
            <Check size={20} style={{ strokeWidth: 3 }} />
          </div>
          <div className="toast-text">
            <h4>Notification</h4>
            <p>{toastMessage}</p>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
