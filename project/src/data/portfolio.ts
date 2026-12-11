export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  emoji: string;
  gradient: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Kissan Helper',
    description:
      'A complete agri-tech platform connecting farmers with buyers, crop guidance and market rates. Built with React and deployed on Vercel with a clean, mobile-first experience.',
    tags: ['React', 'AgriTech', 'Vercel', 'REST API'],
    liveUrl: 'https://kissanhelper-user.vercel.app',
    emoji: '🌾',
    gradient: 'from-lime-500/80 to-emerald-600/80',
    featured: true,
  },
  {
    title: 'Wall Calendar',
    description:
      'A beautifully designed digital wall calendar app with an intuitive month view, event highlighting and a fluid, responsive interface for planning your year at a glance.',
    tags: ['React', 'UI Design', 'Vercel'],
    liveUrl:
      'https://wall-calender-6xb1-472c59wsc-sumans-projects-2507cff9.vercel.app/',
    emoji: '🗓️',
    gradient: 'from-sky-500/80 to-indigo-600/80',
    featured: true,
  },
  {
    title: 'Krishi IoT Store',
    description:
      'An IoT-powered agri store offering smart farming devices and solutions — sensors, controllers and accessories for modern agriculture, wrapped in a clean online shopping experience.',
    tags: ['React', 'IoT', 'AgriTech', 'Vercel'],
    liveUrl: 'https://krishi-iot-store.vercel.app/',
    emoji: '🌱',
    gradient: 'from-teal-500/80 to-cyan-600/80',
    featured: true,
  },
  {
    title: 'Fake Product Identification',
    description:
      'A blockchain-powered verification system that helps users identify counterfeit products using unique product fingerprints on-chain.',
    tags: ['Blockchain', 'JavaScript', 'Web3'],
    liveUrl: 'https://github.com/SumanKhan18/fake-product-identification',
    emoji: '🔍',
    gradient: 'from-amber-500/80 to-orange-600/80',
  },
  {
    title: 'Hospital Management System',
    description:
      'A full-featured hospital management platform covering patient records, appointments and staff dashboards with a clean administrative interface.',
    tags: ['JavaScript', 'HTML', 'MySQL'],
    liveUrl: 'https://github.com/SumanKhan18/hospitalManagementSystem',
    emoji: '🏥',
    gradient: 'from-rose-500/80 to-red-600/80',
  },
];

export const skills = [
  { name: 'Python', level: 90 },
  { name: 'JavaScript', level: 88 },
  { name: 'C++', level: 82 },
  { name: 'Java', level: 78 },
  { name: 'Move', level: 70 },
  { name: 'React', level: 88 },
  { name: 'Node.js', level: 82 },
  { name: 'HTML / CSS', level: 92 },
  { name: 'MySQL', level: 80 },
  { name: 'MongoDB', level: 76 },
];

export const services = [
  {
    icon: 'Globe',
    title: 'Full-Stack Web Development',
    description:
      'End-to-end web apps — from pixel-perfect frontends to robust APIs and databases, built to scale and shipped fast.',
  },
  {
    icon: 'Blocks',
    title: 'Blockchain Solutions',
    description:
      'Smart contracts, dApps and decentralized integrations using Move and Web3 tooling for trustless products.',
  },
  {
    icon: 'BrainCircuit',
    title: 'AI-Powered Features',
    description:
      'Intelligent automation, recommendation systems and AI integrations that make your product stand out.',
  },
  {
    icon: 'Smartphone',
    title: 'Responsive UI Engineering',
    description:
      'Beautiful, accessible interfaces that feel flawless on every device, from mobile to 4K desktops.',
  },
];

export const stats = [
  { value: '10+', label: 'Projects Completed' },
  { value: '5+', label: 'Technologies Mastered' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '24/7', label: 'Communication' },
];

export const socials = {
  github: 'https://github.com/SumanKhan18',
  email: 'mailto:sumankhan2909@gmail.com',
  emailPlain: 'sumankhan2909@gmail.com',
  whatsapp: 'https://wa.me/918942938405',
  whatsappPlain: '+91 89429 38405',
  location: 'Joypur, Bankura, West Bengal, India',
};
