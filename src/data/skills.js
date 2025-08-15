import { 
  FaReact, FaNodeJs, FaPython, FaGitAlt, FaAws,
  FaJsSquare, FaHtml5, FaCss3Alt, FaDatabase 
} from 'react-icons/fa';
import { 
  SiTypescript, SiMongodb, SiPostgresql, SiDocker,
  SiKubernetes, SiTensorflow, SiNextdotjs
} from 'react-icons/si';

export const skills = [
  { name: 'React', icon: FaReact, level: 90, category: 'Frontend' },
  { name: 'TypeScript', icon: SiTypescript, level: 85, category: 'Frontend' },
  { name: 'Next.js', icon: SiNextdotjs, level: 80, category: 'Frontend' },
  { name: 'JavaScript', icon: FaJsSquare, level: 95, category: 'Frontend' },
  { name: 'Node.js', icon: FaNodeJs, level: 85, category: 'Backend' },
  { name: 'Python', icon: FaPython, level: 90, category: 'Backend' },
  { name: 'MongoDB', icon: SiMongodb, level: 80, category: 'Database' },
  { name: 'PostgreSQL', icon: SiPostgresql, level: 75, category: 'Database' },
  { name: 'AWS', icon: FaAws, level: 70, category: 'Cloud' },
  { name: 'Docker', icon: SiDocker, level: 75, category: 'DevOps' },
];
