import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaDownload } from 'react-icons/fa';

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.bg};
  position: relative;
  overflow: hidden;
`;

const HeroContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }
`;

const HeroContent = styled.div`
  z-index: 2;
`;

const Greeting = styled(motion.p)`
  color: ${({ theme }) => theme.primary};
  font-size: 1.2rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const Title = styled(motion.h1)`
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  background: ${({ theme }) => theme.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled(motion.h2)`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.textSecondary};
  margin-bottom: 1.5rem;
  font-weight: 400;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const Description = styled(motion.p)`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.textSecondary};
  line-height: 1.8;
  margin-bottom: 2rem;
  max-width: 500px;
`;

const ButtonGroup = styled(motion.div)`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const PrimaryButton = styled(motion.a)`
  background: ${({ theme }) => theme.gradient};
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: ${({ theme }) => theme.shadow};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  }
`;

const SecondaryButton = styled(motion.a)`
  background: transparent;
  color: ${({ theme }) => theme.text};
  padding: 0.75rem 1.5rem;
  border: 2px solid ${({ theme }) => theme.border};
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
    transform: translateY(-2px);
  }
`;

const SocialLinks = styled(motion.div)`
  display: flex;
  gap: 1rem;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const SocialLink = styled(motion.a)`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 1.5rem;
  transition: all 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.primary};
    transform: translateY(-3px);
  }
`;

const HeroImage = styled(motion.div)`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
`;

const ProfileImage = styled(motion.img)`
  width: 300px;
  height: 300px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid ${({ theme }) => theme.primary};
  box-shadow: ${({ theme }) => theme.shadow};

  @media (max-width: 768px) {
    width: 250px;
    height: 250px;
  }
`;

const FloatingShape = styled(motion.div)`
  position: absolute;
  background: ${({ theme }) => theme.gradient};
  border-radius: 50%;
  opacity: 0.1;
`;

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <HeroSection id="home">
      <HeroContainer>
        <HeroContent>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <Greeting variants={itemVariants}>
              👋 Hello, I'm
            </Greeting>
            
            <Title variants={itemVariants}>
              Malipatel Pramod
            </Title>
            
            <Subtitle variants={itemVariants}>
              Full Stack Developer & AI Enthusiast
            </Subtitle>
            
            <Description variants={itemVariants}>
              Crafting intelligent user experiences through innovative design and cutting-edge AI technology
            </Description>
            
            <ButtonGroup variants={itemVariants}>
              <PrimaryButton
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </PrimaryButton>
              
              <SecondaryButton
                href="/resume.pdf"
                target="_blank"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaDownload /> Resume
              </SecondaryButton>
            </ButtonGroup>
            
            <SocialLinks variants={itemVariants}>
              <SocialLink
                href="https://github.com/yourusername"
                target="_blank"
                whileHover={{ scale: 1.2, rotate: 5 }}
              >
                <FaGithub />
              </SocialLink>
              
              <SocialLink
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                whileHover={{ scale: 1.2, rotate: -5 }}
              >
                <FaLinkedin />
              </SocialLink>
              
              <SocialLink
                href="https://twitter.com/yourhandle"
                target="_blank"
                whileHover={{ scale: 1.2, rotate: 5 }}
              >
                <FaTwitter />
              </SocialLink>
            </SocialLinks>
          </motion.div>
        </HeroContent>

        <HeroImage>
          <ProfileImage
            src="/assets/profile.jpg"
            alt="Profile"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
          />
          
          <FloatingShape
            style={{ width: '100px', height: '100px', top: '10%', right: '10%' }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          <FloatingShape
            style={{ width: '60px', height: '60px', bottom: '20%', left: '10%' }}
            animate={{
              y: [0, 20, 0],
              rotate: [0, -180, -360],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </HeroImage>
      </HeroContainer>
    </HeroSection>
  );
};

export default Hero;
