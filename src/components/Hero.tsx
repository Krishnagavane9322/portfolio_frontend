import { useEffect, useRef } from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
// @ts-ignore
import profilePhoto from '@/assets/profile-photo.jpg';

const Hero = () => {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create animated particles
    if (particlesRef.current) {
      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute w-1 h-1 bg-primary/30 rounded-full';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.setProperty('--tx', `${(Math.random() - 0.5) * 200}px`);
        particle.style.animation = 'particle-float 10s linear infinite';
        particlesRef.current.appendChild(particle);
      }
    }
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-primary opacity-10 animate-gradient" />
      
      {/* Particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none" />

      {/* Glow effects */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-gradient-glow animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-gradient-glow animate-pulse-glow" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Profile Photo */}
          <div className="mb-8 animate-slide-up">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-2xl opacity-50 animate-pulse-glow" />
              <img 
                src={profilePhoto} 
                alt="Frontend Developer"
                className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-primary/30 hover:border-primary transition-all duration-300 hover:scale-110"
              />
            </div>
          </div>

          {/* Name and Title - Fixed visibility */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up stagger-1">
            <span className="gradient-text block">Krushana Gavane</span>
          </h1>
          
          <div className="text-lg sm:text-xl md:text-2xl text-white mb-8 animate-slide-up stagger-2 min-h-[2em]">
            <span className="inline-block animate-typewriter font-semibold text-shadow">
              MERN Stack Developer & Computer Science Student
            </span>
          </div>

          {/* Tagline */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto animate-slide-up stagger-3">
            Crafting exceptional web experiences with modern technologies. 
            Passionate about clean code, beautiful UIs, and innovative solutions.
          </p>

          {/* CTA Buttons - Mobile optimized */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up stagger-4">
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary group min-h-[44px] px-6 py-3 text-base"
            >
              View My Work
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-glass min-h-[44px] px-6 py-3 text-base"
            >
              Get In Touch
            </button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6 animate-slide-up stagger-5">
            <a href="https://github.com/krishnagavane9322" target="_blank" rel="noopener noreferrer" 
               className="text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-125 hover:-translate-y-1">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/krushana-gavane-b7483b269/" target="_blank" rel="noopener noreferrer"
               className="text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-125 hover:-translate-y-1">
              <Linkedin size={24} />
            </a>
            <a href="mailto:krishnagavane26@gmail.com"
               className="text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-125 hover:-translate-y-1">
              <Mail size={24} />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-primary/50" />
        </div>
      </div>
    </section>
  );
};

export default Hero;