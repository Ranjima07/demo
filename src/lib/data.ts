import { FileCode, Database, Cloud, Cog, Code, Bot, Palette, ShoppingCart, GitBranch, MessageSquare, BrainCircuit, BarChart, Smartphone, Laptop } from 'lucide-react';

export const skills = [
  {
    name: 'Web Development',
    icon: FileCode,
    description: 'Building responsive web apps with React, Node.js, and Tailwind CSS.',
  },
  {
    name: 'Data Structures',
    icon: GitBranch,
    description: 'Strong grasp of algorithms and complexity analysis in C++ & Java.',
  },
  {
    name: 'Cloud Computing',
    icon: Cloud,
    description: 'Hands-on experience with AWS services like EC2 and S3.',
  },
  {
    name: 'Database Mgmt',
    icon: Database,
    description: 'Designing schemas and writing queries for MySQL and MongoDB.',
  },
  {
    name: 'React',
    icon: Laptop,
    description: 'Building dynamic user interfaces for web applications.',
  },
  {
    name: 'Node.js',
    icon: Cog,
    description: 'Creating scalable server-side applications and APIs.',
  },
  {
    name: 'Python',
    icon: Code,
    description: 'Using Python for data analysis, scripting, and backend development.',
  },
   {
    name: 'Flutter',
    icon: Smartphone,
    description: 'Developing cross-platform mobile applications for iOS and Android.',
  },
];

export const projectCategories = ['All', 'Web Development', 'Machine Learning', 'Mobile Apps', 'UI/UX Design'];

export const projects = [
  {
    title: 'Smart Inventory System',
    description: 'Full-stack solution for warehouse stock with real-time updates and analytics.',
    tags: ['React', 'Node.js', 'MongoDB'],
    category: 'Web Development',
    imageId: 'project-inventory',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Real-time Chat App',
    description: 'Instant messaging platform featuring encryption, file sharing, and live updates.',
    tags: ['Vue.js', 'Firebase', 'Socket.io'],
    category: 'Web Development',
    imageId: 'project-chat',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Predictive Sales Model',
    description: 'ML model built to forecast quarterly sales trends based on historical data.',
    tags: ['Python', 'Scikit-learn', 'Pandas'],
    category: 'Machine Learning',
    imageId: 'project-sales',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'FitTrack Mobile App',
    description: 'Cross-platform mobile application for tracking workouts and nutrition.',
    tags: ['Flutter', 'Dart', 'Firebase'],
    category: 'Mobile Apps',
    imageId: 'project-fittrack',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Portfolio V1',
    description: 'Minimalist design principles and accessibility standards implementation.',
    tags: ['HTML/CSS', 'JavaScript', 'Figma'],
    category: 'UI/UX Design',
    imageId: 'project-portfolio',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Discord Task Bot',
    description: 'Automated bot for Discord communities managing tasks and daily standups.',
    tags: ['Node.js', 'Discord.js', 'AWS'],
    category: 'Web Development',
    imageId: 'project-bot',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'E-Commerce Microservices',
    description: 'A backend architecture using microservices for an e-commerce platform.',
    tags: ['Docker', 'Kubernetes', 'GoLang', 'gRPC'],
    category: 'Web Development',
    imageId: 'project-ecommerce',
    liveUrl: '#',
    githubUrl: '#',
  }
];
