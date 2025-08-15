import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = ({ theme }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const [formStatus, setFormStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('🎉 Message sent successfully! I\'ll get back to you soon. (This is a demo)');
    setTimeout(() => setFormStatus(''), 5000);
    e.target.reset();
  };

  return (
    <motion.section 
      id="contact"
      ref={ref}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      style={{
        padding: '6rem 2rem',
        background: theme.bgSecondary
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
        Get In Touch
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
        Let's discuss your next project or opportunity. I'm always interested in new challenges!
      </motion.p>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '4rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h3 style={{ 
            fontSize: '1.8rem', 
            marginBottom: '2rem',
            color: theme.text,
            fontWeight: 'bold'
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
              value: 'your.email@example.com', // 🔄 REPLACE WITH YOUR EMAIL
              color: '#EA4335' 
            },
            { 
              icon: <FaPhone />, 
              label: 'Phone', 
              value: '+1 (555) 123-4567', // 🔄 REPLACE WITH YOUR PHONE
              color: '#34A853' 
            },
            { 
              icon: <FaMapMarkerAlt />, 
              label: 'Location', 
              value: 'San Francisco, CA', // 🔄 REPLACE WITH YOUR LOCATION
              color: '#FBBC04' 
            }
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ x: 10, scale: 1.02 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                padding: '1.5rem',
                backgroundColor: theme.bg,
                borderRadius: '15px',
                marginBottom: '1rem',
                border: `1px solid ${theme.border}`,
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{
                backgroundColor: `${item.color}20`,
                color: item.color,
                padding: '1rem',
                borderRadius: '12px',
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
            </motion.div>
          ))}

          {/* Social Media Icons */}
          <div style={{ marginTop: '3rem' }}>
            <h4 style={{ 
              marginBottom: '1.5rem',
              color: theme.text,
              fontSize: '1.3rem',
              fontWeight: '600'
            }}>
              Follow Me
            </h4>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {[
                { 
                  icon: <FaGithub />, 
                  url: 'https://github.com/yourusername', // 🔄 REPLACE WITH YOUR GITHUB
                  color: '#333',
                  name: 'GitHub' 
                },
                { 
                  icon: <FaLinkedin />, 
                  url: 'https://linkedin.com/in/yourprofile', // 🔄 REPLACE WITH YOUR LINKEDIN
                  color: '#0077B5',
                  name: 'LinkedIn' 
                },
                { 
                  icon: <FaTwitter />, 
                  url: 'https://twitter.com/yourhandle', // 🔄 REPLACE WITH YOUR TWITTER
                  color: '#1DA1F2',
                  name: 'Twitter' 
                },
                { 
                  icon: <FaInstagram />, 
                  url: 'https://instagram.com/yourusername', // 🔄 REPLACE WITH YOUR INSTAGRAM
                  color: 'instagram',
                  name: 'Instagram' 
                }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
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
                    borderRadius: '50%',
                    fontSize: '1.5rem',
                    textDecoration: 'none',
                    border: social.color === 'instagram' ? 'none' : `2px solid ${theme.border}`,
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                  }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            backgroundColor: theme.bg,
            padding: '3rem',
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
            border: `1px solid ${theme.border}`
          }}
        >
          <h3 style={{ 
            fontSize: '1.8rem', 
            marginBottom: '2rem',
            color: theme.primary,
            fontWeight: 'bold'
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
                borderRadius: '10px',
                marginBottom: '2rem',
                backgroundColor: '#d4edda',
                color: '#155724',
                border: '1px solid #c3e6cb',
                fontSize: '1rem',
                fontWeight: '500'
              }}
            >
              {formStatus}
            </motion.div>
          )}

          <form onSubmit={handleSubmit}>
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
                <motion.input
                  whileFocus={{ scale: 1.02, borderColor: theme.primary }}
                  type="text"
                  required
                  placeholder="Your full name"
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: `2px solid ${theme.border}`,
                    borderRadius: '10px',
                    backgroundColor: theme.bg,
                    color: theme.text,
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'all 0.3s ease'
                  }}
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
                <motion.input
                  whileFocus={{ scale: 1.02, borderColor: theme.primary }}
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: `2px solid ${theme.border}`,
                    borderRadius: '10px',
                    backgroundColor: theme.bg,
                    color: theme.text,
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'all 0.3s ease'
                  }}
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
              <motion.input
                whileFocus={{ scale: 1.02, borderColor: theme.primary }}
                type="text"
                placeholder="What's this about?"
                style={{
                  width: '100%',
                  padding: '1rem',
                  border: `2px solid ${theme.border}`,
                  borderRadius: '10px',
                  backgroundColor: theme.bg,
                  color: theme.text,
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'all 0.3s ease'
                }}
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
              <motion.textarea
                whileFocus={{ scale: 1.02, borderColor: theme.primary }}
                required
                rows="6"
                placeholder="Tell me about your project or just say hello! 👋"
                style={{
                  width: '100%',
                  padding: '1rem',
                  border: `2px solid ${theme.border}`,
                  borderRadius: '10px',
                  backgroundColor: theme.bg,
                  color: theme.text,
                  fontSize: '1rem',
                  resize: 'vertical',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  fontFamily: 'inherit'
                }}
              />
            </div>
            
            <motion.button
              type="submit"
              whileHover={{ 
                scale: 1.02, 
                boxShadow: '0 15px 35px rgba(0,0,0,0.2)' 
              }}
              whileTap={{ scale: 0.98 }}
              style={{
                width: '100%',
                padding: '1.2rem 2rem',
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '1.1rem',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'all 0.3s ease'
              }}
            >
              Send Message 🚀
            </motion.button>
          </form>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Contact;
