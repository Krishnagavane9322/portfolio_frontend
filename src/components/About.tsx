import { useEffect, useRef, useState } from 'react';
import { Award, BookOpen, Code, Sparkles } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [counters, setCounters] = useState({
    projects: 0,
    technologies: 0,
    experience: 0
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate counters
          const duration = 2000;
          const steps = 60;
          const interval = duration / steps;
          
          let currentStep = 0;
          const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;
            
            setCounters({
              projects: Math.floor(15 * progress),
              technologies: Math.floor(20 * progress),
              experience: Math.floor(3 * progress)
            });
            
            if (currentStep >= steps) {
              clearInterval(timer);
            }
          }, interval);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const timeline = [
    { year: '2026', title: 'Bachelor of Computer Engineering', description: 'Savitribai Phule Pune University - Expected Graduation' },
    { year: '2024', title: 'TechnoXian Championship', description: '2nd Runner Up in World Robotics Championship' },
    { year: '2023', title: 'Professional Certifications', description: 'Python, Web Developer (Internshala), HTML5 & JavaScript (Infosys)' },
    { year: '2022', title: 'Industry Experience', description: 'EY GDS & Edunet Foundation, Goldman Sachs Job Simulation' },
    { year: '2021', title: 'Started Engineering', description: 'Began Computer Engineering with CGPA: 7.0' },
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 observe-fade ${isVisible ? 'visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">About Me</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate Computer Science student crafting exceptional digital experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Personal Info */}
          <div className={`space-y-6 observe-fade ${isVisible ? 'visible stagger-1' : ''}`}>
            <div className="glass-card p-6 hover:scale-105 transition-transform">
              <h3 className="text-xl sm:text-2xl font-semibold mb-4 flex items-center gap-2">
                <BookOpen className="text-primary" />
                <span>Computer Engineering Student</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                Currently pursuing Bachelor of Computer Engineering at Savitribai Phule Pune University (Dec 2021 - Jun 2026) 
                with CGPA: 7.0. Achieved 2nd Runner Up position in TechnoXian World Robotics Championship, demonstrating 
                excellence in robotics and innovation.
              </p>
            </div>

            <div className="glass-card p-6 hover:scale-105 transition-transform">
              <h3 className="text-xl sm:text-2xl font-semibold mb-4 flex items-center gap-2">
                <Code className="text-accent" />
                <span>Full Stack Developer</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                Certified in Python and Web Development from Internshala, HTML5 & JavaScript from Infosys Springboard. 
                Gained industry experience through EY GDS & Edunet Foundation, and Goldman Sachs Operations Job Simulation. 
                Skilled in collaboration, problem-solving, and communication.
              </p>
            </div>

            <div className="glass-card p-6 hover:scale-105 transition-transform">
              <h3 className="text-xl sm:text-2xl font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="text-primary-dark" />
                <span>Multilingual & AI Enthusiast</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                Fluent in English, Hindi, and Marathi. Actively researching Vision Transformers for healthcare AI applications. 
                Experienced with n8n workflow automation, AI agents, and prompt engineering for innovative solutions.
                with GradCAM visualization techniques.
              </p>
            </div>
          </div>

          {/* Right: Stats & Timeline */}
          <div className={`space-y-8 observe-fade ${isVisible ? 'visible stagger-2' : ''}`}>
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="glass-card p-6 text-center hover:scale-105 transition-transform">
                <div className="text-3xl font-bold gradient-text mb-2">{counters.projects}+</div>
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </div>
              <div className="glass-card p-6 text-center hover:scale-105 transition-transform">
                <div className="text-3xl font-bold gradient-text mb-2">{counters.technologies}+</div>
                <div className="text-sm text-muted-foreground">Technologies</div>
              </div>
              <div className="glass-card p-6 text-center hover:scale-105 transition-transform">
                <div className="text-3xl font-bold gradient-text mb-2">{counters.experience}</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
            </div>

            {/* Timeline */}
            <div className="glass-card p-6">
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Award className="text-primary" />
                <span>Journey</span>
              </h3>
              <div className="space-y-6">
                {timeline.map((item, index) => (
                  <div key={index} className="relative pl-8 hover:translate-x-2 transition-transform">
                    <div className="absolute left-0 top-2 w-2 h-2 bg-gradient-primary rounded-full animate-pulse-glow" />
                    <div className="absolute left-0.5 top-4 w-0.5 h-full bg-gradient-primary opacity-20" />
                    <div className="text-sm text-primary font-semibold">{item.year}</div>
                    <div className="font-semibold mt-1">{item.title}</div>
                    <div className="text-sm text-muted-foreground mt-1">{item.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;