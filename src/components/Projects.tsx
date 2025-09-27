import { useState, useEffect, useRef } from 'react';
import { ExternalLink, Github, ChevronLeft, ChevronRight, Brain, BookOpen, Code } from 'lucide-react';
import visionTransformer from '@/assets/vision-transformer-project.jpg';
import learningPlatform from '@/assets/learning-platform.jpg';
import portfolioProject from '@/assets/portfolio-project.jpg';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  category: string;
  githubUrl: string;
  liveUrl?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: number]: number }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Vision Transformer Healthcare',
      description: 'AI-powered medical imaging analysis system',
      longDescription: 'Developed a cutting-edge healthcare imaging solution using Vision Transformers for automated diagnosis. Implemented GradCAM visualization for model interpretability and created an intuitive Streamlit interface for medical professionals.',
      image: visionTransformer,
      technologies: ['Python', 'PyTorch', 'GradCAM', 'Streamlit', 'Computer Vision'],
      category: 'aiml',
      githubUrl: 'https://github.com',
      icon: Brain
    },
    {
      id: 2,
      title: 'Online Learning Platform',
      description: 'Full-stack educational platform with video streaming',
      longDescription: 'Built a comprehensive e-learning platform featuring course management, video streaming, progress tracking, and real-time collaboration tools. Implemented secure authentication and payment processing.',
      image: learningPlatform,
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'PostgreSQL', 'JWT'],
      category: 'fullstack',
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      icon: BookOpen
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'Modern portfolio with stunning animations',
      longDescription: 'Designed and developed this portfolio website showcasing advanced CSS animations, glassmorphism design, and responsive layouts. Features smooth scroll interactions and optimized performance.',
      image: portfolioProject,
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      category: 'web',
      githubUrl: 'https://github.com',
      liveUrl: '#',
      icon: Code
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Apps' },
    { id: 'aiml', label: 'AI/ML' },
    { id: 'fullstack', label: 'Full Stack' }
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  const handleImageNavigation = (projectId: number, direction: 'prev' | 'next') => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [projectId]: direction === 'next' ? 1 : 0
    }));
  };

  return (
    <section id="projects" ref={sectionRef} className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 observe-fade ${isVisible ? 'visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Showcasing my best work and technical expertise
          </p>
        </div>

        {/* Category Filters */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 observe-fade ${isVisible ? 'visible stagger-1' : ''}`}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-primary text-foreground shadow-glow'
                  : 'glass-card hover:scale-105'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                className={`group relative glass-card overflow-hidden hover:scale-105 transition-all duration-300 observe-fade ${
                  isVisible ? 'visible' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedProject(project)}
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Project Icon */}
                  <div className="absolute top-4 right-4 p-2 glass-card rounded-full">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  
                  {/* Quick Actions */}
                  <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 glass-card rounded-full hover:bg-primary/20 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 glass-card rounded-full hover:bg-primary/20 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:gradient-text transition-all">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full glass-card group-hover:bg-primary/10 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-3 py-1 text-xs rounded-full glass-card">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-background/80 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <div 
              className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-bold gradient-text">{selectedProject.title}</h3>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    ✕
                  </button>
                </div>
                
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                
                <p className="text-lg mb-6 leading-relaxed">{selectedProject.longDescription}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 rounded-full glass-card hover:bg-primary/10 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass flex items-center gap-2"
                  >
                    <Github className="w-5 h-5" />
                    View Code
                  </a>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex items-center gap-2"
                    >
                      <ExternalLink className="w-5 h-5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;