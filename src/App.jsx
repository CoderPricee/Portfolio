import React from 'react';
import { Home, Folder, Briefcase, Wrench, PenTool, Globe, MessageSquare, Monitor, PlayCircle, ArrowUpRight, Code, Layers, Layout, Copy, Paintbrush } from 'lucide-react';
import './index.css';

const App = () => {
  return (
    <div style={{ paddingBottom: '50px' }}>
      
      {/* Navbar - Premium floating pill */}
      <nav className="nav-container">
        <div className="nav-bar">
          <a href="#home"><Home size={20} /></a>
          <a href="#projects"><Folder size={20} /></a>
          <a href="#experience"><Briefcase size={20} /></a>
          <a href="#tools"><Wrench size={20} /></a>
          <a href="#contact"><PenTool size={20} /></a>
        </div>
      </nav>

      {/* Main Layout */}
      <main className="main-wrapper">
        
        {/* LEFT COLUMN - Premium Profile Sidebar */}
        <aside className="profile-card">
          <div className="profile-img-container"></div>
          
          <h2 className="profile-name">John Doe</h2>
          
          <p className="profile-desc">
            Senior Software Engineer crafting exceptional digital experiences and scalable applications for the web.
          </p>
          
          <div className="social-links">
            <a href="#"><Globe size={20} /></a>
            <a href="#"><MessageSquare size={20} /></a>
            <a href="#"><Monitor size={20} /></a>
            <a href="#"><PlayCircle size={20} /></a>
          </div>
        </aside>

        {/* RIGHT COLUMN - Main Content */}
        <div className="content-area">
          
          {/* Elegant Hero Title */}
          <div id="home" className="hero-title-container">
            <span className="hero-title-top">Fullstack Web</span>
            <span className="hero-title-top" style={{ color: 'var(--text-secondary)' }}>Developer</span>
          </div>
          
          <p className="hero-text">
            I specialize in transforming complex problems into beautifully crafted, highly performant web applications using the latest ecosystem of React and Node.js.
          </p>
          
          {/* Gradient Stats Row */}
          <div className="stats-row">
            <div className="stat-item">
              <span className="stat-num">3.5<span style={{ fontSize: '2rem' }}>+</span></span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">46</span>
              <span className="stat-label">Successful Projects</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">20<span style={{ fontSize: '2rem' }}>+</span></span>
              <span className="stat-label">Happy Clients</span>
            </div>
          </div>
          
          {/* Glassmorphic Feature Cards */}
          <div className="colorful-cards">
            <div className="glass-card">
              <div className="card-icon"><Layout size={32} /></div>
              <h3>Scalable<br/>Frontend<br/>Architecture</h3>
            </div>
            <div className="glass-card">
              <div className="card-icon"><Code size={32} /></div>
              <h3>Performant<br/>Backend<br/>Microservices</h3>
            </div>
          </div>
          
          {/* Section: Projects */}
          <div id="projects">
            <h3 className="section-heading">Featured Work</h3>
            
            <div className="project-list">
              <div className="project-item">
                <div className="project-img" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80)' }}></div>
                <div className="project-info">
                  <h4>NajmAI <span className="badge">SaaS</span></h4>
                  <p>A full-stack artificial intelligence dashboard built with Next.js, integrating OpenAI's API to generate contextual marketing content.</p>
                </div>
                <ArrowUpRight size={24} style={{ color: 'var(--text-secondary)' }} />
              </div>

              <div className="project-item">
                <div className="project-img" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80)' }}></div>
                <div className="project-info">
                  <h4>Damas <span className="badge">E-Commerce</span></h4>
                  <p>A fast, headless Shopify storefront featuring complex state management and seamless cart animations utilizing Framer Motion.</p>
                </div>
                <ArrowUpRight size={24} style={{ color: 'var(--text-secondary)' }} />
              </div>
            </div>
          </div>

          {/* Section: Experience */}
          <div id="experience" style={{ marginTop: '2rem' }}>
            <h3 className="section-heading">Career</h3>
            
            <div className="project-list">
              <div className="project-item" style={{ alignItems: 'flex-start', padding: '2rem' }}>
                <div className="project-info">
                  <h4 style={{ marginBottom: '1rem' }}>
                    <span>Senior Software Engineer</span>
                    <span className="badge">2021 — Present</span>
                  </h4>
                  <p style={{ color: 'white', fontWeight: 500, marginBottom: '0.8rem' }}>Tech Innovators Inc.</p>
                  <p>Led the frontend architecture migration from legacy single-page apps to server-side rendered performant Next.js applications, dramatically increasing SEO rankings and decreasing load times.</p>
                </div>
              </div>
              
              <div className="project-item" style={{ alignItems: 'flex-start', padding: '2rem' }}>
                <div className="project-info">
                  <h4 style={{ marginBottom: '1rem' }}>
                    <span>Frontend Developer</span>
                    <span className="badge">2019 — 2021</span>
                  </h4>
                  <p style={{ color: 'white', fontWeight: 500, marginBottom: '0.8rem' }}>Creative Solutions</p>
                  <p>Developed core UI component libraries, mentored junior developers, and collaborated deeply with design teams to bring complex Figma mocks to pixel-perfect reality.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Tools */}
          <div id="tools" style={{ marginTop: '2rem' }}>
            <h3 className="section-heading">Tech Stack</h3>
            
            <div className="tools-grid">
              <div className="tool-badge">
                <Code size={24} color="var(--accent-orange)" />
                <div>
                  <h4 style={{ fontSize: '1.05rem', color: 'white' }}>React</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Next.js • Vite</span>
                </div>
              </div>
              <div className="tool-badge">
                <Layers size={24} color="var(--accent-orange)" />
                <div>
                  <h4 style={{ fontSize: '1.05rem', color: 'white' }}>Backend</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Node • Express</span>
                </div>
              </div>
              <div className="tool-badge">
                <Paintbrush size={24} color="var(--accent-orange)" />
                <div>
                  <h4 style={{ fontSize: '1.05rem', color: 'white' }}>Styling</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Tailwind • CSS Mods</span>
                </div>
              </div>
              <div className="tool-badge">
                <Copy size={24} color="var(--accent-orange)" />
                <div>
                  <h4 style={{ fontSize: '1.05rem', color: 'white' }}>Database</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Postgres • MongoDB</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Contact */}
          <div id="contact" style={{ marginTop: '2rem' }}>
            <h3 className="section-heading">Let's Connect</h3>
            
            <div className="contact-container">
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="form-grid">
                  <div>
                    <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 500 }}>Name</label>
                    <input type="text" className="input-field" placeholder="John Doe" />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 500 }}>Email Address</label>
                    <input type="email" className="input-field" placeholder="john@example.com" />
                  </div>
                </div>
                
                <div>
                  <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 500 }}>Message</label>
                  <textarea className="input-field" rows="4" placeholder="How can I help you?"></textarea>
                </div>
                
                <button type="button" className="submit-btn" style={{ marginTop: '1rem' }}>
                  Send Message
                </button>
              </form>
            </div>
          </div>

        </div>
      </main>

    </div>
  );
};

export default App;
