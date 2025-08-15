import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt, FaJava, FaDatabase, FaPaintBrush, FaBrain, FaExternalLinkAlt } from 'react-icons/fa';
import { SiDotnet, SiMicrosoftsqlserver, SiTensorflow, SiPython, SiFigma } from 'react-icons/si';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [formStatus, setFormStatus] = useState('');

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Professional color scheme
  const theme = {
    bg: isDarkMode ? '#0d1117' : '#ffffff',
    bgSecondary: isDarkMode ? '#161b22' : '#f6f8fa',
    text: isDarkMode ? '#f0f6fc' : '#24292f',
    textSecondary: isDarkMode ? '#8b949e' : '#656d76',
    primary: '#0969da',
    secondary: '#1f2328',
    accent: '#0969da',
    border: isDarkMode ? '#30363d' : '#d1d9e0',
    success: '#1a7f37',
    warning: '#bf8700',
    error: '#cf222e',
    shadow: isDarkMode ? '0 4px 12px rgba(0, 0, 0, 0.4)' : '0 4px 12px rgba(0, 0, 0, 0.1)',
    shadowHover: isDarkMode ? '0 8px 25px rgba(0, 0, 0, 0.5)' : '0 8px 25px rgba(0, 0, 0, 0.15)',
    gradient: 'linear-gradient(135deg, #0969da 0%, #1f2328 100%)',
    gradientHover: 'linear-gradient(135deg, #0860ca 0%, #1c2025 100%)'
  };

  // Professional skills data
  const skills = [
    { name: 'UI/UX Design', icon: FaPaintBrush, level: 90, category: 'Design', color: '#e74c3c' },
    { name: 'Java', icon: FaJava, level: 88, category: 'Backend', color: '#f39c12' },
    { name: '.NET Framework', icon: SiDotnet, level: 85, category: 'Backend', color: '#512bd4' },
    { name: 'SQL Database', icon: FaDatabase, level: 90, category: 'Database', color: '#2980b9' },
    { name: 'Machine Learning', icon: FaBrain, level: 85, category: 'AI/ML', color: '#8e44ad' },
    { name: 'Python', icon: SiPython, level: 82, category: 'AI/ML', color: '#3776ab' },
    { name: 'Figma Design', icon: SiFigma, level: 85, category: 'Design', color: '#f24e1e' },
    { name: 'SQL Server', icon: SiMicrosoftsqlserver, level: 85, category: 'Database', color: '#cc2927' }
  ];

  // Professional projects data
  const projects = [
    {
      title: 'AI-Powered Resume Builder',
      description: 'Intelligent resume builder using ML to optimize content and format for better job matching and ATS compatibility.',
      longDescription: 'Built an advanced resume builder application that leverages AI and ML algorithms to analyze job descriptions, suggest relevant skills, and automatically format resumes for optimal ATS compatibility. Features intelligent content recommendations and real-time optimization scoring.',
      technologies: ['AI/ML', 'Python', 'NLP', 'UI/UX Design', 'SQL'],
      featured: true,
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Music Player Application',
      description: 'Modern music player with intuitive UI/UX design, playlist management, and audio visualization features.',
      longDescription: 'Designed and developed a comprehensive music player application focused on exceptional user experience. Features custom audio controls, dynamic playlists, music visualization, search functionality, and responsive design using modern UI/UX principles.',
      technologies: ['UI/UX Design', 'Java', 'SQL Database', 'Audio Processing'],
      featured: true,
      liveUrl: '#',
      githubUrl: '#'
    }
  ];

  return (
    <div style={{ 
      backgroundColor: theme.bg,
      color: theme.text,
      minHeight: '100vh',
      fontFamily: "'Inter', sans-serif",
      transition: 'all 0.3s ease'
    }}>
      
      {/* Professional Navigation */}
      <nav style={{
        padding: '1rem 2rem',
        background: isDarkMode ? 'rgba(13, 17, 23, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: `1px solid ${theme.border}`,
        boxShadow: theme.shadow
      }}>
        <h3 style={{ 
          color: theme.primary, 
          margin: 0, 
          fontSize: '1.5rem',
          fontWeight: '600'
        }}>
          Pramod's Portfolio
        </h3>
        <button 
          onClick={toggleTheme}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: theme.bgSecondary,
            color: theme.text,
            border: `2px solid ${theme.border}`,
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '500',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = theme.primary;
            e.target.style.color = theme.primary;
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = theme.border;
            e.target.style.color = theme.text;
          }}
        >
          {isDarkMode ? '☀️' : '🌙'} {isDarkMode ? 'Light' : 'Dark'}
        </button>
      </nav>

      {/* Professional Hero Section */}
      <section style={{
        padding: '8rem 2rem',
        textAlign: 'center',
        background: theme.gradient,
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle pattern overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="1"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.5
        }} />
        
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '800px', margin: '0 auto' }}>
          {/* Professional Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            style={{
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              margin: '0 auto 3rem',
              overflow: 'hidden',
              border: '6px solid rgba(255,255,255,0.3)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
            }}
          >
            <img 
              src="/assets/profile.jpg" 
              alt="Professional Profile" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: rgba(255,255,255,0.2); font-size: 4rem; color: white;">👨‍💻</div>';
              }}
            />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ 
              fontSize: '4rem', 
              marginBottom: '1rem', 
              fontWeight: '700',
              letterSpacing: '-0.02em'
            }}
          >
            Malipatel Pramod {/* 🔄 Replace with your actual name */}
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ 
              fontSize: '1.8rem', 
              marginBottom: '1rem', 
              opacity: 0.9,
              fontWeight: '500'
            }}
          >
            Full Stack Developer & AI Engineer
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{ 
              fontSize: '1.3rem', 
              marginBottom: '3rem',
              opacity: 0.8,
              lineHeight: '1.6',
              maxWidth: '600px',
              margin: '0 auto 3rem'
            }}
          >
            Crafting intelligent user experiences through innovative design and cutting-edge AI technology
          </motion.p>
          
          {/* Professional CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <a 
              href="#projects"
              style={{
                padding: '1rem 2.5rem',
                backgroundColor: 'white',
                color: theme.primary,
                textDecoration: 'none',
                borderRadius: '8px',
                fontSize: '1.1rem',
                fontWeight: '600',
                display: 'inline-block',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                transition: 'all 0.3s ease',
                border: 'none'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0px)';
                e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
              }}
            >
              My Projects
            </a>
            <a 
              href="#contact"
              style={{
                padding: '1rem 2.5rem',
                backgroundColor: 'transparent',
                color: 'white',
                border: '2px solid rgba(255,255,255,0.8)',
                textDecoration: 'none',
                borderRadius: '8px',
                fontSize: '1.1rem',
                fontWeight: '600',
                display: 'inline-block',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(255,255,255,0.1)';
                e.target.style.borderColor = 'white';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.borderColor = 'rgba(255,255,255,0.8)';
                e.target.style.transform = 'translateY(0px)';
              }}
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </section>

      {/* Professional About Section */}
      <section style={{
        padding: '8rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h2 style={{ 
          fontSize: '2.5rem', 
          marginBottom: '3rem', 
          textAlign: 'center', 
          color: theme.primary,
          fontWeight: '600'
        }}>
          About Me
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '4rem',
          alignItems: 'center'
        }}>
          <div>
            <p style={{ 
              fontSize: '1.2rem', 
              lineHeight: '1.8', 
              marginBottom: '1.5rem', 
              color: theme.textSecondary 
            }}>
              I'm a versatile <strong style={{color: theme.primary}}>full-stack developer and AI engineer</strong> with 
              a passion for creating intelligent, user-centric applications. My expertise spans across modern backend 
              technologies like <strong style={{color: theme.primary}}>Java and .NET</strong>, complemented by strong 
              database management skills with SQL, and enhanced by my proficiency in UI/UX design principles.
            </p>
            <p style={{ 
              fontSize: '1.2rem', 
              lineHeight: '1.8', 
              marginBottom: '1.5rem', 
              color: theme.textSecondary 
            }}>
              What sets me apart is my ability to bridge the gap between technical functionality and exceptional 
              user experience. I specialize in integrating <strong style={{color: theme.primary}}>AI and machine 
              learning capabilities</strong> into practical applications, transforming complex algorithms into 
              intuitive, user-friendly solutions that solve real-world problems.
            </p>
            <p style={{ 
              fontSize: '1.1rem', 
              color: theme.primary,
              fontWeight: '600'
            }}>
              <strong>Currently focused on:</strong> Advanced machine learning implementations, modern UI/UX patterns, 
              and building AI-powered applications that enhance productivity and user engagement.
            </p>
          </div>
          
          <div style={{
            background: `linear-gradient(135deg, ${theme.primary}08, ${theme.accent}08)`,
            padding: '2.5rem',
            borderRadius: '16px',
            border: `1px solid ${theme.border}`,
            boxShadow: theme.shadow
          }}>
            <h3 style={{ 
              color: theme.primary, 
              marginBottom: '2rem',
              fontSize: '1.4rem',
              fontWeight: '600'
            }}>
              Quick Stats
            </h3>
            {[
              { label: 'Years of Experience', value: '3+' },
              { label: 'AI/ML Projects', value: '5+' },
              { label: 'UI/UX Designs', value: '10+' },
              { label: 'Full-Stack Apps', value: '8+' },
              { label: 'Technologies Mastered', value: '10+' }
            ].map((stat, index) => (
              <div key={stat.label} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem 0',
                borderBottom: index === 4 ? 'none' : `1px solid ${theme.border}`,
                marginBottom: index === 4 ? '0' : '0.5rem'
              }}>
                <span style={{ 
                  color: theme.textSecondary,
                  fontSize: '1rem'
                }}>
                  {stat.label}
                </span>
                <span style={{ 
                  color: theme.primary, 
                  fontWeight: '700',
                  fontSize: '1.2rem'
                }}>
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Skills Section */}
      <section style={{
        padding: '8rem 2rem',
        backgroundColor: theme.bgSecondary
      }}>
        <h2 style={{ 
          fontSize: '2.5rem', 
          marginBottom: '2rem', 
          textAlign: 'center', 
          color: theme.primary,
          fontWeight: '600'
        }}>
          Skills & Technologies
        </h2>
        
        <p style={{
          textAlign: 'center',
          fontSize: '1.2rem',
          color: theme.textSecondary,
          marginBottom: '4rem',
          maxWidth: '600px',
          margin: '0 auto 4rem'
        }}>
          Technologies I use to bring ideas to life and create exceptional user experiences
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.name} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              style={{
                padding: '2.5rem 2rem',
                backgroundColor: theme.bg,
                borderRadius: '12px',
                textAlign: 'center',
                border: `1px solid ${theme.border}`,
                boxShadow: theme.shadow,
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = theme.shadowHover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
                e.currentTarget.style.boxShadow = theme.shadow;
              }}
            >
              <div style={{
                width: '70px',
                height: '70px',
                borderRadius: '12px',
                backgroundColor: `${skill.color}15`,
                margin: '0 auto 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.8rem',
                color: skill.color,
                border: `2px solid ${skill.color}30`
              }}>
                <skill.icon />
              </div>
              
              <h3 style={{ 
                color: theme.text,
                marginBottom: '1rem',
                fontSize: '1.2rem',
                fontWeight: '600'
              }}>
                {skill.name}
              </h3>
              
              <div style={{
                width: '100%',
                height: '8px',
                backgroundColor: theme.border,
                borderRadius: '4px',
                overflow: 'hidden',
                marginBottom: '1rem'
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  style={{
                    height: '100%',
                    background: `linear-gradient(135deg, ${skill.color}, ${skill.color}cc)`,
                    borderRadius: '4px'
                  }}
                />
              </div>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ 
                  color: theme.textSecondary,
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}>
                  {skill.category}
                </span>
                <span style={{ 
                  color: theme.primary,
                  fontWeight: '700',
                  fontSize: '1rem'
                }}>
                  {skill.level}%
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Professional Projects Section */}
      <section 
        id="projects"
        style={{
          padding: '8rem 2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}
      >
        <h2 style={{ 
          fontSize: '2.5rem', 
          marginBottom: '2rem', 
          textAlign: 'center', 
          color: theme.primary,
          fontWeight: '600'
        }}>
          Featured Projects
        </h2>
        
        <p style={{
          textAlign: 'center',
          fontSize: '1.2rem',
          color: theme.textSecondary,
          marginBottom: '4rem',
          maxWidth: '600px',
          margin: '0 auto 4rem'
        }}>
          A showcase of my recent work in AI, fintech, and user experience design
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '2.5rem'
        }}>
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              style={{
                padding: '3rem',
                backgroundColor: theme.bg,
                borderRadius: '16px',
                border: `1px solid ${theme.border}`,
                boxShadow: theme.shadow,
                position: 'relative',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = theme.shadowHover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
                e.currentTarget.style.boxShadow = theme.shadow;
              }}
            >
              {project.featured && (
                <div style={{
                  position: 'absolute',
                  top: '1.5rem',
                  right: '1.5rem',
                  background: theme.gradient,
                  color: 'white',
                  padding: '0.4rem 1rem',
                  borderRadius: '6px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  zIndex: 2
                }}>
                  ⭐ Featured
                </div>
              )}
              
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '12px',
                background: theme.gradient,
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem'
              }}>
                {project.title.includes('Resume') ? '📄' : '🎵'}
              </div>
              
              <h3 style={{ 
                color: theme.text, 
                marginBottom: '1rem',
                fontSize: '1.4rem',
                fontWeight: '600'
              }}>
                {project.title}
              </h3>
              
              <p style={{ 
                marginBottom: '2rem',
                lineHeight: '1.6',
                color: theme.textSecondary,
                fontSize: '1.05rem'
              }}>
                {project.description}
              </p>
              
              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '0.5rem',
                marginBottom: '2rem' 
              }}>
                {project.technologies.map(tech => (
                  <span key={tech} style={{
                    padding: '0.4rem 1rem',
                    backgroundColor: `${theme.primary}12`,
                    color: theme.primary,
                    borderRadius: '6px',
                    fontSize: '0.85rem',
                    fontWeight: '500',
                    border: `1px solid ${theme.primary}30`
                  }}>
                    {tech}
                  </span>
                ))}
              </div>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a
                  href={project.liveUrl}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    background: theme.gradient,
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = theme.gradientHover;
                    e.target.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = theme.gradient;
                    e.target.style.transform = 'translateY(0px)';
                  }}
                >
                  <FaExternalLinkAlt /> Live Demo
                </a>
                <a
                  href={project.githubUrl}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    backgroundColor: 'transparent',
                    color: theme.text,
                    textDecoration: 'none',
                    border: `2px solid ${theme.border}`,
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.borderColor = theme.primary;
                    e.target.style.color = theme.primary;
                    e.target.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderColor = theme.border;
                    e.target.style.color = theme.text;
                    e.target.style.transform = 'translateY(0px)';
                  }}
                >
                  <FaGithub /> GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Professional Contact Section */}
      <section 
        id="contact"
        style={{
          padding: '8rem 2rem',
          background: theme.bgSecondary
        }}
      >
        <h2 style={{ 
          fontSize: '2.5rem', 
          marginBottom: '2rem', 
          textAlign: 'center', 
          color: theme.primary,
          fontWeight: '600'
        }}>
          Get In Touch
        </h2>
        
        <p style={{
          textAlign: 'center',
          fontSize: '1.2rem',
          color: theme.textSecondary,
          marginBottom: '4rem',
          maxWidth: '600px',
          margin: '0 auto 4rem'
        }}>
          Let's discuss your next project or opportunity. I'm always interested in new challenges!
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '4rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          
          {/* Contact Info */}
          <div>
            <h3 style={{ 
              fontSize: '1.6rem', 
              marginBottom: '2rem',
              color: theme.text,
              fontWeight: '600'
            }}>
              Let's Work Together
            </h3>
            
            <p style={{
              fontSize: '1.1rem',
              color: theme.textSecondary,
              lineHeight: '1.6',
              marginBottom: '3rem'
            }}>
              I'm always interested in new opportunities and exciting projects. 
              Whether you want to discuss a potential collaboration or just say hello, 
              I'd love to hear from you!
            </p>
            
            {/* Contact Items */}
            {[
              { 
                icon: <FaEnvelope />, 
                label: 'Email', 
                value: 'pramodmalipatil64@gmail.com', // 🔄 REPLACE
                color: '#ea4335' 
              },
              { 
                icon: <FaPhone />, 
                label: 'Phone', 
                value: '(+91) 9063274357', // 🔄 REPLACE
                color: '#34a853' 
              },
              { 
                icon: <FaMapMarkerAlt />, 
                label: 'Location', 
                value: 'Tamil Nadu, Chennai', // 🔄 REPLACE
                color: '#fbbc04' 
              }
            ].map((item, index) => (
              <div key={item.label} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                padding: '1.5rem',
                backgroundColor: theme.bg,
                borderRadius: '12px',
                marginBottom: '1rem',
                border: `1px solid ${theme.border}`,
                transition: 'all 0.3s ease'
              }}>
                <div style={{
                  backgroundColor: `${item.color}15`,
                  color: item.color,
                  padding: '1rem',
                  borderRadius: '10px',
                  fontSize: '1.3rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: '50px',
                  minHeight: '50px'
                }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ 
                    fontWeight: '600', 
                    marginBottom: '0.25rem',
                    color: theme.text,
                    fontSize: '1.1rem'
                  }}>
                    {item.label}
                  </div>
                  <div style={{ 
                    color: theme.textSecondary,
                    fontSize: '1rem'
                  }}>
                    {item.value}
                  </div>
                </div>
              </div>
            ))}

            {/* Social Media Icons */}
            <div style={{ marginTop: '3rem' }}>
              <h4 style={{ 
                marginBottom: '1.5rem',
                color: theme.text,
                fontSize: '1.2rem',
                fontWeight: '600'
              }}>
                Connect With Me
              </h4>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {[
                  { 
                    icon: <FaGithub />, 
                    url: 'https://github.com/Malipatelpramod', // 🔄 REPLACE
                    color: '#333',
                    name: 'GitHub' 
                  },
                  { 
                    icon: <FaLinkedin />, 
                    url: 'www.linkedin.com/in/malipatel-pramod-64ab19236', // 🔄 REPLACE
                    color: '#0077b5',
                    name: 'LinkedIn' 
                  },
                  { 
                    icon: <FaTwitter />, 
                    url: 'https://x.com/PRAMODPATEL64', // 🔄 REPLACE
                    color: '#1da1f2',
                    name: 'Twitter' 
                  },
                  { 
                    icon: <FaInstagram />, 
                    url: 'https://www.instagram.com/pramod_patel_.00?igsh=NnZ3NjF2eDc2bW1z', // 🔄 REPLACE
                    color: 'instagram',
                    name: 'Instagram' 
                  }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '55px',
                      height: '55px',
                      backgroundColor: social.color === 'instagram' ? 'transparent' : theme.bg,
                      background: social.color === 'instagram' 
                        ? 'linear-gradient(45deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)' 
                        : theme.bg,
                      color: social.color === 'instagram' ? 'white' : social.color,
                      borderRadius: '12px',
                      fontSize: '1.5rem',
                      textDecoration: 'none',
                      border: social.color === 'instagram' ? 'none' : `2px solid ${theme.border}`,
                      transition: 'all 0.3s ease',
                      boxShadow: theme.shadow
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-3px)';
                      e.target.style.boxShadow = theme.shadowHover;
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0px)';
                      e.target.style.boxShadow = theme.shadow;
                    }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Professional Contact Form */}
          <div style={{
            backgroundColor: theme.bg,
            padding: '3rem',
            borderRadius: '16px',
            boxShadow: theme.shadow,
            border: `1px solid ${theme.border}`
          }}>
            <h3 style={{ 
              fontSize: '1.6rem', 
              marginBottom: '2rem',
              color: theme.primary,
              fontWeight: '600'
            }}>
              Send Message
            </h3>

            {/* Form Status Message */}
            {formStatus && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  padding: '1rem 1.5rem',
                  borderRadius: '8px',
                  marginBottom: '2rem',
                  backgroundColor: theme.success + '20',
                  color: theme.success,
                  border: `1px solid ${theme.success}40`,
                  fontSize: '1rem',
                  fontWeight: '500'
                }}
              >
                {formStatus}
              </motion.div>
            )}

            <form onSubmit={(e) => {
              e.preventDefault();
              setFormStatus('🎉 Message sent successfully! I\'ll get back to you soon.');
              setTimeout(() => setFormStatus(''), 5000);
              e.target.reset();
            }}>
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    color: theme.text,
                    fontSize: '1rem'
                  }}>
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: `2px solid ${theme.border}`,
                      borderRadius: '8px',
                      backgroundColor: theme.bg,
                      color: theme.text,
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = theme.primary}
                    onBlur={(e) => e.target.style.borderColor = theme.border}
                  />
                </div>
                
                <div>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    color: theme.text,
                    fontSize: '1rem'
                  }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="your.email@example.com"
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: `2px solid ${theme.border}`,
                      borderRadius: '8px',
                      backgroundColor: theme.bg,
                      color: theme.text,
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = theme.primary}
                    onBlur={(e) => e.target.style.borderColor = theme.border}
                  />
                </div>
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '0.5rem',
                  fontWeight: '600',
                  color: theme.text,
                  fontSize: '1rem'
                }}>
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="What's this about?"
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: `2px solid ${theme.border}`,
                    borderRadius: '8px',
                    backgroundColor: theme.bg,
                    color: theme.text,
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'border-color 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = theme.primary}
                  onBlur={(e) => e.target.style.borderColor = theme.border}
                />
              </div>
              
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '0.5rem',
                  fontWeight: '600',
                  color: theme.text,
                  fontSize: '1rem'
                }}>
                  Message *
                </label>
                <textarea
                  required
                  rows="6"
                  placeholder="Tell me about your project or just say hello! 👋"
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: `2px solid ${theme.border}`,
                    borderRadius: '8px',
                    backgroundColor: theme.bg,
                    color: theme.text,
                    fontSize: '1rem',
                    resize: 'vertical',
                    outline: 'none',
                    transition: 'border-color 0.3s ease',
                    fontFamily: "'Inter', sans-serif"
                  }}
                  onFocus={(e) => e.target.style.borderColor = theme.primary}
                  onBlur={(e) => e.target.style.borderColor = theme.border}
                />
              </div>
              
              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '1.2rem 2rem',
                  background: theme.gradient,
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = theme.gradientHover;
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = theme.shadowHover;
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = theme.gradient;
                  e.target.style.transform = 'translateY(0px)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Send Message 🚀
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Professional Footer */}
      <footer style={{
        padding: '3rem 2rem 2rem',
        backgroundColor: theme.bg,
        borderTop: `1px solid ${theme.border}`,
        textAlign: 'center'
      }}>
        <p style={{
          color: theme.textSecondary,
          fontSize: '1rem',
          marginBottom: '1rem'
        }}>
          © {new Date().getFullYear()} Made with ❤️ by <strong style={{color: theme.primary}}>Malipatel Pramod</strong>. All rights reserved. {/* 🔄 REPLACE "Your Name" */}
        </p>
        
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            padding: '0.75rem 1.5rem',
            background: theme.gradient,
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            margin: '0 auto',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = theme.gradientHover;
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = theme.gradient;
            e.target.style.transform = 'translateY(0px)';
          }}
        >
          ↑ Back to Top
        </button>
      </footer>
    </div>
  );
}

export default App;
