"use client";
import React, { useState, useEffect, useRef } from "react";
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
} from "lucide-react";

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
  const [cursorVariant, setCursorVariant] = useState("default");
  const [scrollY, setScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [particles, setParticles] = useState<PartType[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: any) =>
      setMousePosition({ x: e.clientX, y: e.clientY });
    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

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
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animationFrameId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        if (typeof p.x !== "number" || typeof p.y !== "number") return;
        p.x += p.speedX ?? 0;
        p.y += p.speedY ?? 0;
        if (p.x < 0 || p.x > canvas.width) p.speedX = (p.speedX ?? 0) * -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY = (p.speedY ?? 0) * -1;

        const dx = mousePosition.x - p.x;
        const dy = mousePosition.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
          ctx.strokeStyle = `rgba(168,85,247,${1 - dist / 150})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mousePosition.x, mousePosition.y);
          ctx.stroke();
        }

        ctx.fillStyle = "rgba(168,85,247,0.6)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size ?? 1, 0, Math.PI * 2);
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, [particles, mousePosition]);

  const skills = [
    {
      name: "Frontend Development",
      icon: Code2,
      level: 95,
      color: "from-violet-500 via-purple-500 to-fuchsia-500",
      items: ["React", "Next.js", "TypeScript", "Tailwind", "Redux", "Zustand"],
    },
    {
      name: "Backend Development",
      icon: Terminal,
      level: 92,
      color: "from-cyan-500 via-blue-500 to-indigo-500",
      items: ["Node.js", "Express.js", "Nest.js", "GraphQL", "REST APIs"],
    },
    {
      name: "Database & DevOps",
      icon: Database,
      level: 88,
      color: "from-emerald-500 via-green-500 to-teal-500",
      items: ["PostgreSQL", "MongoDB", "Prisma", "AWS", "Docker", "CI/CD"],
    },
    {
      name: "UI/UX & Design",
      icon: Palette,
      level: 85,
      color: "from-pink-500 via-rose-500 to-red-500",
      items: ["Figma", "Framer", "Animation", "Responsive Design"],
    },
  ];

  const projects = [
    {
      title: "Product Analyzer (AI-Powered)",
      desc: "AI tool that scrapes 20+ product attributes from Amazon & eBay, predicting the best platform for purchase with 94% accuracy.",
      tech: ["Next.js", "Node.js", "Python", "TensorFlow"],
      gradient: "from-violet-600 via-purple-600 to-fuchsia-600",
      icon: Brain,
      stats: { users: "10K+", accuracy: "94%" },
    },
    {
      title: "Canva Craft",
      desc: "A web-based design tool using Next.js and Fabric.js — upload, edit, and export images with filters, layers, and undo/redo features.",
      tech: ["Next.js", "Fabric.js", "Tailwind", "React"],
      gradient: "from-cyan-600 via-blue-600 to-indigo-600",
      icon: Sparkles,
      stats: { users: "5K+", stability: "99%" },
    },
    {
      title: "Real-Time Cloud Dashboard",
      desc: "Built for Wanclouds Inc. — scalable, multi-tenant cloud management system with secure APIs and optimized React frontend.",
      tech: ["React", "Next.js", "Nest.js", "AWS"],
      gradient: "from-emerald-600 via-green-600 to-teal-600",
      icon: Rocket,
      stats: { uptime: "99.9%", latency: "<70ms" },
    },
  ];

  const experiences = [
    {
      role: "Senior Full Stack Developer",
      company: "Wanclouds Inc. (Santa Clara, CA)",
      year: "2020 - Present",
      color: "violet",
    },
    {
      role: "Web & Android Developer",
      company: "Experts Vision, Islamabad",
      year: "2019 - 2020",
      color: "cyan",
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen relative overflow-hidden">
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
      />

      {/* Custom Cursor */}
      <div
        className={`fixed w-8 h-8 border-2 rounded-full pointer-events-none z-50 transition-all duration-200 ${
          cursorVariant === "hover"
            ? "scale-150 bg-purple-500/20 border-purple-400"
            : "border-purple-500/50"
        }`}
        style={{
          left: `${mousePosition.x - 16}px`,
          top: `${mousePosition.y - 16}px`,
        }}
      />

      {/* Navbar */}
      <nav
        className="fixed top-0 w-full z-40 transition-all duration-300"
        style={{
          background: scrollY > 50 ? "rgba(0,0,0,0.8)" : "transparent",
          backdropFilter: scrollY > 50 ? "blur(20px)" : "none",
          borderBottom:
            scrollY > 50 ? "1px solid rgba(139, 92, 246, 0.2)" : "none",
        }}
      >
        <div className="container mx-auto px-6 py-5 flex justify-between items-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-300" />
            <div className="relative text-2xl font-black tracking-tight bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              FAYYAZ
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative group text-sm font-medium tracking-wide"
                onMouseEnter={() => setCursorVariant("hover")}
                onMouseLeave={() => setCursorVariant("default")}
              >
                <span className="group-hover:text-purple-400 transition-colors">
                  {item}
                </span>
              </a>
            ))}
          </div>

          <button
            className="md:hidden relative z-10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative pt-20 px-6"
      >
        <div className="text-center z-10">
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Fayyaz Shah
            </span>
            <br />
            <span className="text-gray-400 text-2xl md:text-3xl">
              Senior Full Stack Developer
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
            Passionate about crafting{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-medium">
              scalable, human-centered
            </span>{" "}
            web and mobile experiences that connect technology and people.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-8">
            <a
              href="#projects"
              className="group relative px-8 py-4 rounded-full overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 transition-transform group-hover:scale-110 duration-300" />
              <span className="relative z-10 font-semibold flex items-center gap-2">
                Explore My Work <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
            <a
              href="#contact"
              className="group relative px-8 py-4 rounded-full border-2 border-purple-500/50 hover:border-purple-400 transition-all overflow-hidden"
            >
              <span className="relative z-10 font-semibold">Let’s Connect</span>
            </a>
          </div>

          <div className="flex justify-center gap-6 pt-12">
            <a href="https://github.com/" target="_blank">
              <Github className="w-6 h-6 text-gray-400 hover:text-purple-400" />
            </a>
            <a href="https://www.linkedin.com/in/fayyaz-shah" target="_blank">
              <Linkedin className="w-6 h-6 text-gray-400 hover:text-purple-400" />
            </a>
            <a href="mailto:fayyazshah6193@gmail.com">
              <Mail className="w-6 h-6 text-gray-400 hover:text-purple-400" />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-10 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-4xl mx-auto">
            I’m a dedicated developer driven by curiosity — how technology can
            connect people and make life easier. With 6+ years of hands-on
            experience, I build software that feels effortless, powerful, and
            human. My work blends logic, design, and empathy — ensuring every
            product not only functions perfectly but feels intuitive and alive.
          </p>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed mt-6 max-w-4xl mx-auto">
            At <span className="text-purple-400">Wanclouds Inc.</span>, I’ve
            engineered full-stack platforms serving thousands of users,
            optimizing systems, and mentoring developers to excellence. My goal
            is simple: to keep crafting digital experiences that make people
            pause and say, <em>“this just works beautifully.”</em>
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-32 px-6 relative">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Tech Arsenal
          </h2>
          <p className="text-lg text-gray-400">
            Tools and technologies I love mastering and
            <br /> continuously evolving with.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-gray-900/50 p-6 rounded-xl border border-purple-500/20"
              onMouseEnter={() => setCursorVariant("hover")}
              onMouseLeave={() => setCursorVariant("default")}
            >
              <div className="flex items-center gap-4 mb-4">
                <div
                  className={`p-3 rounded-lg bg-gradient-to-tr ${skill.color} text-white`}
                >
                  <skill.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold">{skill.name}</h3>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-4 mb-4 overflow-hidden">
                <div
                  className={`h-4 rounded-full bg-gradient-to-r ${skill.color}`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
              <ul className="text-gray-400 text-sm space-y-1">
                {skill.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-32 px-6 relative">
        <div className="text-center mb-20">
          {" "}
          <h2 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            {" "}
            Projects & Case Studies
          </h2>
          <p className="text-lg text-gray-400">
            A selection of projects that showcase my skills and passion for
            building impactful digital experiences.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-gray-900/50 p-6 rounded-xl border border-purple-500/20 flex flex-col justify-between"
              onMouseEnter={() => setCursorVariant("hover")}
              onMouseLeave={() => setCursorVariant("default")}
            >
              <div>
                <div
                  className={`p-3 rounded-lg bg-gradient-to-tr ${project.gradient} text-white inline-block mb-4`}
                >
                  <project.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-purple-800/50 text-purple-300 px-2 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-sm text-gray-400 flex justify-between">
                <span>Users: {project.stats.users}</span>
                <span>
                  {project.stats.accuracy
                    ? `Accuracy: ${project.stats.accuracy}`
                    : project.stats.stability
                    ? `Stability: ${project.stats.stability}`
                    : `Uptime: ${project.stats.uptime}`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      {/* Professional Journey */}
      <section id="journey" className="py-32 px-6 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Professional Journey
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              A timeline of growth, innovation, and purpose — building digital
              products that connect technology with people.
            </p>
          </div>

          <div className="space-y-16">
            {/* Wanclouds Inc */}
            <div className="group relative bg-black/40 border border-gray-800 rounded-3xl p-8 md:p-10 hover:border-purple-500/40 transition-all backdrop-blur-xl">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-3xl opacity-0 group-hover:opacity-100 blur-2xl transition-opacity" />
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-2 text-purple-300">
                  Senior Full Stack Developer
                </h3>
                <div className="flex flex-wrap items-center justify-between mb-4 text-sm text-gray-500">
                  <span>Wanclouds Inc. — Santa Clara, CA (Remote)</span>
                  <span>Sep 2020 – Present</span>
                </div>

                <ul className="space-y-3 text-gray-400 leading-relaxed list-disc list-inside">
                  <li>
                    Engineered <strong>scalable full-stack platforms</strong>{" "}
                    serving
                    <strong> 15K+ users</strong> using Next.js, Node.js, and
                    GraphQL, boosting user retention by <strong>30%</strong>.
                  </li>
                  <li>
                    Revamped frontend architecture with React Hooks, Zustand,
                    and Tailwind CSS — boosting UI responsiveness by{" "}
                    <strong>20%</strong>.
                  </li>
                  <li>
                    Built secure APIs and microservices with Nest.js and
                    PostgreSQL, reducing backend response time by{" "}
                    <strong>40%</strong>.
                  </li>
                  <li>
                    Collaborated with UI/UX teams to improve engagement and
                    reduce bounce rate by <strong>25%</strong>.
                  </li>
                  <li>
                    Integrated CI/CD pipelines with Docker and AWS, automating
                    deployments and improving delivery efficiency by{" "}
                    <strong>50%</strong>.
                  </li>
                  <li>
                    Mentored junior developers and led code reviews to maintain
                    clean architecture and code quality.
                  </li>
                  <li>
                    Designed and optimized real-time cloud dashboards for
                    infrastructure visualization and cost analytics.
                  </li>
                </ul>
              </div>
            </div>

            {/* Experts Vision */}
            <div className="group relative bg-black/40 border border-gray-800 rounded-3xl p-8 md:p-10 hover:border-cyan-500/40 transition-all backdrop-blur-xl">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/10 to-blue-600/10 rounded-3xl opacity-0 group-hover:opacity-100 blur-2xl transition-opacity" />
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-2 text-cyan-300">
                  Web & Android Developer
                </h3>
                <div className="flex flex-wrap items-center justify-between mb-4 text-sm text-gray-500">
                  <span>Experts Vision — Islamabad, Pakistan</span>
                  <span>Oct 2019 – Jun 2020</span>
                </div>

                <ul className="space-y-3 text-gray-400 leading-relaxed list-disc list-inside">
                  <li>
                    Developed an <strong>AR-based Android app</strong> using
                    ARCore for real-time eyeglass visualization, cutting order
                    time by <strong>50%</strong>.
                  </li>
                  <li>
                    Enhanced management systems with modular backend features,
                    improving workflow efficiency by <strong>30%</strong>.
                  </li>
                  <li>
                    Built cross-platform, pixel-perfect web apps with React,
                    Next.js, and Node.js, ensuring smooth UX across devices.
                  </li>
                  <li>
                    Collaborated closely with designers and backend teams to
                    deliver{" "}
                    <strong>
                      client-focused, high-performance applications
                    </strong>{" "}
                    under tight deadlines.
                  </li>
                  <li>
                    Implemented Dockerized microservices using Nest.js for
                    scalable and maintainable internal tools.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-32 px-6 bg-gradient-to-r from-purple-900 via-black to-pink-900 relative"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {" "}
            Get In Touch{" "}
          </h2>
          <p className="text-lg text-gray-400 mb-10">
            I’m always excited to connect with fellow developers, potential
            collaborators, or anyone passionate about technology. Whether you
            have a project in mind, want to chat about the latest in tech, or
            just say hello — drop me a line!
          </p>
          <a
            href="mailto:fayyazshah6193@gmail.com"
            className="inline-block px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
          >
            Get in Touch
          </a>
        </div>
      </section>

      <footer className="py-12 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Fayyaz Shah — Crafted with ❤️ and Next
      </footer>
    </div>
  );
};

export default Portfolio;
