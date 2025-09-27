import { useEffect, useState, useRef } from 'react';
import { Play, Code2, Terminal } from 'lucide-react';
import { FaReact, FaNodeJs } from 'react-icons/fa';
import { SiMongodb, SiJavascript } from 'react-icons/si';

const CodeAnimation = () => {
  const [activeCode, setActiveCode] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const codeRef = useRef<HTMLPreElement>(null);

  const codeSnippets = [
    {
      title: 'React Component',
      language: 'javascript',
      icon: FaReact,
      color: 'text-blue-400',
      code: `import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects()
      .then(data => setProjects(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="portfolio-grid"
    >
      {projects.map(project => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </motion.div>
  );
};`
    },
    {
      title: 'Node.js API',
      language: 'javascript',
      icon: FaNodeJs,
      color: 'text-green-500',
      code: `const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// API Route
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find()
      .sort({ createdAt: -1 })
      .limit(10);
    
    res.json({ 
      success: true, 
      data: projects 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});`
    },
    {
      title: 'MongoDB Query',
      language: 'javascript',
      icon: SiMongodb,
      color: 'text-green-600',
      code: `// MongoDB Aggregation Pipeline
db.users.aggregate([
  {
    $match: {
      role: "developer",
      experience: { $gte: 2 }
    }
  },
  {
    $lookup: {
      from: "projects",
      localField: "_id",
      foreignField: "userId",
      as: "projects"
    }
  },
  {
    $project: {
      name: 1,
      email: 1,
      projectCount: { $size: "$projects" },
      skills: 1
    }
  },
  {
    $sort: { projectCount: -1 }
  }
]);`
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Auto-switch between code snippets
    const interval = setInterval(() => {
      setActiveCode((prev) => (prev + 1) % codeSnippets.length);
      setCurrentLine(0);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Typewriter effect for code
    if (isVisible) {
      const lines = codeSnippets[activeCode].code.split('\n');
      let lineIndex = 0;
      
      const typeInterval = setInterval(() => {
        if (lineIndex < lines.length) {
          setCurrentLine(lineIndex + 1);
          lineIndex++;
        } else {
          clearInterval(typeInterval);
        }
      }, 100);

      return () => clearInterval(typeInterval);
    }
  }, [activeCode, isVisible]);

  const handleRunCode = () => {
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 2000);
  };

  const currentSnippet = codeSnippets[activeCode];
  const Icon = currentSnippet.icon;

  return (
    <section 
      ref={sectionRef}
      id="code-animation" 
      className="py-20 relative overflow-hidden"
    >
      {/* Floating particles background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          >
            {i % 4 === 0 && <FaReact className="w-8 h-8 text-blue-400/20" />}
            {i % 4 === 1 && <FaNodeJs className="w-8 h-8 text-green-500/20" />}
            {i % 4 === 2 && <SiMongodb className="w-8 h-8 text-green-600/20" />}
            {i % 4 === 3 && <SiJavascript className="w-8 h-8 text-yellow-400/20" />}
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-12 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Live Code Showcase</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Watch real code from my projects come to life with syntax highlighting and animations
          </p>
        </div>

        {/* VS Code Interface */}
        <div className={`max-w-5xl mx-auto ${isVisible ? 'animate-scale-in' : 'opacity-0'}`}>
          <div className="bg-card/30 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden shadow-glow">
            {/* Editor Header */}
            <div className="bg-background/80 border-b border-border/50 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Visual Studio Code</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {codeSnippets.map((snippet, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveCode(index)}
                    className={`flex items-center gap-2 px-3 py-1 rounded-lg transition-all ${
                      activeCode === index 
                        ? 'bg-primary/20 text-primary' 
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <snippet.icon className="w-4 h-4" />
                    <span className="text-sm hidden sm:inline">{snippet.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Code Editor */}
            <div className="relative">
              <div className="absolute top-4 left-4 flex items-center gap-2 text-sm">
                <Icon className={`w-5 h-5 ${currentSnippet.color}`} />
                <span className="text-muted-foreground">{currentSnippet.title}</span>
              </div>
              
              <pre 
                ref={codeRef}
                className="p-6 pt-12 overflow-x-auto text-sm md:text-base font-mono bg-background/50"
              >
                <code className="language-javascript">
                  {currentSnippet.code.split('\n').map((line, index) => (
                    <div
                      key={index}
                      className={`transition-all duration-300 ${
                        index < currentLine 
                          ? 'opacity-100 translate-x-0' 
                          : 'opacity-0 -translate-x-4'
                      }`}
                    >
                      <span className="text-muted-foreground/50 mr-4 select-none">
                        {(index + 1).toString().padStart(2, '0')}
                      </span>
                      <span className="text-foreground" dangerouslySetInnerHTML={{
                        __html: line
                          .replace(/const|let|var|function|return|async|await|try|catch|if|else/g, '<span class="text-purple-400">$&</span>')
                          .replace(/(['"])([^'"]*)\1/g, '<span class="text-green-400">$&</span>')
                          .replace(/\/\/.*/g, '<span class="text-muted-foreground/60 italic">$&</span>')
                          .replace(/\d+/g, '<span class="text-blue-400">$&</span>')
                      }} />
                    </div>
                  ))}
                </code>
              </pre>

              {/* Blinking Cursor */}
              <div className="absolute top-12 right-6 w-2 h-5 bg-primary animate-pulse" />
            </div>

            {/* Terminal Output */}
            <div className="bg-background/80 border-t border-border/50 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Terminal</span>
                </div>
                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="btn-primary px-4 py-2 text-sm flex items-center gap-2"
                >
                  <Play className={`w-4 h-4 ${isRunning ? 'animate-spin' : ''}`} />
                  {isRunning ? 'Running...' : 'Run Code'}
                </button>
              </div>
              {isRunning && (
                <div className="mt-3 font-mono text-sm">
                  <div className="text-green-400 animate-typewriter">
                    $ node {currentSnippet.title.toLowerCase().replace(' ', '-')}.js
                  </div>
                  <div className="text-muted-foreground mt-1 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                    ✓ Code executed successfully
                  </div>
                  <div className="text-blue-400 mt-1 animate-fade-in" style={{ animationDelay: '1s' }}>
                    Output: Server running on port 3000...
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Code Stats */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {[
            { label: 'Lines of Code', value: '50K+', icon: Code2 },
            { label: 'Projects', value: '20+', icon: FaReact },
            { label: 'Technologies', value: '15+', icon: FaNodeJs },
            { label: 'Commits', value: '500+', icon: SiMongodb }
          ].map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center p-4 bg-card/20 backdrop-blur-sm rounded-lg border border-border/30 ${
                isVisible ? 'animate-scale-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodeAnimation;