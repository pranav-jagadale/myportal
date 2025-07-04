'use client';

import { useState, useEffect, useRef } from 'react';
import './animations.css';

// Particle Animation Component
const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle class
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = document.documentElement.classList.contains('dark')
          ? 'rgba(255, 255, 255, 0.1)'
          : 'rgba(0, 0, 0, 0.1)';
        ctx.fill();
      }
    }

    // Mouse position
    let mouseX = 0;
    let mouseY = 0;

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Create particles
    const particles: Particle[] = [];
    const particleCount = 80;

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Draw connections between particles
      particles.forEach((particle, i) => {
        particles.slice(i + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = document.documentElement.classList.contains('dark')
              ? `rgba(255, 255, 255, ${0.15 * (1 - distance / 120)})`
              : `rgba(0, 0, 0, ${0.15 * (1 - distance / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });

        // Draw connections to mouse cursor
        if (mouseX && mouseY) {
          const dx = particle.x - mouseX;
          const dy = particle.y - mouseY;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.strokeStyle = document.documentElement.classList.contains('dark')
              ? `rgba(59, 130, 246, ${0.3 * (1 - distance / 150)})`
              : `rgba(59, 130, 246, ${0.3 * (1 - distance / 150)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      // Draw mouse cursor effect
      if (mouseX && mouseY) {
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 3, 0, Math.PI * 2);
        ctx.fillStyle = document.documentElement.classList.contains('dark')
          ? 'rgba(59, 130, 246, 0.3)'
          : 'rgba(59, 130, 246, 0.3)';
        ctx.fill();
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
};

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    // Check for saved theme preference or default to dark mode
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setDarkMode(savedTheme === 'dark');
    } else {
      // Default to dark mode if no preference is saved
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    // Update localStorage and document class when theme changes
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white transition-all duration-500 relative overflow-hidden" style={{fontFamily: 'Arial, sans-serif'}}>
      {/* Particle Background */}
      <ParticleBackground />

      {/* Navigation Bar */}
      <nav className="bg-white dark:bg-gray-900 shadow-sm py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">

              <div className="text-2xl font-bold text-gray-800 dark:text-white">
                <p className="text-sm font-light text-gray-400 tracking-[0.3em] uppercase">
                  Pranav Jagadale
                </p>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 font-medium">Home</a>
              <a href="#about" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 font-medium">About</a>
              <a href="#skills" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 font-medium">Expertise</a>
              <a href="#certifications" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 font-medium">Certifications</a>
              <a href="#projects" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 font-medium">Projects</a>
              <a href="#education" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 font-medium">Education</a>
              <a href="#contact" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 font-medium">Contact</a>

              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Rolls-Royce Style */}
      <section id="home" className="h-screen flex items-center justify-center bg-transparent relative z-10 overflow-hidden">
        {/* Cinematic Background Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 z-5"></div>

        <div className="max-w-8xl mx-auto px-8 w-full relative z-10">
          {/* Premium Header */}
          <div className="text-center mb-16">
            <div className="space-y-2 mb-8">
              <p className="text-sm font-light text-gray-400 tracking-[0.3em] uppercase">
                PORTFOLIO PRESENTS
              </p>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
            </div>
          </div>

          {/* Main Content */}
          <div className="text-center space-y-12">
            {/* Primary Headline */}
            <div className="space-y-6">
              <h1 className="text-8xl lg:text-9xl font-thin text-white tracking-tight leading-none">
                PRANAV
              </h1>
              <div className="w-32 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto"></div>
              <h2 className="text-4xl lg:text-5xl font-extralight text-gray-300 tracking-[0.1em]">
                JAGADALE
              </h2>
            </div>

            {/* Subtitle */}
            <div className="space-y-4">
              <p className="text-xl font-light text-gray-400 tracking-[0.2em] uppercase">
                Java Full Stack Developer
              </p>
              <p className="text-lg font-light text-gray-500 max-w-2xl mx-auto leading-relaxed">
                Crafting exceptional digital experiences through innovative technology solutions
              </p>
            </div>

            {/* Premium CTA */}
            <div className="pt-8">
              <a
                href="mailto:pranavajagadale3710@gmail.com"
                className="group inline-block"
              >
                <div className="relative px-12 py-4 border border-white/30 hover:border-white/60 transition-all duration-700 overflow-hidden">
                  <span className="relative z-10 text-white font-light tracking-[0.2em] uppercase text-sm group-hover:text-black transition-colors duration-700">
                    Discover More
                  </span>
                  <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                </div>
              </a>
            </div>

            {/* Luxury Stats */}
            <div className="pt-16 grid grid-cols-3 gap-12 max-w-2xl mx-auto">
              <div className="text-center space-y-2">
                <div className="text-3xl font-thin text-white"></div>
                <div className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">FRESHER</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-3xl font-thin text-white"></div>
                <div className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">Projects Delivered</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-3xl font-thin text-white"></div>
                <div className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">Technologies Mastered</div>
              </div>
            </div>
          </div>

          {/* Elegant Scroll Indicator */}
          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-px h-16 bg-gradient-to-b from-transparent via-gray-400 to-transparent"></div>
              <div className="w-6 h-10 border border-gray-400 rounded-full flex justify-center">
                <div className="w-px h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
              </div>
              <p className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">Scroll</p>
            </div>
          </div>
        </div>

        {/* Floating Tech Elements - Minimalist */}
        <div className="absolute top-1/4 left-12 opacity-30">
          <div className="w-16 h-16 border border-white/20 flex items-center justify-center backdrop-blur-sm">
            <span className="text-white text-xs font-light tracking-wider">JAVA</span>
          </div>
        </div>
        <div className="absolute top-1/3 right-12 opacity-30">
          <div className="w-16 h-16 border border-white/20 flex items-center justify-center backdrop-blur-sm">
            <span className="text-white text-xs font-light tracking-wider">REACT</span>
          </div>
        </div>
        <div className="absolute bottom-1/3 left-16 opacity-30">
          <div className="w-16 h-16 border border-white/20 flex items-center justify-center backdrop-blur-sm">
            <span className="text-white text-xs font-light tracking-wider">NODE</span>
          </div>
        </div>
        <div className="absolute bottom-1/4 right-16 opacity-30">
          <div className="w-16 h-16 border border-white/20 flex items-center justify-center backdrop-blur-sm">
            <span className="text-white text-xs font-light tracking-wider">CLOUD</span>
          </div>
          
    
        </div>
      </section>

      {/* Premium Showcase Section - Rolls-Royce Style */}
      <section className="h-screen flex items-center justify-center bg-black relative z-10">
        <div className="max-w-6xl mx-auto px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-sm font-light text-gray-400 tracking-[0.3em] uppercase">
                  PORTFOLIO PRESENTS
                </p>
                <h2 className="text-6xl lg:text-7xl font-thin text-white leading-tight">
                  VOICE OF THE
                </h2>
                <h2 className="text-6xl lg:text-7xl font-thin text-white leading-tight">
                  DEVELOPER
                </h2>
                <div className="w-24 h-px bg-white mt-6"></div>
              </div>

              <p className="text-lg font-light text-gray-400 leading-relaxed max-w-lg">
                Every line of code tells a story. Every solution crafted with precision,
                passion, and an unwavering commitment to excellence.
              </p>

              <div className="pt-6">
                <a
                  href="#projects"
                  className="group inline-block"
                >
                  <div className="relative px-8 py-3 border border-white/30 hover:border-white/60 transition-all duration-700 overflow-hidden">
                    <span className="relative z-10 text-white font-light tracking-[0.2em] uppercase text-sm group-hover:text-black transition-colors duration-700">
                      Explore Work
                    </span>
                    <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Content - Premium Visual */}
            <div className="flex justify-center">
              <div className="relative w-96 h-96">
                {/* Elegant frame */}
                <div className="absolute inset-0 border border-white/20"></div>
                <div className="absolute inset-4 border border-white/10"></div>

                {/* Content */}
                <div className="absolute inset-8 flex flex-col justify-center items-center text-center space-y-6">
                  <div className="w-24 h-24 border border-white/30 flex items-center justify-center">
                    <span className="text-white text-2xl font-thin">JAVA</span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-white font-light tracking-[0.1em]">FULL STACK</p>
                    <p className="text-gray-400 text-sm font-light tracking-[0.2em]">ARCHITECT</p>
                  </div>
                  <div className="w-16 h-px bg-white/30"></div>
                  <p className="text-xs text-gray-500 font-light tracking-[0.2em] uppercase">
                    Crafting Digital Excellence
                  </p>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-l border-t border-white/40"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-r border-t border-white/40"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-l border-b border-white/40"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-white/40"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Premium Style */}
      <section id="about" className="min-h-screen flex items-center justify-center bg-black relative z-10">
        <div className="max-w-7xl mx-auto px-8 w-full">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="space-y-4">
              <p className="text-sm font-light text-gray-400 tracking-[0.3em] uppercase">
                THE CRAFTSMAN
              </p>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
              <h2 className="text-6xl lg:text-7xl font-thin text-white tracking-tight">
                ABOUT
              </h2>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left Content */}
            <div className="space-y-12">
              <div className="space-y-6">
                <h3 className="text-3xl font-thin text-white tracking-wide">
                  Crafting Digital Excellence
                </h3>
                <div className="w-24 h-px bg-white"></div>
                <p className="text-lg font-light text-gray-400 leading-relaxed">
                  A Java Full Stack Developer dedicated to creating exceptional digital experiences.
                  Specializing in robust backend architectures and elegant frontend solutions,
                  I transform complex challenges into seamless, user-centric applications.
                </p>
                <p className="text-lg font-light text-gray-400 leading-relaxed">
                  Every project is an opportunity to push boundaries, explore innovative technologies,
                  and deliver solutions that exceed expectations.
                </p>
              </div>

              {/* Premium Info Grid */}
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <p className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">Name</p>
                  <p className="text-white font-light">Pranav Santosh Jagadale</p>
                </div>
                <div className="space-y-3">
                  <p className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">Location</p>
                  <p className="text-white font-light">Maharashtra, India</p>
                </div>
                <div className="space-y-3">
                  <p className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">Email</p>
                  <a href="mailto:pranavajagadale3710@gmail.com" className="text-white font-light hover:text-gray-300 transition-colors">
                    pranavajagadale3710@gmail.com
                  </a>
                </div>
                <div className="space-y-3">
                  <p className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">Specialization</p>
                  <p className="text-white font-light">Full Stack Development</p>
                </div>
              </div>

              {/* Premium CTA */}
              <div className="pt-8">
                <a
                  href="mailto:pranavajagadale3710@gmail.com"
                  className="group inline-block"
                >
                  <div className="relative px-8 py-3 border border-white/30 hover:border-white/60 transition-all duration-700 overflow-hidden">
                    <span className="relative z-10 text-white font-light tracking-[0.2em] uppercase text-sm group-hover:text-black transition-colors duration-700">
                      Connect
                    </span>
                    <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Content - Premium Visual */}
            <div className="flex justify-center">
              <div className="relative w-96 h-96">
                {/* Main frame */}
                <div className="absolute inset-0 border border-white/20"></div>

                {/* Inner content */}
                <div className="absolute inset-8 flex flex-col justify-center space-y-8">
                  {/* Tech stack display */}
                  <div className="space-y-6">
                    <div className="text-center">
                      <p className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase mb-4">Core Technologies</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 border border-white/10">
                        <p className="text-white font-light text-sm">JAVA</p>
                        <p className="text-gray-500 text-xs mt-1">Backend</p>
                      </div>
                      <div className="text-center p-4 border border-white/10">
                        <p className="text-white font-light text-sm">REACT</p>
                        <p className="text-gray-500 text-xs mt-1">Frontend</p>
                      </div>
                      <div className="text-center p-4 border border-white/10">
                        <p className="text-white font-light text-sm">NODE</p>
                        <p className="text-gray-500 text-xs mt-1">Runtime</p>
                      </div>
                      <div className="text-center p-4 border border-white/10">
                        <p className="text-white font-light text-sm">CLOUD</p>
                        <p className="text-gray-500 text-xs mt-1">Infrastructure</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Elegant corner accents */}
                <div className="absolute -top-2 -left-2 w-6 h-6 border-l-2 border-t-2 border-white/40"></div>
                <div className="absolute -top-2 -right-2 w-6 h-6 border-r-2 border-t-2 border-white/40"></div>
                <div className="absolute -bottom-2 -left-2 w-6 h-6 border-l-2 border-b-2 border-white/40"></div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 border-r-2 border-b-2 border-white/40"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section - Rolls-Royce Style */}
      <section id="skills" className="min-h-screen flex items-center justify-center bg-black relative z-10">
        <div className="max-w-7xl mx-auto px-8 w-full">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="space-y-4">
              <p className="text-sm font-light text-gray-400 tracking-[0.3em] uppercase">
                TECHNICAL MASTERY
              </p>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
              <h2 className="text-6xl lg:text-7xl font-thin text-white tracking-tight">
                EXPERTISE
              </h2>
            </div>
          </div>

          {/* Skills Categories */}
          <div className="space-y-16">
            {/* Frontend Technologies */}
            <div className="space-y-8">
              <div className="text-center">
                <h3 className="text-3xl font-thin text-white tracking-wide mb-4">Frontend Technologies</h3>
                <div className="w-24 h-px bg-white mx-auto"></div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 max-w-6xl mx-auto">
                <div className="group text-center">
                  <div className="w-24 h-24 mx-auto border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                    <span className="text-white font-light text-xs tracking-wider">HTML</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-3 font-light tracking-[0.1em]">MARKUP</p>
                </div>
                <div className="group text-center">
                  <div className="w-24 h-24 mx-auto border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                    <span className="text-white font-light text-xs tracking-wider">CSS</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-3 font-light tracking-[0.1em]">STYLING</p>
                </div>
                <div className="group text-center">
                  <div className="w-24 h-24 mx-auto border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                    <span className="text-white font-light text-xs tracking-wider">JS</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-3 font-light tracking-[0.1em]">SCRIPTING</p>
                </div>
                <div className="group text-center">
                  <div className="w-24 h-24 mx-auto border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                    <span className="text-white font-light text-xs tracking-wider">REACT</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-3 font-light tracking-[0.1em]">LIBRARY</p>
                </div>
                <div className="group text-center">
                  <div className="w-24 h-24 mx-auto border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                    <span className="text-white font-light text-xs tracking-wider">REDUX</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-3 font-light tracking-[0.1em]">STATE</p>
                </div>
                <div className="group text-center">
                  <div className="w-24 h-24 mx-auto border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                    <span className="text-white font-light text-xs tracking-wider">BOOTSTRAP</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-3 font-light tracking-[0.1em]">FRAMEWORK</p>
                </div>
                <div className="group text-center">
                  <div className="w-24 h-24 mx-auto border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                    <span className="text-white font-light text-xs tracking-wider">FIGMA</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-3 font-light tracking-[0.1em]">DESIGN</p>
                </div>
              </div>
            </div>

            {/* Backend Technologies */}
            <div className="space-y-8">
              <div className="text-center">
                <h3 className="text-3xl font-thin text-white tracking-wide mb-4">Backend Technologies</h3>
                <div className="w-24 h-px bg-white mx-auto"></div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
                <div className="group text-center">
                  <div className="w-24 h-24 mx-auto border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                    <span className="text-white font-light text-xs tracking-wider">JAVA</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-3 font-light tracking-[0.1em]">CORE</p>
                </div>
                <div className="group text-center">
                  <div className="w-24 h-24 mx-auto border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                    <span className="text-white font-light text-xs tracking-wider">SPRINGBOOT</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-3 font-light tracking-[0.1em]">FRAMEWORK</p>
                </div>
                <div className="group text-center">
                  <div className="w-24 h-24 mx-auto border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                    <span className="text-white font-light text-xs tracking-wider">MYSQL</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-3 font-light tracking-[0.1em]">DATABASE</p>
                </div>
                <div className="group text-center">
                  <div className="w-24 h-24 mx-auto border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                    <span className="text-white font-light text-xs tracking-wider">HIBERNATE</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-3 font-light tracking-[0.1em]">ORM</p>
                </div>
                <div className="group text-center">
                  <div className="w-24 h-24 mx-auto border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                    <span className="text-white font-light text-xs tracking-wider">SQL</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-3 font-light tracking-[0.1em]">DATABASE</p>
                </div>
                <div className="group text-center">
                  <div className="w-24 h-24 mx-auto border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                    <span className="text-white font-light text-xs tracking-wider">MONGODB</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-3 font-light tracking-[0.1em]">NOSQL</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section - Rolls-Royce Style */}
      <section id="certifications" className="min-h-screen flex items-center justify-center bg-black relative z-10">
        <div className="max-w-6xl mx-auto px-8 w-full">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="space-y-4">
              <p className="text-sm font-light text-gray-400 tracking-[0.3em] uppercase">
                PROFESSIONAL CREDENTIALS
              </p>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
              <h2 className="text-6xl lg:text-7xl font-thin text-white tracking-tight">
                CERTIFICATIONS
              </h2>
            </div>
          </div>

          {/* Certifications Grid */}
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Certification 1 */}
            <div className="relative group">
              <div className="border border-white/20 p-8 backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">
                        Certificate
                      </span>
                      <span className="text-xs font-light text-gray-500 tracking-[0.1em]">
                        2024
                      </span>
                    </div>
                    <h3 className="text-2xl font-thin text-white tracking-wide leading-tight">
                      Java Full-Stack Development
                    </h3>
                    <div className="w-16 h-px bg-white/30"></div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-lg font-light text-gray-400">
                      The Kiran Academy
                    </p>
                    <p className="text-sm font-light text-gray-500">
                      Maharashtra, India
                    </p>
                    <p className="text-gray-400 font-light text-sm leading-relaxed">
                      Comprehensive certification covering enterprise Java development,
                      Spring ecosystem, and modern web technologies.
                    </p>
                  </div>

                  <div className="pt-4">
                    <a
                      href="https://www.linkedin.com/posts/pranav-jagadale-bb8678329_full-stack-development-java-j2ee-angular-activity-7306642169593831424-xjVY?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFLby7wBtwOXzCrDEDfNZBmak14z8B4-q_s"
                      className="group/btn inline-block"
                    >
                      <div className="relative px-6 py-2 border border-white/30 hover:border-white/60 transition-all duration-700 overflow-hidden">
                        <span className="relative z-10 text-white font-light tracking-[0.2em] uppercase text-xs group-hover/btn:text-black transition-colors duration-700">
                          View Certificate
                        </span>
                        <div className="absolute inset-0 bg-white transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-700 origin-left"></div>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-4 h-4 border-l border-t border-white/40"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-r border-t border-white/40"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-l border-b border-white/40"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-r border-b border-white/40"></div>
              </div>
            </div>

            {/* Certification 2 */}
            <div className="relative group">
              <div className="border border-white/20 p-8 backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">
                        Certificate
                      </span>
                      <span className="text-xs font-light text-gray-500 tracking-[0.1em]">
                        2023
                      </span>
                    </div>
                    <h3 className="text-2xl font-thin text-white tracking-wide leading-tight">
                      Software Development Intern
                    </h3>
                    <div className="w-16 h-px bg-white/30"></div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-lg font-light text-gray-400">
                      Cognifyz!
                    </p>
                    <p className="text-sm font-light text-gray-500">
                      Maharashtra, India
                    </p>
                    <p className="text-gray-400 font-light text-sm leading-relaxed">
                      This journey has been an incredible learning experience, allowing me to develop programming skills.
                    </p>
                  </div>

                  <div className="pt-4">
                    <a
                      href="https://www.linkedin.com/posts/pranav-jagadale-bb8678329_cognigyz-activity-7304399378062970880-OwqH?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFLby7wBtwOXzCrDEDfNZBmak14z8B4-q_s"
                      className="group/btn inline-block"
                    >
                      <div className="relative px-6 py-2 border border-white/30 hover:border-white/60 transition-all duration-700 overflow-hidden">
                        <span className="relative z-10 text-white font-light tracking-[0.2em] uppercase text-xs group-hover/btn:text-black transition-colors duration-700">
                          View Certificate
                        </span>
                        <div className="absolute inset-0 bg-white transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-700 origin-left"></div>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-4 h-4 border-l border-t border-white/40"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-r border-t border-white/40"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-l border-b border-white/40"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-r border-b border-white/40"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - Rolls-Royce Style */}
      <section id="projects" className="min-h-screen flex items-center justify-center bg-black relative z-10">
        <div className="max-w-7xl mx-auto px-8 w-full">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="space-y-4">
              <p className="text-sm font-light text-gray-400 tracking-[0.3em] uppercase">
                PORTFOLIO SHOWCASE
              </p>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
              <h2 className="text-6xl lg:text-7xl font-thin text-white tracking-tight">
                EXPERIENCE
              </h2>
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="space-y-16 max-w-4xl mx-auto">
            {/* Experience Item 1 */}
            <div className="relative">
              <div className="border border-white/20 p-8 backdrop-blur-sm">
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-thin text-white tracking-wide">
                        Software Developer Intern
                      </h3>
                      <p className="text-lg font-light text-gray-400">
                      Cognifyz Technology
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-light text-gray-500 tracking-[0.1em] uppercase">
                        2025
                      </p>
                    </div>
                  </div>

                  <div className="w-full h-px bg-white/20"></div>

                  <div className="space-y-4">
                    <p className="text-gray-400 font-light leading-relaxed">
                      Developed and maintained web applications using modern technologies.
                      Collaborated with cross-functional teams to deliver high-quality solutions.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        JAVA
                      </span>
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        SPRING BOOT
                      </span>
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        REACT
                      </span>
                    </div>
                  </div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-white/40"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-white/40"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-white/40"></div>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-white/40"></div>
              </div>
            </div>

            {/* Experience Item 2 */}
            <div className="relative">
              <div className="border border-white/20 p-8 backdrop-blur-sm">
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-thin text-white tracking-wide">
                        Full Stack Developer Intern
                      </h3>
                      <p className="text-lg font-light text-gray-400">
                        Innovation Labs, Maharashtra
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-light text-gray-500 tracking-[0.1em] uppercase">
                        2025
                      </p>
                    </div>
                  </div>

                  <div className="w-full h-px bg-white/20"></div>

                  <div className="space-y-4">
                    <p className="text-gray-400 font-light leading-relaxed">
                      Built responsive web applications and RESTful APIs.
                      Gained expertise in full-stack development and agile methodologies.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        MERN STACK
                      </span>
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        MONGODB
                      </span>
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        NODE.JS
                      </span>
                    </div>
                  </div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-white/40"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-white/40"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-white/40"></div>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-white/40"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - Rolls-Royce Style */}
      <section id="projects" className="min-h-screen flex items-center justify-center bg-black relative z-10">
        <div className="max-w-6xl mx-auto px-8 w-full">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="space-y-4">
              <p className="text-sm font-light text-gray-400 tracking-[0.3em] uppercase">
                PORTFOLIO SHOWCASE
              </p>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
              <h2 className="text-6xl lg:text-7xl font-thin text-white tracking-tight">
                PROJECTS
              </h2>
            </div>
          </div>

          {/* Featured Projects */}
          <div className="space-y-20">
            {/* Frontend Projects */}
            <div className="space-y-12">
              <div className="text-center">
                <h3 className="text-3xl font-thin text-white tracking-wide mb-4">Frontend Development</h3>
                <div className="w-24 h-px bg-white mx-auto"></div>
                <p className="text-sm font-light text-gray-500 tracking-[0.1em] uppercase mt-4">
                  •React.JS
                </p>
              </div>

              <div className="grid lg:grid-cols-1 gap-12 max-w-4xl mx-auto">

                <div className="relative group">
                  <div className="border border-white/20 backdrop-blur-sm group-hover:border-white/40 transition-all duration-700 overflow-hidden">
                    <div className="h-10 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                      <div className="text-center space-y-3">
                        <div className=" border border-white/30 mx-auto flex items-center justify-center">
                          <span className="text-white text-lg"></span>
                        </div>
                        <p className="text-white font-light tracking-[0.1em]">My-TextUtils-ReactApplication</p>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <h4 className="text-xl font-thin text-white tracking-wide">SmartContactManager</h4>
                      <p className="text-gray-400 font-light text-sm leading-relaxed">
SmartContact Manager is a full-stack API-driven solution designed for non-profit organizations, offering donation tracking, volunteer management                      </p>
                      <a
                        href="https://github.com/pranav-jagadale/TextUtils-reactapp.git"
                        className="group/btn inline-block"
                      >
                        <div className="relative px-4 py-2 border border-white/30 hover:border-white/60 transition-all duration-700 overflow-hidden">
                          <span className="relative z-10 text-white font-light tracking-[0.2em] uppercase text-xs group-hover/btn:text-black transition-colors duration-700">
                            View Project
                          </span>
                          <div className="absolute inset-0 bg-white transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-700 origin-left"></div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Stack Projects */}
            <div className="space-y-12">
              <div className="text-center">
                <h3 className="text-3xl font-thin text-white tracking-wide mb-4">Full-Stack Applications</h3>
                <div className="w-24 h-px bg-white mx-auto"></div>
                <p className="text-sm font-light text-gray-500 tracking-[0.1em] uppercase mt-4">
                JAVA • SpringBoot • Hibernate • React • Node.js • Database
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <div className="relative group">
                  <div className="border border-white/20 backdrop-blur-sm group-hover:border-white/40 transition-all duration-700 overflow-hidden">
                    <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                      <div className="text-center space-y-3">
                        <div className="w-12 h-12 border border-white/30 mx-auto flex items-center justify-center">
                          <span className="text-white text-lg">@</span>
                        </div>
                        <p className="text-white font-light tracking-[0.1em] text-sm">Matrix-Notes-Application</p>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <h4 className="text-lg font-thin text-white tracking-wide">JavaNotesWeb</h4>
                      <p className="text-gray-400 font-light text-xs leading-relaxed">
                        Full-stack Java application with Spring Boot backend and React frontend for project management.
                      </p>
                      <a href="https://github.com/pranav-jagadale/reactjavaweb.git" className="text-xs font-light text-gray-400 tracking-[0.1em] uppercase hover:text-white transition-colors">
                        View Project
                      </a>
                    </div>
                  </div>
                </div>

                <div className="relative group">
                  <div className="border border-white/20 backdrop-blur-sm group-hover:border-white/40 transition-all duration-700 overflow-hidden">
                    <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                      <div className="text-center space-y-3">
                        <div className="w-12 h-12 border border-white/30 mx-auto flex items-center justify-center">
                          <span className="text-white text-lg">@</span>
                        </div>
                        <p className="text-white font-light tracking-[0.1em] text-sm">Software</p>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <h4 className="text-lg font-thin text-white tracking-wide">Exam Matrix Software</h4>
                      <p className="text-gray-400 font-light text-xs leading-relaxed">
                        Corporate technology solutions platform.
                      </p>
                      <a href="https://github.com/pranav-jagadale/ExamMatrix-Software.git" className="text-xs font-light text-gray-400 tracking-[0.1em] uppercase hover:text-white transition-colors">
                        View Project
                      </a>
                    </div>
                  </div>
                </div>

                <div className="relative group">
                  <div className="border border-white/20 backdrop-blur-sm group-hover:border-white/40 transition-all duration-700 overflow-hidden">
                    <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                      <div className="text-center space-y-3">
                        <div className="w-12 h-12 border border-white/30 mx-auto flex items-center justify-center">
                          <span className="text-white text-lg">@</span>
                        </div>
                        <p className="text-white font-light tracking-[0.1em] text-sm">Nexus</p>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <h4 className="text-lg font-thin text-white tracking-wide">Contact Vault</h4>
                      <p className="text-gray-400 font-light text-xs leading-relaxed">
                        Contact management system for organizing and managing personal and professional contacts.
                      </p>
                      <a href="https://github.com/pranav-jagadale/My-Express-App.git" className="text-xs font-light text-gray-400 tracking-[0.1em] uppercase hover:text-white transition-colors">
                        View Project
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Applications */}
            <div className="space-y-12">
              <div className="text-center">
                <h3 className="text-3xl font-thin text-white tracking-wide mb-4">Premium Applications</h3>
                <div className="w-24 h-px bg-white mx-auto"></div>
                <p className="text-sm font-light text-gray-500 tracking-[0.1em] uppercase mt-4">
                  Advanced React • Redux • Modern UI
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
                <div className="relative group">
                  <div className="border border-white/20 backdrop-blur-sm group-hover:border-white/40 transition-all duration-700 overflow-hidden">
                    <div className="h-64 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <div className="w-16 h-16 border border-white/30 mx-auto flex items-center justify-center">
                          <span className="text-white text-2xl">SD</span>
                        </div>
                        <p className="text-white font-light tracking-[0.1em]">SKILLS DASHBOARD</p>
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <h4 className="text-xl font-thin text-white tracking-wide">Analytics Dashboard</h4>
                      <p className="text-gray-400 font-light text-sm leading-relaxed">
                        Advanced data visualization and analytics platform with real-time insights.
                      </p>
                      <a
                        href="https://github.com/pranav-jagadale/reactjavaweb.git"
                        className="group/btn inline-block"
                      >
                        <div className="relative px-4 py-2 border border-white/30 hover:border-white/60 transition-all duration-700 overflow-hidden">
                          <span className="relative z-10 text-white font-light tracking-[0.2em] uppercase text-xs group-hover/btn:text-black transition-colors duration-700">
                            View Project
                          </span>
                          <div className="absolute inset-0 bg-white transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-700 origin-left"></div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="relative group">
                  <div className="border border-white/20 backdrop-blur-sm group-hover:border-white/40 transition-all duration-700 overflow-hidden">
                    <div className="h-64 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <div className="w-16 h-16 border border-white/30 mx-auto flex items-center justify-center">
                          <span className="text-white text-2xl">TM</span>
                        </div>
                        <p className="text-white font-light tracking-[0.1em]">TASK MANAGER</p>
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <h4 className="text-xl font-thin text-white tracking-wide">Hibernate CRUD Operations</h4>
                      <p className="text-gray-400 font-light text-sm leading-relaxed">
                        Java application demonstrating complete CRUD operations using Hibernate ORM framework.
                      </p>
                      <a
                        href="https://github.com/pranav-jagadale/Hibernate-crude-operation.git"
                        className="group/btn inline-block"
                      >
                        <div className="relative px-4 py-2 border border-white/30 hover:border-white/60 transition-all duration-700 overflow-hidden">
                          <span className="relative z-10 text-white font-light tracking-[0.2em] uppercase text-xs group-hover/btn:text-black transition-colors duration-700">
                            View Project
                          </span>
                          <div className="absolute inset-0 bg-white transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-700 origin-left"></div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section - Rolls-Royce Style */}
      <section id="education" className="min-h-screen flex items-center justify-center bg-black relative z-10">
        <div className="max-w-6xl mx-auto px-8 w-full">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="space-y-4">
              <p className="text-sm font-light text-gray-400 tracking-[0.3em] uppercase">
                ACADEMIC EXCELLENCE
              </p>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
              <h2 className="text-6xl lg:text-7xl font-thin text-white tracking-tight">
                EDUCATION
              </h2>
            </div>
          </div>

          {/* Education Timeline */}
          <div className="space-y-16 max-w-5xl mx-auto">
            {/* Bachelor's Degree */}
            <div className="relative group">
              <div className="border border-white/20 p-8 backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <p className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">
                          Bachelor&apos;s Degree
                        </p>
                        <h3 className="text-3xl font-thin text-white tracking-wide">
                          Computer Science
                        </h3>
                      </div>
                      <div className="w-24 h-px bg-white/30"></div>
                      <p className="text-lg font-light text-gray-400">
                        Sinhgad Institute of Technology and Science Pune University, Maharashtra                    
                      </p>
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                       SGPA : 8.5
                      </span>
                    </div>
                    <div className="text-right space-y-2">
                      <p className="text-sm font-light text-gray-500 tracking-[0.1em] uppercase">
                        
                      </p>
                      <div className="px-4 py-2 border border-white/20 text-center">
                        <p className="text-white font-light text-sm"></p>
                        <p className="text-gray-500 text-xs font-light tracking-[0.1em] uppercase">2023-26</p>
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-px bg-white/20"></div>

                  <div className="space-y-4">
                    <p className="text-gray-400 font-light leading-relaxed">
                      Comprehensive study in computer science fundamentals, software engineering,
                      data structures, algorithms, and modern programming paradigms.
                    </p>
                    
                    <div className="flex flex-wrap gap-3">
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        DATA STRUCTURES
                      </span>
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        ALGORITHMS
                      </span>
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        SOFTWARE ENGINEERING
                      </span>

                      {/* <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                       SGPA : 8.5
                      </span> */}
                    </div>
                  </div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-white/40"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-white/40"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-white/40"></div>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-white/40"></div>
              </div>
            </div>

            {/* Higher Secondary */}
            <div className="relative group">
              <div className="border border-white/20 p-8 backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <p className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">
                          Higher Secondary Certificate
                        </p>
                        <h3 className="text-3xl font-thin text-white tracking-wide">
                          Science Stream
                        </h3>
                      </div>
                      <div className="w-24 h-px bg-white/30"></div>
                      <p className="text-lg font-light text-gray-400">
                        Dahiwadi Junior College, Maharashtra
                      </p>
                    </div>
                    <div className="text-right space-y-2">
                      <p className="text-sm font-light text-gray-500 tracking-[0.1em] uppercase">
                        
                      </p>
                      <div className="px-4 py-2 border border-white/20 text-center">
                        <p className="text-white font-light text-sm"></p>
                        <p className="text-gray-500 text-xs font-light tracking-[0.1em] uppercase">2021-22</p>
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-px bg-white/20"></div>

                  <div className="space-y-4">
                    <p className="text-gray-400 font-light leading-relaxed">
                      Specialized in Mathematics, Physics, and Chemistry with strong foundation
                      in analytical thinking and problem-solving methodologies.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        MATHEMATICS
                      </span>
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        PHYSICS
                      </span>
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        CHEMISTRY
                      </span>
                    </div>
                  </div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-white/40"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-white/40"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-white/40"></div>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-white/40"></div>
              </div>
            </div>

            {/* Secondary School */}
            <div className="relative group">
              <div className="border border-white/20 p-8 backdrop-blur-sm group-hover:border-white/40 transition-all duration-700">
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <p className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">
                          Secondary School Certificate
                        </p>
                        <h3 className="text-3xl font-thin text-white tracking-wide">
                          Foundation Studies
                        </h3>
                      </div>
                      <div className="w-24 h-px bg-white/30"></div>
                      <p className="text-lg font-light text-gray-400">
                        NMVM Bidal High School, Maharashtra
                      </p>
                    </div>
                    <div className="text-right space-y-2">
                      <p className="text-sm font-light text-gray-500 tracking-[0.1em] uppercase">
                      </p>
                      <div className="px-4 py-2 border border-white/20 text-center">
                        <p className="text-white font-light text-sm"></p>
                        <p className="text-gray-500 text-xs font-light tracking-[0.1em] uppercase">2019-20</p>
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-px bg-white/20"></div>

                  <div className="space-y-4">
                    <p className="text-gray-400 font-light leading-relaxed">
                      Strong academic foundation with comprehensive study across all core subjects,
                      developing critical thinking and academic excellence.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        ACADEMIC EXCELLENCE
                      </span>
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        LEADERSHIP
                      </span>
                      <span className="px-3 py-1 border border-white/20 text-white text-xs font-light tracking-wider">
                        DISCIPLINE
                      </span>
                    </div>
                  </div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-white/40"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-white/40"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-white/40"></div>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-white/40"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section - Rolls-Royce Style */}
      <section id="contact" className="min-h-screen flex items-center justify-center bg-black relative z-10">
        <div className="max-w-6xl mx-auto px-8 w-full">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="space-y-4">
              <p className="text-sm font-light text-gray-400 tracking-[0.3em] uppercase">
                CONNECT WITH EXCELLENCE
              </p>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
              <h2 className="text-6xl lg:text-7xl font-thin text-white tracking-tight">
                CONTACT
              </h2>
              <p className="text-lg font-light text-gray-500 tracking-[0.1em] uppercase mt-6">
                Let&apos;s Create Something Extraordinary
              </p>
            </div>
          </div>

          {/* Centered Contact Form */}
          <div className="flex justify-center">
            <div className="w-full max-w-2xl">
              {/* Contact Information */}
              <div className="text-center space-y-8 mb-16">
                <div className="space-y-6">
                  <h3 className="text-3xl font-thin text-white tracking-wide">
                    Begin Your Journey
                  </h3>
                  <div className="w-24 h-px bg-white mx-auto"></div>
                  <p className="text-lg font-light text-gray-400 leading-relaxed">
                    Ready to transform your vision into reality? Let&apos;s discuss how we can
                    create exceptional digital experiences together.
                  </p>
                </div>

                {/* Contact Details */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">Direct Contact</p>
                    <a
                      href="mailto:pranavajagadale3710@gmail.com"
                      className="text-white font-light text-lg hover:text-gray-300 transition-colors duration-700"
                    >
                      pranavajagadale3710@gmail.com
                    </a>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">Location</p>
                    <p className="text-white font-light text-lg">Maharashtra, India</p>
                  </div>

                  <div className="space-y-4">
                    <p className="text-xs font-light text-gray-500 tracking-[0.2em] uppercase">Connect</p>
                    <div className="flex justify-center space-x-6">
                      <a href="#" className="w-12 h-12 border border-white/20 flex items-center justify-center hover:border-white/40 transition-all duration-700">
                        <span className="text-white text-sm">IN</span>
                      </a>
                      {/* <a href="#" className="w-12 h-12 border border-white/20 flex items-center justify-center hover:border-white/40 transition-all duration-700">
                        <span className="text-white text-sm"></span>
                      </a>
                      <a href="#" className="w-12 h-12 border border-white/20 flex items-center justify-center hover:border-white/40 transition-all duration-700">
                        <span className="text-white text-sm"></span>
                      </a> */}
                    </div>
                  </div>
                </div>
              </div>

              {/* Centered Contact Form */}
              <div className="relative">
                <div className="border border-white/20 p-8 backdrop-blur-sm">
                  <div className="space-y-6">
                    <div className="text-center space-y-2">
                      <h4 className="text-2xl font-thin text-white tracking-wide">Send a Message</h4>
                      <div className="w-16 h-px bg-white/30 mx-auto"></div>
                    </div>

              <form className="space-y-6">
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full p-4 bg-transparent border border-white/20 text-white placeholder-gray-500 focus:border-white/40 focus:outline-none transition-all duration-700 font-light"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full p-4 bg-transparent border border-white/20 text-white placeholder-gray-500 focus:border-white/40 focus:outline-none transition-all duration-700 font-light"
                  />
                  <textarea
                    placeholder="Your Message"
                    rows={5}
                    className="w-full p-4 bg-transparent border border-white/20 text-white placeholder-gray-500 focus:border-white/40 focus:outline-none transition-all duration-700 font-light resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="group w-full"
                >
                  <div className="relative px-8 py-4 border border-white/30 hover:border-white/60 transition-all duration-700 overflow-hidden">
                    <span className="relative z-10 text-white font-light tracking-[0.2em] uppercase text-sm group-hover:text-black transition-colors duration-700">
                      Send Message
                    </span>
                    <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                  </div>
                </button>
              </form>
            </div>

                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-white/40"></div>
                  <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-white/40"></div>
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-white/40"></div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-white/40"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Rolls-Royce Style */}
      <footer className="bg-black py-16 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-light text-gray-500 tracking-[0.3em] uppercase">
                Portfolio
              </p>
              <h3 className="text-3xl font-thin text-white tracking-wide">
                Pranav Santosh Jagadale
              </h3>
              <div className="w-16 h-px bg-white/30 mx-auto"></div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-light text-gray-500 tracking-[0.1em]">
                © 2024 All Rights Reserved
              </p>
              <p className="text-xs font-light text-gray-600 tracking-[0.1em] uppercase">
                Crafted with Excellence
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}








