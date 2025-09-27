import { useEffect, useState } from 'react';
import { Heart, Github, Linkedin, Mail, MapPin, Phone, ChevronUp, Code2, Database, Globe, Instagram, Twitter, ArrowUp } from 'lucide-react';
import { FaReact, FaNodeJs, FaHtml5, FaCss3, FaGitAlt, FaPython, FaBootstrap } from 'react-icons/fa';
import { SiMongodb, SiPostgresql, SiJavascript, SiTailwindcss, SiExpress, SiStreamlit, SiN8N, SiMake } from 'react-icons/si';
import { TbBrandNpm } from 'react-icons/tb';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / scrollHeight) * 100;
      setScrollProgress(progress);
      setIsVisible(window.scrollY > 100);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const technologies = [
    { icon: FaReact, name: 'React', color: 'text-blue-400' },
    { icon: FaNodeJs, name: 'Node.js', color: 'text-green-500' },
    { icon: SiMongodb, name: 'MongoDB', color: 'text-green-600' },
    { icon: SiExpress, name: 'Express', color: 'text-gray-400' },
    { icon: SiJavascript, name: 'JavaScript', color: 'text-yellow-400' },
    { icon: SiPostgresql, name: 'PostgreSQL', color: 'text-blue-600' },
    { icon: SiTailwindcss, name: 'Tailwind', color: 'text-cyan-400' },
    { icon: FaPython, name: 'Python', color: 'text-yellow-500' },
  ];

  const quickLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/krishnagavane9322', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/krushana-gavane-b7483b269/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:krishnagavane26@gmail.com', label: 'Email' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  return (
    <footer className="relative mt-20 bg-background/50 backdrop-blur-md border-t border-border/20">
      {/* Back to Top Button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3 bg-primary/90 hover:bg-primary rounded-full shadow-glow hover:shadow-lg transition-all duration-300 group animate-scale-in"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5 text-primary-foreground group-hover:-translate-y-1 transition-transform" />
        </button>
      )}

      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Column 1 - Brand & Bio */}
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="w-8 h-8 text-primary animate-pulse-glow" />
              <h3 className="text-2xl font-bold gradient-text animate-typewriter">
                Krushana Gavane
              </h3>
            </div>
            <p className="text-muted-foreground">
              MERN Stack Developer crafting exceptional web experiences
            </p>
            <div className="flex gap-4">
              {socialLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-125 hover:-translate-y-1"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  aria-label={link.label}
                >
                  <link.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="space-y-4 animate-fade-in stagger-1">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={link.name} style={{ animationDelay: `${index * 0.05}s` }}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 story-link"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Technologies */}
          <div className="space-y-4 animate-fade-in stagger-2">
            <h4 className="text-lg font-semibold mb-4">Tech Stack</h4>
            <div className="grid grid-cols-4 gap-3">
              {technologies.map((tech, index) => (
                <div
                  key={tech.name}
                  className="group relative"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <tech.icon 
                    className={`w-8 h-8 ${tech.color} hover:scale-125 transition-all duration-300 cursor-pointer`}
                  />
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-background/90 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
            <button className="text-sm text-primary hover:text-primary-dark transition-colors">
              View All Skills →
            </button>
          </div>

          {/* Column 4 - Contact Info */}
          <div className="space-y-4 animate-fade-in stagger-3">
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                <MapPin className="w-4 h-4 text-primary animate-pulse" />
                <span>Pune, Maharashtra, India</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:krishnagavane26@gmail.com" className="hover:text-primary transition-colors">
                  krishnagavane26@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="w-4 h-4 text-primary" />
                <a href="tel:+918624062799" className="hover:text-primary transition-colors">
                  +91 8624062799
                </a>
              </div>
              <div className="mt-4 p-2 bg-primary/10 rounded-lg border border-primary/20">
                <span className="text-sm text-primary animate-pulse">
                  ✨ Available for opportunities
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-border/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
            </div>
            
            <div className="text-center">
              <p className="text-muted-foreground">
                © {currentYear} Krushana Gavane. All rights reserved.
              </p>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;