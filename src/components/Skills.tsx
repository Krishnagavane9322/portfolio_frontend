import { useState, useEffect, useRef } from 'react';
import { 
  SiReact, SiJavascript, SiTypescript, SiHtml5, SiCss3, SiTailwindcss,
  SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, SiPython, SiPytorch,
  SiGit, SiGithub, SiStreamlit, SiBootstrap, SiN8N, SiMake, SiNpm,
  SiOpenai
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { FaRobot, FaDatabase } from 'react-icons/fa';
import { TbBrandNpm } from 'react-icons/tb';
import { Bot, Sparkles } from 'lucide-react';

interface Skill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  level: number;
  category: string;
  color: string;
}

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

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

  const skills: Skill[] = [
    // Frontend
    { name: 'React.js', icon: SiReact, level: 90, category: 'frontend', color: 'text-cyan-400' },
    { name: 'JavaScript', icon: SiJavascript, level: 95, category: 'frontend', color: 'text-yellow-400' },
    { name: 'TypeScript', icon: SiTypescript, level: 85, category: 'frontend', color: 'text-blue-500' },
    { name: 'HTML5', icon: SiHtml5, level: 100, category: 'frontend', color: 'text-orange-500' },
    { name: 'CSS3', icon: SiCss3, level: 95, category: 'frontend', color: 'text-blue-400' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, level: 90, category: 'frontend', color: 'text-teal-400' },
    { name: 'Bootstrap', icon: SiBootstrap, level: 85, category: 'frontend', color: 'text-purple-500' },
    
    // Backend
    { name: 'Node.js', icon: SiNodedotjs, level: 85, category: 'backend', color: 'text-green-500' },
    { name: 'Express.js', icon: SiExpress, level: 80, category: 'backend', color: 'text-foreground' },
    { name: 'MongoDB', icon: SiMongodb, level: 75, category: 'backend', color: 'text-green-400' },
    { name: 'PostgreSQL', icon: SiPostgresql, level: 70, category: 'backend', color: 'text-blue-300' },
    { name: 'RESTful APIs', icon: FaDatabase, level: 80, category: 'backend', color: 'text-indigo-400' },
    
    // AI/ML & Automation
    { name: 'Python', icon: SiPython, level: 85, category: 'aiml', color: 'text-yellow-300' },
    { name: 'PyTorch', icon: SiPytorch, level: 75, category: 'aiml', color: 'text-orange-400' },
    { name: 'n8n', icon: SiN8N, level: 80, category: 'automation', color: 'text-red-400' },
    { name: 'Make.com', icon: SiMake, level: 75, category: 'automation', color: 'text-purple-400' },
    { name: 'AI Agents', icon: Bot, level: 85, category: 'automation', color: 'text-cyan-400' },
    { name: 'Cursor AI', icon: Sparkles, level: 90, category: 'automation', color: 'text-pink-400' },
    { name: 'ChatGPT/OpenAI', icon: SiOpenai, level: 85, category: 'automation', color: 'text-green-400' },
    { name: 'Prompt Engineering', icon: FaRobot, level: 90, category: 'automation', color: 'text-blue-400' },
    
    // Tools
    { name: 'Git', icon: SiGit, level: 90, category: 'tools', color: 'text-red-400' },
    { name: 'GitHub', icon: SiGithub, level: 95, category: 'tools', color: 'text-foreground' },
    { name: 'VS Code', icon: VscCode, level: 100, category: 'tools', color: 'text-blue-500' },
    { name: 'npm/npx', icon: TbBrandNpm, level: 85, category: 'tools', color: 'text-red-500' },
    { name: 'Streamlit', icon: SiStreamlit, level: 70, category: 'tools', color: 'text-red-500' },
    { name: 'MongoDB Compass', icon: SiMongodb, level: 75, category: 'tools', color: 'text-green-600' },
  ];

  const categories = [
    { id: 'all', label: 'All Skills' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'aiml', label: 'AI/ML' },
    { id: 'automation', label: 'AI & Automation' },
    { id: 'tools', label: 'Tools' },
  ];

  const filteredSkills = selectedCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === selectedCategory);

  return (
    <section id="skills" ref={sectionRef} className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 observe-fade ${isVisible ? 'visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Technical Skills</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies I work with to bring ideas to life
          </p>
        </div>

        {/* Category Filters - Mobile optimized */}
        <div className={`flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 observe-fade ${isVisible ? 'visible stagger-1' : ''}`}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 sm:px-6 py-2 min-h-[44px] rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
                selectedCategory === category.id
                  ? 'bg-gradient-primary text-white shadow-glow'
                  : 'glass-card hover:scale-105'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredSkills.map((skill, index) => {
            const Icon = skill.icon;
            const circumference = 2 * Math.PI * 45;
            const strokeDashoffset = circumference - (skill.level / 100) * circumference;
            
            return (
              <div
                key={skill.name}
                className={`glass-card p-6 group cursor-pointer hover:scale-105 transition-all duration-300 observe-fade ${
                  isVisible ? 'visible' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
              >
                <div className="relative">
                  {/* Progress Ring */}
                  <svg className="absolute inset-0 w-full h-full -rotate-90 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="45"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                      className="text-border"
                    />
                    <circle
                      cx="50%"
                      cy="50%"
                      r="45"
                      stroke="url(#gradient)"
                      strokeWidth="4"
                      fill="none"
                      strokeDasharray={circumference}
                      strokeDashoffset={hoveredSkill === skill.name ? strokeDashoffset : circumference}
                      className="transition-all duration-1000"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient">
                        <stop offset="0%" stopColor="#F472B6" />
                        <stop offset="100%" stopColor="#A78BFA" />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  {/* Icon */}
                  <div className="relative flex flex-col items-center">
                    <Icon className={`text-4xl mb-3 ${skill.color} group-hover:scale-110 transition-transform`} />
                    <h3 className="font-semibold text-sm text-center">{skill.name}</h3>
                    
                    {/* Level Indicator */}
                    <div className={`absolute -top-2 -right-2 bg-gradient-primary text-foreground text-xs px-2 py-1 rounded-full font-bold transition-all duration-300 ${
                      hoveredSkill === skill.name ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                    }`}>
                      {skill.level}%
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Skill Proficiency Legend */}
        <div className={`mt-12 flex justify-center observe-fade ${isVisible ? 'visible stagger-3' : ''}`}>
          <div className="glass-card p-4 flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gradient-primary rounded-full animate-pulse-glow" />
              <span className="text-sm text-muted-foreground">Expert (90-100%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-accent rounded-full" />
              <span className="text-sm text-muted-foreground">Proficient (70-89%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-muted rounded-full" />
              <span className="text-sm text-muted-foreground">Learning (&lt; 70%)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;