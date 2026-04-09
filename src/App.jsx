import React, { useState } from 'react';
import { Home, Folder, Briefcase, Wrench, PenTool, Globe, MessageSquare, Monitor, PlayCircle, ArrowUpRight, Code, Layers, Layout, Copy, Paintbrush, ArrowLeft, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './index.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const App = () => {
  const [activePage, setActivePage] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);

    if (Object.keys(tempErrors).length === 0) {
      const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
      const body = encodeURIComponent(`${formData.message}\n\nSender: ${formData.email}`);
      window.location.href = `mailto:prabhavgoel.351@gmail.com?subject=${subject}&body=${body}`;
    }
  };

  const handleNavClick = (e, page, targetHash) => {
    e.preventDefault();
    setActivePage(page);
    setTimeout(() => {
      if (targetHash) {
        document.getElementById(targetHash)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  };

  const ContactSection = () => (
    <motion.div 
      id="contact" 
      style={{ marginTop: '2rem' }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={staggerContainer}
    >
      <motion.h3 className="section-heading" variants={fadeUp}>Let's Connect</motion.h3>
      
      <motion.div className="contact-container" variants={fadeUp}>
        <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="form-grid">
            <div>
              <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 500 }}>Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="input-field" placeholder="Your Name" />
              {errors.name && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.3rem', display: 'block' }}>{errors.name}</span>}
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 500 }}>Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="input-field" placeholder="your@email.com" />
              {errors.email && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.3rem', display: 'block' }}>{errors.email}</span>}
            </div>
          </div>
          
          <div>
            <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 500 }}>Message</label>
            <textarea name="message" value={formData.message} onChange={handleInputChange} className="input-field" rows="4" placeholder="How can I help you?"></textarea>
            {errors.message && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.3rem', display: 'block' }}>{errors.message}</span>}
          </div>
          
          <button type="submit" className="submit-btn" style={{ marginTop: '1rem' }}>
            Send Message
          </button>
        </form>
      </motion.div>
    </motion.div>
  );

  const ProjectsSection = () => (
    <motion.div 
      id="projects"
      style={{ marginTop: activePage === 'home' ? '0' : '2rem' }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={staggerContainer}
    >
      <motion.h3 className="section-heading" variants={fadeUp}>Featured Projects</motion.h3>
      
      <div className="project-list">
        <motion.a 
          href="https://autonauts.cars24.com/blog/bharat-rto-the-future-of-convenience" 
          target="_blank" 
          rel="noreferrer" 
          className="project-item" 
          style={{ textDecoration: 'none' }}
          variants={fadeUp}
        >
          <div className="project-img" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80)' }}></div>
          <div className="project-info">
            <h4>BharatRTO <span className="badge">Platform</span></h4>
            <p>Built a fault-tolerant, scalable system for car-related services including ownership transfer, duplicate RC issuance, and more. Led backend development end-to-end from requirements to production.</p>
          </div>
          <ArrowUpRight size={24} style={{ color: 'var(--text-secondary)' }} />
        </motion.a>

        <motion.div className="project-item" variants={fadeUp}>
          <div className="project-img" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80)' }}></div>
          <div className="project-info">
            <h4>Collection Platform for NBFC <span className="badge">FinTech</span></h4>
            <p>Developed a robust EMI collection platform for Airtel NBFC. Engineered complex integrations combining telecommunication systems and a dynamic rule engine to automate and optimize the collections workflow.</p>
          </div>
          <ArrowUpRight size={24} style={{ color: 'var(--text-secondary)' }} />
        </motion.div>

        <motion.div className="project-item" variants={fadeUp}>
          <div className="project-img" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=80)' }}></div>
          <div className="project-info">
            <h4>Insight360 <span className="badge">Feedback Service</span></h4>
            <p>Owned and scaled a multi-tenant internal feedback platform adopted by 5+ business units, maintaining 99.9% uptime with optimized query performance using Redis.</p>
          </div>
          <ArrowUpRight size={24} style={{ color: 'var(--text-secondary)' }} />
        </motion.div>

        <motion.div className="project-item" variants={fadeUp}>
          <div className="project-img" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=400&q=80)' }}></div>
          <div className="project-info">
            <h4>AstroRewards <span className="badge">Coupon Service</span></h4>
            <p>Designed and built a centralized coupon management microservice enabling targeted reward campaigns across multiple product lines at CARS24.</p>
          </div>
          <ArrowUpRight size={24} style={{ color: 'var(--text-secondary)' }} />
        </motion.div>
      </div>
    </motion.div>
  );

  const ExperienceSection = () => (
    <motion.div 
      id="experience" 
      style={{ marginTop: '2rem' }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={staggerContainer}
    >
      <motion.h3 className="section-heading" variants={fadeUp}>Experience</motion.h3>
      
      <div className="project-list">
        <motion.div className="project-item" style={{ alignItems: 'flex-start', padding: '2rem' }} variants={fadeUp}>
          <div className="project-info">
            <h4 style={{ marginBottom: '1rem' }}>
              <span>Senior Software Engineer</span>
              <span className="badge">Sep '25 — Present</span>
            </h4>
            <p style={{ color: 'white', fontWeight: 500, marginBottom: '0.8rem' }}>Airtel Digital</p>
            <p>Building highly scalable backend systems and integrating AI-driven insights for robust digital telecommunication platforms, focusing on heavy throughput and automated pipelines.</p>
          </div>
        </motion.div>

        <motion.div className="project-item" style={{ alignItems: 'flex-start', padding: '2rem' }} variants={fadeUp}>
          <div className="project-info">
            <h4 style={{ marginBottom: '1rem' }}>
              <span>Software Engineer</span>
              <span className="badge">Jul '24 — Sep '25</span>
            </h4>
            <p style={{ color: 'white', fontWeight: 500, marginBottom: '0.8rem' }}>CARS24</p>
            <p>Led backend development for major platforms including BharatRTO, Insight360, and AstroRewards. Collaborated cross-functionally with product, QA, and frontend teams, resulting in a 20% acceleration in feature rollout cycles.</p>
          </div>
        </motion.div>
        
        <motion.div className="project-item" style={{ alignItems: 'flex-start', padding: '2rem' }} variants={fadeUp}>
          <div className="project-info">
            <h4 style={{ marginBottom: '1rem' }}>
              <span>Associate Software Engineer</span>
              <span className="badge">Mar '23 — Jun '24</span>
            </h4>
            <p style={{ color: 'white', fontWeight: 500, marginBottom: '0.8rem' }}>Nagarro</p>
            <p>Contributed to the development of a Payment Gateway integrating third-party providers. Got intensively trained on Core Java and its frameworks. Worked on multiple Low-Level Design projects.</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );

  const ToolsSection = () => (
    <motion.div 
      id="tools" 
      style={{ marginTop: '2rem' }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={staggerContainer}
    >
      <motion.h3 className="section-heading" variants={fadeUp}>Tech Stack</motion.h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        
        <motion.div variants={fadeUp}>
          <h4 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Monitor size={22} color="var(--accent-orange)" /> AI & Emerging Tech
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
            <span className="skill-pill">Prompt Engineering</span>
            <span className="skill-pill">Agentic AI Development</span>
            <span className="skill-pill">OpenAI API</span>
            <span className="skill-pill">ChatGPT</span>
          </div>
        </motion.div>

        <motion.div variants={fadeUp}>
          <h4 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Code size={22} color="var(--accent-orange)" /> Languages
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
            <span className="skill-pill">Java</span>
            <span className="skill-pill">SQL</span>
            <span className="skill-pill">Object-Oriented Design</span>
          </div>
        </motion.div>

        <motion.div variants={fadeUp}>
          <h4 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Layers size={22} color="var(--accent-orange)" /> Frameworks & Libraries
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
            <span className="skill-pill">Spring Boot</span>
            <span className="skill-pill">Hibernate</span>
            <span className="skill-pill">Temporal</span>
            <span className="skill-pill">Spring StateMachine</span>
            <span className="skill-pill">Kafka</span>
            <span className="skill-pill">Solace</span>
            <span className="skill-pill">CleverTap</span>
          </div>
        </motion.div>

        <motion.div variants={fadeUp}>
          <h4 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Copy size={22} color="var(--accent-orange)" /> Databases
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
            <span className="skill-pill">PostgreSQL</span>
            <span className="skill-pill">MongoDB</span>
            <span className="skill-pill">Google Cloud Spanner</span>
            <span className="skill-pill">Redis</span>
            <span className="skill-pill">MySQL</span>
          </div>
        </motion.div>

        <motion.div variants={fadeUp}>
          <h4 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Wrench size={22} color="var(--accent-orange)" /> Tools & Cloud Environments
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
            <span className="skill-pill">AWS</span>
            <span className="skill-pill">GCP</span>
            <span className="skill-pill">Git</span>
            <span className="skill-pill">Maven</span>
            <span className="skill-pill">Docker</span>
            <span className="skill-pill">Postman</span>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );

  return (
    <div style={{ paddingBottom: '50px' }}>
      
      {/* Navbar - Premium floating pill */}
      <motion.nav 
        className="nav-container"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="nav-bar">
          <a href="#home" onClick={(e) => handleNavClick(e, 'home', 'home')}><Home size={20} /></a>
          <a href="#projects" onClick={(e) => handleNavClick(e, 'home', 'projects')}><Folder size={20} /></a>
          <a href="#experience" onClick={(e) => handleNavClick(e, 'home', 'experience')}><Briefcase size={20} /></a>
          <a href="#tools" onClick={(e) => handleNavClick(e, 'home', 'tools')}><Wrench size={20} /></a>
          <a href="#contact" onClick={(e) => handleNavClick(e, activePage, 'contact')}><PenTool size={20} /></a>
        </div>
      </motion.nav>

      {/* Main Layout */}
      <main className="main-wrapper">
        
        {/* LEFT COLUMN - Premium Profile Sidebar */}
        <motion.aside 
          className="profile-card"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="profile-img-container"></div>
          
          <h2 className="profile-name">Prabhav Goel</h2>
          
          <p className="profile-desc">
            I architect resilient backends that quietly handle millions — so the user never notices a thing.
          </p>
          
          <div className="social-links">
            <a href="https://linkedin.com/in/prabhavgoel" target="_blank" rel="noreferrer"><Globe size={20} /></a>
            <a href="mailto:prabhavgoel.351@gmail.com"><MessageSquare size={20} /></a>
            <a href="https://github.com/prabhavgoel" target="_blank" rel="noreferrer"><Code size={20} /></a>
          </div>
        </motion.aside>

        {/* RIGHT COLUMN - Main Content */}
        <div className="content-area">
          <AnimatePresence mode="wait">
            {activePage === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={staggerContainer}
                >
                  {/* Elegant Hero Title */}
                  <motion.div id="home" className="hero-title-container" variants={fadeUp}>
                    <span className="hero-title-top">AI & Backend</span>
                    <span className="hero-title-top" style={{ color: 'var(--text-secondary)' }}>Engineer</span>
                  </motion.div>
                  
                  <motion.p className="hero-text" variants={fadeUp}>
                    Good software is predictable. Intelligent software isn't. I work on bringing the two together—building reliable backend systems and integrating AI in ways that are useful, not just impressive.
                  </motion.p>
                  
                  {/* Gradient Stats Row */}
                  <motion.div className="stats-row" variants={fadeUp}>
                    <div className="stat-item">
                      <span className="stat-num">3<span style={{ fontSize: '2rem' }}>+</span></span>
                      <span className="stat-label">Years Experience</span>
                    </div>
                    <a 
                      href="https://leetcode.com/prabhavgoel" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="stat-item" 
                      style={{ textDecoration: 'none', cursor: 'pointer' }}
                    >
                      <span className="stat-num">500<span style={{ fontSize: '2rem' }}>+</span></span>
                      <span className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>DSA Solved <ArrowUpRight size={14} /></span>
                    </a>
                    <div className="stat-item">
                      <span className="stat-num">10<span style={{ fontSize: '2rem' }}>+</span></span>
                      <span className="stat-label">Projects Built</span>
                    </div>
                  </motion.div>
                  
                  {/* Glassmorphic Feature Cards */}
                  <motion.div className="colorful-cards" variants={fadeUp}>
                    <div 
                      className="glass-card" 
                      onClick={(e) => handleNavClick(e, 'projects')}
                      style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                      <div className="card-icon"><Layers size={32} /></div>
                      <h3>View Deployed<br/>Architectural<br/>Solutions</h3>
                    </div>
                    <div 
                      className="glass-card" 
                      onClick={(e) => handleNavClick(e, 'experience')}
                      style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                      <div className="card-icon"><Briefcase size={32} /></div>
                      <h3>Explore My<br/>Professional<br/>Trajectory</h3>
                    </div>
                  </motion.div>
                </motion.div>

                <ProjectsSection />
                <ExperienceSection />
                <ToolsSection />
                <ContactSection />
              </motion.div>
            )}

            {activePage === 'projects' && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <div style={{ marginBottom: '2rem' }}>
                  <button 
                    onClick={(e) => handleNavClick(e, 'home')} 
                    style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-secondary)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'inherit' }}
                    onMouseOver={(e) => { e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = 'var(--text-primary)' }}
                    onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'var(--border)' }}
                  >
                    <ArrowLeft size={16} /> Back to Home
                  </button>
                </div>
                <ProjectsSection />
                <ContactSection />
              </motion.div>
            )}

            {activePage === 'experience' && (
              <motion.div
                key="experience"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <div style={{ marginBottom: '2rem' }}>
                  <button 
                    onClick={(e) => handleNavClick(e, 'home')} 
                    style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-secondary)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'inherit' }}
                    onMouseOver={(e) => { e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = 'var(--text-primary)' }}
                    onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'var(--border)' }}
                  >
                    <ArrowLeft size={16} /> Back to Home
                  </button>
                </div>
                <ExperienceSection />
                <ContactSection />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

    </div>
  );
};

export default App;
