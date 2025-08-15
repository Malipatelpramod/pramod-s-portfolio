import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';
import { projects } from '../data/projects';

const Projects = ({ theme }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <motion.section 
        id="projects"
        ref={ref}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{
          padding: '6rem 2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}
      >
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ 
            fontSize: '2.5rem', 
            marginBottom: '2rem', 
            textAlign: 'center', 
            color: theme.primary,
            fontWeight: 'bold'
          }}
        >
          Featured Projects
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            textAlign: 'center',
            fontSize: '1.2rem',
            color: theme.textSecondary,
            marginBottom: '4rem',
            maxWidth: '600px',
            margin: '0 auto 4rem'
          }}
        >
          A showcase of my recent work in AI, fintech, and blockchain technology
        </motion.p>
        
        <motion.div 
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } }
          }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
            gap: '2.5rem'
          }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6 }}
              whileHover={{ 
                scale: 1.03, 
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                y: -10 
              }}
              onClick={() => setSelectedProject(project)}
              style={{
                padding: '2.5rem',
                backgroundColor: theme.bg,
                borderRadius: '20px',
                border: `1px solid ${theme.border}`,
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {project.featured && (
                <div style={{
                  position: 'absolute',
                  top: '1.5rem',
                  right: '1.5rem',
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                  color: 'white',
                  padding: '0.4rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: 'bold',
                  zIndex: 2
                }}>
                  ⭐ Featured
                </div>
              )}
              
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '16px',
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem'
              }}>
                🚀
              </div>
              
              <h3 style={{ 
                color: theme.text, 
                marginBottom: '1rem',
                fontSize: '1.5rem',
                fontWeight: 'bold'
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
                    backgroundColor: `${theme.primary}15`,
                    color: theme.primary,
                    borderRadius: '25px',
                    fontSize: '0.85rem',
                    fontWeight: '500',
                    border: `1px solid ${theme.primary}30`
                  }}>
                    {tech}
                  </span>
                ))}
              </div>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '25px',
                    fontSize: '0.95rem',
                    fontWeight: '600'
                  }}
                >
                  <FaExternalLinkAlt /> Live Demo
                </motion.a>
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    backgroundColor: 'transparent',
                    color: theme.text,
                    textDecoration: 'none',
                    border: `2px solid ${theme.border}`,
                    borderRadius: '25px',
                    fontSize: '0.95rem',
                    fontWeight: '600'
                  }}
                >
                  <FaGithub /> GitHub
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0, 0, 0, 0.8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
              padding: '2rem'
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: theme.bg,
                borderRadius: '25px',
                padding: '3rem',
                maxWidth: '800px',
                width: '100%',
                maxHeight: '80vh',
                overflow: 'auto',
                position: 'relative',
                border: `1px solid ${theme.border}`
              }}
            >
              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  position: 'absolute',
                  top: '1.5rem',
                  right: '1.5rem',
                  background: theme.primary,
                  color: 'white',
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem'
                }}
              >
                <FaTimes />
              </button>
              
              <h2 style={{
                color: theme.text,
                fontSize: '2rem',
                marginBottom: '1rem',
                fontWeight: 'bold'
              }}>
                {selectedProject.title}
              </h2>
              
              <p style={{
                color: theme.textSecondary,
                fontSize: '1.1rem',
                lineHeight: '1.7',
                marginBottom: '2rem'
              }}>
                {selectedProject.longDescription}
              </p>
              
              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '0.5rem',
                marginBottom: '2rem' 
              }}>
                {selectedProject.technologies.map(tech => (
                  <span key={tech} style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: `${theme.primary}20`,
                    color: theme.primary,
                    borderRadius: '25px',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}>
                    {tech}
                  </span>
                ))}
              </div>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '1rem 2rem',
                    background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '25px',
                    fontSize: '1rem',
                    fontWeight: '600'
                  }}
                >
                  <FaExternalLinkAlt /> View Live Demo
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '1rem 2rem',
                    backgroundColor: 'transparent',
                    color: theme.text,
                    textDecoration: 'none',
                    border: `2px solid ${theme.border}`,
                    borderRadius: '25px',
                    fontSize: '1rem',
                    fontWeight: '600'
                  }}
                >
                  <FaGithub /> View Code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Projects;
