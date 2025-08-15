import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = ({ theme }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.section 
      id="about"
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
          marginBottom: '3rem', 
          textAlign: 'center', 
          color: theme.primary,
          fontWeight: 'bold'
        }}
      >
        About Me
      </motion.h2>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '4rem',
        alignItems: 'center'
      }}>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p style={{ 
            fontSize: '1.2rem', 
            lineHeight: '1.8',
            marginBottom: '1.5rem',
            color: theme.textSecondary
          }}>
            "I'm a full-stack developer and AI engineer who bridges the gap between intelligent technology 
            and exceptional user experience. With expertise in Java, .NET, and SQL, I build robust backend 
            systems, while my UI/UX design skills ensure every application is both powerful and intuitive. 
            My recent projects include an AI-powered resume builder that revolutionizes job applications and 
            a beautifully designed music player that prioritizes user experience."

          </p>
          <p style={{ 
            fontSize: '1.2rem', 
            lineHeight: '1.8',
            marginBottom: '1.5rem',
            color: theme.textSecondary
          }}>
            What sets me apart is my ability to bridge the gap between technical functionality 
            and exceptional user experience. I specialize in integrating AI and machine learning capabilities 
           into practical applications, transforming complex algorithms into intuitive, user-friendly solutions 
           that solve real-world problems.
          </p>
          <p style={{ 
            fontSize: '1.1rem', 
            color: theme.primary,
            fontWeight: '600'
          }}>
            <strong>Currently learning:</strong> Advanced machine learning implementations, modern UI/UX patterns, 
    and building AI-powered applications that enhance productivity and user engagement
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            background: `linear-gradient(135deg, ${theme.primary}10, ${theme.accent}10)`,
            padding: '2.5rem',
            borderRadius: '20px',
            border: `1px solid ${theme.border}`,
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}
        >
          <h3 style={{ 
            color: theme.primary, 
            marginBottom: '2rem',
            fontSize: '1.5rem',
            fontWeight: 'bold'
          }}>
            Quick Stats
          </h3>
          {[
            { label: 'Years of Experience', value: '3+' },
            { label: 'Projects Completed', value: '15+' },
            { label: 'Technologies Mastered', value: '12+' },
            { label: 'GitHub Repositories', value: '25+' },
            { label: 'Coffee Consumed', value: '∞' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem 0',
                borderBottom: `1px solid ${theme.border}`,
                marginBottom: '0.5rem'
              }}
            >
              <span style={{ 
                color: theme.textSecondary,
                fontSize: '1rem'
              }}>
                {stat.label}
              </span>
              <span style={{ 
                color: theme.primary, 
                fontWeight: 'bold',
                fontSize: '1.2rem'
              }}>
                {stat.value}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
