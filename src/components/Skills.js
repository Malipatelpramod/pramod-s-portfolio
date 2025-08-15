// Update your src/data/skills.js with your actual skills:

import { 
  FaJava, FaDatabase, FaPaintBrush, FaBrain, FaCode, FaServer
} from 'react-icons/fa';
import { 
  SiDotnet, SiMicrosoftsqlserver, SiTensorflow, SiPython,
  SiFigma, SiAdobexd, SiSketch, SiReact
} from 'react-icons/si';

export const skills = [
  // Frontend & Design
  { name: 'UI/UX Design', icon: FaPaintBrush, level: 90, category: 'Design', color: '#FF6B6B' },
  { name: 'Figma', icon: SiFigma, level: 85, category: 'Design', color: '#F24E1E' },
  { name: 'Adobe XD', icon: SiAdobexd, level: 80, category: 'Design', color: '#FF61F6' },
  { name: 'Prototyping', icon: SiSketch, level: 85, category: 'Design', color: '#F7B500' },

  // Backend Development
  { name: 'Java', icon: FaJava, level: 88, category: 'Backend', color: '#007396' },
  { name: '.NET Framework', icon: SiDotnet, level: 85, category: 'Backend', color: '#512BD4' },
  { name: 'C#', icon: FaCode, level: 82, category: 'Backend', color: '#239120' },
  { name: 'RESTful APIs', icon: FaServer, level: 80, category: 'Backend', color: '#4CAF50' },

  // Database
  { name: 'SQL', icon: FaDatabase, level: 90, category: 'Database', color: '#336791' },
  { name: 'SQL Server', icon: SiMicrosoftsqlserver, level: 85, category: 'Database', color: '#CC2927' },
  { name: 'Database Design', icon: FaDatabase, level: 88, category: 'Database', color: '#FF9800' },

  // AI & Machine Learning
  { name: 'Machine Learning', icon: FaBrain, level: 85, category: 'AI/ML', color: '#FF6F00' },
  { name: 'Python', icon: SiPython, level: 82, category: 'AI/ML', color: '#3776AB' },
  { name: 'TensorFlow', icon: SiTensorflow, level: 78, category: 'AI/ML', color: '#FF6F00' },
  { name: 'Natural Language Processing', icon: FaBrain, level: 75, category: 'AI/ML', color: '#9C27B0' }
];
