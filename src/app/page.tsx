'use client';
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Palette,
  Database,
  Terminal,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Zap,
  Rocket,
  Brain,
  ArrowUpRight,
  Home,
  Smartphone,
  Zap as Lightning,
  GitBranch,
  Monitor,
  Smartphone as Mobile,
  User,
  Briefcase,
  MessageCircle,
} from 'lucide-react';

type PartType = {
  id: number;
  x?: number;
  y?: number;
  size?: number;
  speedX?: number;
  speedY?: number;
};

const Portfolio = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');
  const [scrollY, setScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [particles, setParticles] = useState<PartType[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: 'easeOut' },
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: 'easeOut' },
  };

  const fadeInRight = {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: 'easeOut' },
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: 'easeOut' },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const staggerItem = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: 'easeOut' },
  };

  useEffect(() => {
    const handleMouseMove = (e: any) =>
      setMousePosition({ x: e.clientX, y: e.clientY });
    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    const newParticles: PartType[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
    }));
    setParticles(newParticles);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animationFrameId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        if (typeof p.x !== 'number' || typeof p.y !== 'number') return;
        p.x += p.speedX ?? 0;
        p.y += p.speedY ?? 0;
        if (p.x < 0 || p.x > canvas.width) p.speedX = (p.speedX ?? 0) * -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY = (p.speedY ?? 0) * -1;

        const dx = mousePosition.x - p.x;
        const dy = mousePosition.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
          ctx.strokeStyle = `rgba(59, 130, 246, ${1 - dist / 150})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mousePosition.x, mousePosition.y);
          ctx.stroke();
        }

        ctx.fillStyle = 'rgba(59, 130, 246, 0.6)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size ?? 1, 0, Math.PI * 2);
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, [particles, mousePosition]);

  // Update the skills array with more vibrant and aesthetic colors
  const skills = [
    {
      name: 'Frontend Development',
      icon: Code2,
      level: 95,
      color: 'from-blue-500 via-cyan-500 to-teal-500',
      progressColor: 'from-blue-400 via-cyan-400 to-emerald-400',
      proficiency: 'Expert',
      items: [
        { name: 'React', level: 9.2, years: '6+' },
        { name: 'Next.js', level: 9.0, years: '4+' },
        { name: 'TypeScript', level: 8.8, years: '5+' },
        { name: 'React Query', level: 8.5, years: '3+' },
        { name: 'Tailwind CSS', level: 9.0, years: '4+' },
        { name: 'Redux Toolkit', level: 8.7, years: '5+' },
      ],
    },
    {
      name: 'Backend Development',
      icon: Terminal,
      level: 92,
      color: 'from-emerald-500 via-green-500 to-lime-500',
      progressColor: 'from-emerald-400 via-green-400 to-lime-400',
      proficiency: 'Expert',
      items: [
        { name: 'Node.js', level: 9.1, years: '6+' },
        { name: 'Express.js', level: 9.0, years: '5+' },
        { name: 'Nest.js', level: 8.8, years: '4+' },
        { name: 'GraphQL', level: 8.5, years: '3+' },
        { name: 'REST APIs', level: 9.2, years: '6+' },
        { name: 'JWT Auth', level: 8.7, years: '4+' },
      ],
    },
    {
      name: 'Mobile Development',
      icon: Smartphone,
      level: 88,
      color: 'from-purple-500 via-pink-500 to-rose-500',
      progressColor: 'from-purple-400 via-pink-400 to-rose-400',
      proficiency: 'Advanced',
      items: [
        { name: 'React Native', level: 8.8, years: '4+' },
        { name: 'Expo', level: 8.5, years: '3+' },
        { name: 'iOS Development', level: 7.5, years: '2+' },
        { name: 'Android Development', level: 7.8, years: '2+' },
        { name: 'Firebase', level: 8.0, years: '3+' },
        { name: 'Push Notifications', level: 8.2, years: '3+' },
      ],
    },
    {
      name: 'Database & Cloud',
      icon: Database,
      level: 90,
      color: 'from-orange-500 via-amber-500 to-yellow-500',
      progressColor: 'from-orange-400 via-amber-400 to-yellow-400',
      proficiency: 'Expert',
      items: [
        { name: 'PostgreSQL', level: 8.8, years: '5+' },
        { name: 'MongoDB', level: 8.5, years: '4+' },
        { name: 'Prisma', level: 8.7, years: '3+' },
        { name: 'AWS', level: 8.3, years: '4+' },
        { name: 'Docker', level: 8.5, years: '4+' },
        { name: 'Vercel', level: 8.8, years: '3+' },
      ],
    },
    {
      name: 'DevOps & Tools',
      icon: GitBranch,
      level: 85,
      color: 'from-slate-500 via-gray-500 to-zinc-500',
      progressColor: 'from-slate-400 via-gray-400 to-zinc-400',
      proficiency: 'Advanced',
      items: [
        { name: 'Git & GitHub', level: 9.0, years: '6+' },
        { name: 'CI/CD', level: 8.2, years: '3+' },
        { name: 'Jest & Testing', level: 8.0, years: '4+' },
        { name: 'Webpack & Vite', level: 7.8, years: '3+' },
        { name: 'ESLint & Prettier', level: 8.5, years: '5+' },
        { name: 'Postman', level: 8.8, years: '5+' },
      ],
    },
    {
      name: 'UI/UX & Design',
      icon: Palette,
      level: 87,
      color: 'from-pink-500 via-rose-500 to-red-500',
      progressColor: 'from-pink-400 via-rose-400 to-red-400',
      proficiency: 'Advanced',
      items: [
        { name: 'Figma', level: 8.5, years: '4+' },
        { name: 'Framer', level: 8.0, years: '2+' },
        { name: 'Responsive Design', level: 9.2, years: '6+' },
        { name: 'CSS Animations', level: 8.3, years: '4+' },
        { name: 'Material-UI', level: 8.0, years: '3+' },
        { name: 'Accessibility', level: 8.2, years: '3+' },
      ],
    },
  ];

  const projects = [
    {
      title: 'Haazir - Home Services Platform',
      desc: 'On-demand home services app connecting users with verified professionals for electrician, plumbing, cleaning, and appliance repair services. Features real-time tracking and location-based matching.',
      tech: [
        'React Native',
        'Node.js',
        'MongoDB',
        'Google Maps API',
        'Payment Gateway',
      ],
      gradient: 'from-indigo-600 via-purple-600 to-pink-600',
      icon: Home,
      stats: { users: '10K+', rating: '4.5★' },
      links: {
        playstore:
          'https://play.google.com/store/apps/details?id=com.haazir.app&hl=en',
        website: 'https://haazir.app/',
      },
    },
    {
      title: 'Product Analyzer (AI-Powered)',
      desc: 'Advanced AI-powered e-commerce platform that analyzes 20+ product attributes across Amazon & eBay. Uses machine learning algorithms to predict optimal purchase platforms with 94% accuracy.',
      tech: ['Next.js', 'Node.js', 'Python', 'TensorFlow', 'Scrapy', 'Redis'],
      gradient: 'from-blue-600 via-cyan-600 to-teal-600',
      icon: Brain,
      stats: { users: '10K+', accuracy: '94%' },
    },
    {
      title: 'Canva Craft',
      desc: 'Professional web-based design studio built with Next.js and Fabric.js. Offers comprehensive image editing capabilities including advanced filters, layer management, text styling, and shape tools. Features real-time collaboration and export in multiple formats (PNG, JPG, SVG).',
      tech: [
        'Next.js',
        'Fabric.js',
        'Tailwind',
        'React',
        'Canvas API',
        'Cloudinary',
      ],
      gradient: 'from-slate-600 via-gray-600 to-zinc-600',
      icon: Sparkles,
      stats: { users: '5K+', stability: '99%' },
    },
    {
      title: 'Real-Time Cloud Dashboard',
      desc: 'Built for Wanclouds Inc. scalable, multi-tenant cloud management system with secure APIs and optimized React frontend.',
      tech: ['React', 'Next.js', 'Nest.js', 'AWS'],
      gradient: 'from-emerald-600 via-green-600 to-lime-600',
      icon: Rocket,
      stats: { uptime: '99.9%', latency: '<70ms' },
    },
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen relative overflow-hidden">
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
      />

      {/* Custom Cursor */}
      <motion.div
        className={`fixed w-8 h-8 border-2 rounded-full pointer-events-none z-50 transition-all duration-200 ${
          cursorVariant === 'hover'
            ? 'scale-150 bg-blue-500/20 border-blue-400'
            : 'border-blue-500/50'
        }`}
        style={{
          left: `${mousePosition.x - 16}px`,
          top: `${mousePosition.y - 16}px`,
        }}
        animate={{
          scale: cursorVariant === 'hover' ? 1.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />

      {/* Navbar */}
      <motion.nav
        className="fixed top-0 w-full z-40 transition-all duration-300"
        style={{
          background: scrollY > 50 ? 'rgba(15, 23, 42, 0.8)' : 'transparent',
          backdropFilter: scrollY > 50 ? 'blur(20px)' : 'none',
          borderBottom:
            scrollY > 50 ? '1px solid rgba(59, 130, 246, 0.2)' : 'none',
        }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="container mx-auto px-6 py-5 flex justify-between items-center">
          <motion.div
            className="relative group"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-300" />
            <div className="relative text-2xl font-black tracking-tight bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              FAYYAZ
            </div>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map(
              (item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="relative group text-sm font-medium tracking-wide"
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  <span className="group-hover:text-blue-400 transition-colors">
                    {item}
                  </span>
                </motion.a>
              )
            )}
          </div>

          <motion.button
            className="md:hidden relative z-10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ rotate: isMenuOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.div>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className={`md:hidden fixed top-0 left-0 w-full h-screen bg-slate-950/95 backdrop-blur-xl z-30 ${
            isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          initial={{ x: '-100%' }}
          animate={{ x: isMenuOpen ? 0 : '-100%' }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          {/* Close Button */}
          <motion.button
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors z-40"
            onClick={() => setIsMenuOpen(false)}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <X className="w-6 h-6 text-gray-300 hover:text-white" />
          </motion.button>

          {/* Menu Content */}
          <div className="flex flex-col items-center justify-center h-full space-y-6 px-6">
            {/* Logo */}
            <motion.div
              className="mb-8"
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-3xl font-black tracking-tight bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                FAYYAZ
              </div>
            </motion.div>

            {/* Menu Items */}
            {[
              { name: 'Home', icon: Home, href: '#home' },
              { name: 'About', icon: User, href: '#about' },
              { name: 'Skills', icon: Code2, href: '#skills' },
              { name: 'Projects', icon: Briefcase, href: '#projects' },
              { name: 'Contact', icon: MessageCircle, href: '#contact' },
            ].map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="group flex items-center gap-4 w-full max-w-xs px-6 py-4 rounded-xl bg-slate-800/30 hover:bg-slate-700/50 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  x: 10,
                  boxShadow: '0 10px 25px rgba(59, 130, 246, 0.1)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="p-2 rounded-lg bg-blue-500/20 group-hover:bg-blue-500/30 transition-colors"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <item.icon className="w-5 h-5 text-blue-400 group-hover:text-blue-300" />
                </motion.div>
                <span className="text-xl font-semibold text-gray-300 group-hover:text-white transition-colors">
                  {item.name}
                </span>
                <motion.div
                  className="ml-auto"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1, x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowUpRight className="w-4 h-4 text-blue-400" />
                </motion.div>
              </motion.a>
            ))}

            {/* Social Links */}
            <motion.div
              className="flex gap-4 pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <motion.a
                href="https://github.com/"
                target="_blank"
                className="p-3 rounded-full bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-gray-600 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github className="w-6 h-6 text-gray-400 hover:text-white transition-colors" />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/fayyaz-shah"
                target="_blank"
                className="p-3 rounded-full bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Linkedin className="w-6 h-6 text-gray-400 hover:text-blue-400 transition-colors" />
              </motion.a>
              <motion.a
                href="mailto:fayyazshah6193@gmail.com"
                className="p-3 rounded-full bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-red-500/50 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Mail className="w-6 h-6 text-gray-400 hover:text-red-400 transition-colors" />
              </motion.a>
            </motion.div>

            {/* Contact CTA */}
            <motion.div
              className="pt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <motion.a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-4 h-4" />
                Let's Connect
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </motion.nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative pt-20 px-6"
      >
        <motion.div
          className="text-center z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-5xl md:text-6xl lg:text-8xl font-black mb-6 leading-tight"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.span
              className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ backgroundSize: '200% 200%' }}
            >
              Fayyaz Shah
            </motion.span>
            <br />
            <motion.span
              className="text-gray-400 text-2xl md:text-3xl"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            >
              Senior Full Stack Developer
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          >
            Passionate about crafting{' '}
            <motion.span
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 font-medium"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ backgroundSize: '200% 200%' }}
            >
              scalable, human-centered
            </motion.span>{' '}
            web and mobile experiences that connect technology and people.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-4 pt-8"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9, ease: 'easeOut' }}
          >
            <motion.a
              href="#projects"
              className="group relative px-8 py-4 rounded-full overflow-hidden"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 transition-transform group-hover:scale-110 duration-300"
                whileHover={{ scale: 1.1 }}
              />
              <span className="relative z-10 font-semibold flex items-center gap-2">
                Explore My Work <ArrowUpRight className="w-4 h-4" />
              </span>
            </motion.a>
            <motion.a
              href="#contact"
              className="group relative px-8 py-4 rounded-full border-2 border-blue-500/50 hover:border-blue-400 transition-all overflow-hidden"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 font-semibold">Let's Connect</span>
            </motion.a>
          </motion.div>

          <motion.div
            className="flex justify-center gap-6 pt-12"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
          >
            <motion.a
              href="https://github.com/"
              target="_blank"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Github className="w-6 h-6 text-gray-400 hover:text-blue-400" />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/fayyaz-shah"
              target="_blank"
              whileHover={{ scale: 1.2, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Linkedin className="w-6 h-6 text-gray-400 hover:text-blue-400" />
            </motion.a>
            <motion.a
              href="mailto:fayyazshah6193@gmail.com"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Mail className="w-6 h-6 text-gray-400 hover:text-blue-400" />
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative">
        <motion.div
          className="max-w-5xl mx-auto text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-6xl font-black mb-10 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            About Me
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-4xl mx-auto"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            I'm a dedicated developer driven by curiosity how technology can
            connect people and make life easier. With 6+ years of hands-on
            experience, I build software that feels effortless, powerful, and
            human. My work blends logic, design, and empathy, ensuring every
            product not only functions perfectly but feels intuitive and alive.
          </motion.p>
          <motion.p
            className="text-lg md:text-xl text-gray-400 leading-relaxed mt-6 max-w-4xl mx-auto"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            At <span className="text-blue-400">Wanclouds Inc.</span>, I've
            engineered full-stack platforms serving thousands of users,
            optimizing systems, and mentoring developers to excellence. My goal
            is simple: to keep crafting digital experiences that make people
            pause and say, <em>"this just works beautifully."</em>
          </motion.p>
        </motion.div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-32 px-6 relative">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Technology Suite
          </motion.h2>
          <motion.p
            className="text-lg text-gray-400"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Tools and technologies I love mastering and
            <br /> continuously evolving with.
          </motion.p>
        </motion.div>
        <motion.div
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="bg-slate-900/50 p-6 rounded-xl border border-blue-500/20 group hover:border-blue-400/40 transition-all duration-300 h-full"
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
              variants={staggerItem}
              whileHover={{
                scale: 1.02,
                y: -5,
                boxShadow: '0 20px 40px rgba(59, 130, 246, 0.1)',
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <motion.div
                className="flex items-center justify-between mb-6"
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4">
                  <motion.div
                    className={`p-3 rounded-lg bg-gradient-to-tr ${skill.color} text-white`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <skill.icon className="w-6 h-6" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-semibold">{skill.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm text-gray-400">
                        Proficiency:
                      </span>
                      <motion.span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          skill.proficiency === 'Expert'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-blue-500/20 text-blue-400'
                        }`}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        {skill.proficiency}
                      </motion.span>
                    </div>
                  </div>
                </div>
                <motion.div
                  className="text-right"
                  initial={{ x: 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-2xl font-bold text-blue-400">
                    {skill.level}%
                  </div>
                  <div className="text-sm text-gray-400">Overall</div>
                </motion.div>
              </motion.div>

              <motion.div
                className="space-y-3"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
              >
                {skill.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.name}
                    className="group/item"
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.4 + index * 0.1 + itemIndex * 0.05,
                    }}
                    viewport={{ once: true }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-300 font-medium text-sm">
                          {item.name}
                        </span>
                        <span className="text-xs text-gray-500">
                          ({item.years})
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <motion.span
                          className="text-sm font-semibold text-blue-400"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          transition={{
                            duration: 0.3,
                            delay: 0.5 + index * 0.1 + itemIndex * 0.05,
                          }}
                          viewport={{ once: true }}
                        >
                          {item.level}/10
                        </motion.span>
                        <div className="flex">
                          {[...Array(10)].map((_, starIndex) => (
                            <motion.div
                              key={starIndex}
                              className={`w-1.5 h-1.5 rounded-full mx-0.5 ${
                                starIndex < Math.floor(item.level)
                                  ? 'bg-yellow-400'
                                  : starIndex < item.level
                                  ? 'bg-yellow-400/50'
                                  : 'bg-gray-600'
                              }`}
                              initial={{ scale: 0 }}
                              whileInView={{ scale: 1 }}
                              transition={{
                                duration: 0.2,
                                delay:
                                  0.6 +
                                  index * 0.1 +
                                  itemIndex * 0.05 +
                                  starIndex * 0.02,
                              }}
                              viewport={{ once: true }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden relative">
                      {/* Background glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-slate-700/30 to-slate-600/30 rounded-full" />

                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r ${skill.progressColor} relative overflow-hidden`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.level * 10}%` }}
                        transition={{
                          duration: 1.2,
                          delay: 0.7 + index * 0.1 + itemIndex * 0.05,
                          ease: 'easeOut',
                        }}
                        viewport={{ once: true }}
                      >
                        {/* Animated shimmer effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full"
                          animate={{
                            x: ['-100%', '100%'],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'linear',
                            delay: 1.5 + index * 0.1 + itemIndex * 0.05,
                          }}
                        />

                        {/* Pulsing glow effect */}
                        <motion.div
                          className="absolute inset-0 rounded-full"
                          animate={{
                            boxShadow: [
                              '0 0 0px rgba(59, 130, 246, 0)',
                              '0 0 8px rgba(59, 130, 246, 0.3)',
                              '0 0 0px rgba(59, 130, 246, 0)',
                            ],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 2 + index * 0.1 + itemIndex * 0.05,
                          }}
                        />
                      </motion.div>

                      {/* Progress percentage indicator */}
                      <motion.div
                        className="absolute -top-6 right-0 text-xs font-semibold text-gray-400"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.5,
                          delay: 1.5 + index * 0.1 + itemIndex * 0.05,
                        }}
                        viewport={{ once: true }}
                      >
                        {item.level}/10
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-32 px-6 relative">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Projects & Case Studies
          </motion.h2>
          <motion.p
            className="text-lg text-gray-400"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            A selection of projects that showcase my skills and passion for
            building impactful digital experiences.
          </motion.p>
        </motion.div>
        <motion.div
          className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="bg-slate-900/50 p-6 rounded-xl border border-blue-500/20 flex flex-col justify-between"
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
              variants={staggerItem}
              whileHover={{
                scale: 1.05,
                y: -10,
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div>
                <motion.div
                  className={`p-3 rounded-lg bg-gradient-to-tr ${project.gradient} text-white inline-block mb-4`}
                  whileHover={{
                    rotate: [0, -10, 10, -10, 0],
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <project.icon className="w-6 h-6" />
                </motion.div>
                <motion.h3
                  className="text-2xl font-semibold mb-2"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {project.title}
                </motion.h3>
                <motion.p
                  className="text-gray-400 mb-4"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {project.desc}
                </motion.p>
                <motion.div
                  className="flex flex-wrap gap-2 mb-4"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {project.tech.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      className="text-xs bg-blue-800/50 text-blue-300 px-2 py-1 rounded-full"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.3 + index * 0.1 + techIndex * 0.05,
                        type: 'spring',
                        stiffness: 200,
                      }}
                      viewport={{ once: true }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
              <div className="flex flex-col gap-3">
                <motion.div
                  className="text-sm text-gray-400 flex justify-between"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <span>Users: {project.stats.users}</span>
                  <span>
                    {project.stats.accuracy
                      ? `Accuracy: ${project.stats.accuracy}`
                      : project.stats.stability
                      ? `Stability: ${project.stats.stability}`
                      : project.stats.rating
                      ? `Rating: ${project.stats.rating}`
                      : `Uptime: ${project.stats.uptime}`}
                  </span>
                </motion.div>

                {/* Add links section for projects with links */}
                {project.links && (
                  <motion.div
                    className="flex gap-3"
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.a
                      href={project.links.playstore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-green-600/20 text-green-400 rounded-lg hover:bg-green-600/30 transition-colors text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Play Store
                    </motion.a>
                    <motion.a
                      href={project.links.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 transition-colors text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Website
                    </motion.a>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Experience */}
      <section id="journey" className="py-32 px-6 relative">
        <motion.div
          className="container mx-auto max-w-6xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="text-center mb-20"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Professional Journey
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              A timeline of growth, innovation, and purpose, building digital
              products that connect technology with people.
            </p>
          </motion.div>

          <motion.div
            className="space-y-16"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {/* Wanclouds Inc */}
            <motion.div
              className="group relative bg-slate-900/40 border border-slate-700 rounded-3xl p-8 md:p-10 hover:border-blue-500/40 transition-all backdrop-blur-xl"
              variants={staggerItem}
              whileHover={{
                scale: 1.02,
                boxShadow: '0 25px 50px rgba(59, 130, 246, 0.1)',
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 rounded-3xl opacity-0 group-hover:opacity-100 blur-2xl transition-opacity"
                initial={{ scale: 0.8, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <div className="relative z-10">
                <motion.h3
                  className="text-2xl md:text-3xl font-bold mb-2 text-blue-300"
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  Senior Full Stack Developer
                </motion.h3>
                <motion.div
                  className="flex flex-wrap items-center justify-between mb-4 text-sm text-gray-500"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <span>Wanclouds Inc. ~ Santa Clara, CA (Remote)</span>
                  <span>Sep 2020 – Present</span>
                </motion.div>

                <motion.ul
                  className="space-y-3 text-gray-400 leading-relaxed list-disc list-inside"
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  {[
                    'Engineered scalable full-stack platforms serving 15K+ users using Next.js, Node.js, and GraphQL, boosting user retention by 30%.',
                    'Revamped frontend architecture with React Hooks, Zustand, and Tailwind CSS, boosting UI responsiveness by 20%.',
                    'Built secure APIs and microservices with Nest.js and PostgreSQL, reducing backend response time by 40%.',
                    'Collaborated with UI/UX teams to improve engagement and reduce bounce rate by 25%.',
                    'Integrated CI/CD pipelines with Docker and AWS, automating deployments and improving delivery efficiency by 50%.',
                    'Mentored junior developers and led code reviews to maintain clean architecture and code quality.',
                    'Designed and optimized real-time cloud dashboards for infrastructure visualization and cost analytics.',
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                      viewport={{ once: true }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.div>

            {/* Experts Vision */}
            <motion.div
              className="group relative bg-slate-900/40 border border-slate-700 rounded-3xl p-8 md:p-10 hover:border-cyan-500/40 transition-all backdrop-blur-xl"
              variants={staggerItem}
              whileHover={{
                scale: 1.02,
                boxShadow: '0 25px 50px rgba(6, 182, 212, 0.1)',
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-600/10 to-blue-600/10 rounded-3xl opacity-0 group-hover:opacity-100 blur-2xl transition-opacity"
                initial={{ scale: 0.8, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <div className="relative z-10">
                <motion.h3
                  className="text-2xl md:text-3xl font-bold mb-2 text-cyan-300"
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  Web & Android Developer
                </motion.h3>
                <motion.div
                  className="flex flex-wrap items-center justify-between mb-4 text-sm text-gray-500"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <span>Experts Vision ~ Islamabad, Pakistan</span>
                  <span>Oct 2019 – Jun 2020</span>
                </motion.div>

                <motion.ul
                  className="space-y-3 text-gray-400 leading-relaxed list-disc list-inside"
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  {[
                    'Developed an AR-based Android app using ARCore for real-time eyeglass visualization, cutting order time by 50%.',
                    'Enhanced management systems with modular backend features, improving workflow efficiency by 30%.',
                    'Built cross-platform, pixel-perfect web apps with React, Next.js, and Node.js, ensuring smooth UX across devices.',
                    'Collaborated closely with designers and backend teams to deliver client-focused, high-performance applications under tight deadlines.',
                    'Implemented Dockerized microservices using Nest.js for scalable and maintainable internal tools.',
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                      viewport={{ once: true }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <motion.section
        id="contact"
        className="py-32 px-6 bg-gradient-to-r from-blue-900 via-slate-950 to-cyan-900 relative"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 200 }}
            viewport={{ once: true }}
          >
            Get In Touch
          </motion.h2>
          <motion.p
            className="text-lg text-gray-400 mb-10"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            I'm always excited to connect with fellow developers, potential
            collaborators, or anyone passionate about technology. Whether you
            have a project in mind, want to chat about the latest in tech, or
            just say hello, drop me a line!
          </motion.p>
          <motion.a
            href="mailto:fayyazshah6193@gmail.com"
            className="inline-block px-10 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full text-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all"
            whileHover={{
              scale: 1.05,
              y: -2,
              boxShadow: '0 20px 40px rgba(59, 130, 246, 0.3)',
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </motion.section>

      <motion.footer
        className="py-12 text-center text-gray-500 text-sm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        © {new Date().getFullYear()} Fayyaz Shah
      </motion.footer>
    </div>
  );
};

export default Portfolio;
