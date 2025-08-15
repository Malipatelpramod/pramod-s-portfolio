import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = ({ theme }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{
      padding: '4rem 2rem 2rem',
      backgroundColor: theme.bg,
      borderTop: `1px solid ${theme.border}`
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 style={{
              fontSize: '1.5rem',
              background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '1rem',
              fontWeight: 'bold'
            }}>
              Your Portfolio
            </h3>
            <p style={{
              color: theme.textSecondary,
              lineHeight: '1.6',
              marginBottom: '1.5rem'
            }}>
              Building the future of finance through innovative AI solutions 
              and blockchain technology. Let's create something amazing together.
            </p>
            
            {/* Social Links */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              {[
                { 
                  icon: <FaGithub />, 
                  url: 'https://github.com/yourusername', // 🔄 REPLACE
                  color: '#333' 
                },
                { 
                  icon: <FaLinkedin />, 
                  url: 'https://linkedin.com/in/yourprofile', // 🔄 REPLACE
                  color: '#0077B5' 
                },
                { 
                  icon: <FaTwitter />, 
                  url: 'https://twitter.com/yourhandle', // 🔄 REPLACE
                  color: '#1DA1F2' 
                },
                { 
                  icon: <FaInstagram />, 
                  url: 'https://instagram.com/yourusername', // 🔄 REPLACE
                  color: '#E4405F' 
                }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, color: social.color }}
                  style={{
                    color: theme.textSecondary,
                    fontSize: '1.5rem',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 style={{
              color: theme.text,
              marginBottom: '1rem',
              fontSize: '1.2rem',
              fontWeight: '600'
            }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {[
                { name: 'Home', id: 'home' },
                { name: 'About', id: 'about' },
                { name: 'Skills', id: 'skills' },
                { name: 'Projects', id: 'projects' },
                { name: 'Contact', id: 'contact' }
              ].map((link) => (
                <li key={link.id} style={{ marginBottom: '0.5rem' }}>
                  <motion.button
                    whileHover={{ x: 5, color: theme.primary }}
                    onClick={() => scrollToSection(link.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: theme.textSecondary,
                      cursor: 'pointer',
                      fontSize: '1rem',
                      textAlign: 'left',
                      padding: '0.25rem 0',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {link.name}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 style={{
              color: theme.text,
              marginBottom: '1rem',
              fontSize: '1.2rem',
              fontWeight: '600'
            }}>
              Get In Touch
            </h4>
            <div style={{ color: theme.textSecondary, lineHeight: '1.8' }}>
              <p style={{ marginBottom: '0.5rem' }}>
                📧 your.email@example.com {/* 🔄 REPLACE */}
              </p>
              <p style={{ marginBottom: '0.5rem' }}>
                📱 +1 (555) 123-4567 {/* 🔄 REPLACE */}
              </p>
              <p>
                📍 San Francisco, CA {/* 🔄 REPLACE */}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <div style={{
          borderTop: `1px solid ${theme.border}`,
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{
              color: theme.textSecondary,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.95rem'
            }}
          >
            © {new Date().getFullYear()} Made with{' '}
            <FaHeart style={{ color: '#e74c3c' }} />{' '}
            by Your Name. All rights reserved. {/* 🔄 REPLACE "Your Name" */}
          </motion.p>
          
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '0.75rem 1.5rem',
              background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            ↑ Back to Top
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
