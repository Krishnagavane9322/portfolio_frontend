import { useEffect, useRef, useState } from 'react';
import { Download, FileText, Eye } from 'lucide-react';

const Resume = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [downloadCount, setDownloadCount] = useState(1234);
  const sectionRef = useRef<HTMLElement>(null);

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

  const handleDownload = () => {
    // Increment download counter
    setDownloadCount(prev => prev + 1);

    // Trigger PDF download from public folder
    const link = document.createElement("a");
    link.href = "/Krishna_Resume.pdf"; // make sure file exists in public folder
    link.download = "Krushana_Gavane_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePreview = () => {
    // Open resume in new browser tab
    window.open("/Krishna_Resume.pdf", "_blank");
  };

  return (
    <section 
      ref={sectionRef}
      id="resume" 
      className="py-20 relative overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className={`text-center mb-12 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Professional Resume</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Download my complete resume for detailed information about my skills, experience, and achievements
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Resume Preview Card */}
          <div className={`bg-card/30 backdrop-blur-sm border border-border/50 rounded-2xl p-8 ${isVisible ? 'animate-scale-in' : 'opacity-0'}`}>
            {/* Animated PDF Icon */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-primary rounded-full blur-2xl opacity-30 animate-pulse-glow" />
                <FileText className="w-24 h-24 text-primary relative animate-float" />
              </div>
            </div>

            {/* Resume Info */}
            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold mb-2">Krushana Gavane</h3>
              <p className="text-muted-foreground">MERN Stack Developer</p>
              <div className="flex items-center justify-center gap-4 mt-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  PDF Format
                </span>
                <span>•</span>
                <span>2 Pages</span>
                <span>•</span>
                <span className="text-primary">{downloadCount.toLocaleString()} Downloads</span>
              </div>
            </div>

            {/* Resume Preview */}
            <div className="bg-background/50 rounded-lg p-6 mb-8 border border-border/30">
              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Education</h4>
                    <p className="text-muted-foreground">B.E. Computer Engineering</p>
                    <p className="text-muted-foreground text-xs">SPPU • 2021-2026 • CGPA: 7.0</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Experience</h4>
                    <p className="text-muted-foreground">EY GDS & Edunet Foundation</p>
                    <p className="text-muted-foreground text-xs">Goldman Sachs Job Simulation</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">Key Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {['React.js', 'Node.js', 'MongoDB', 'Express.js', 'MYSQL', 'Python', 'JavaScript'].map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleDownload}
                className="btn-primary group flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                Download Resume
              </button>
              <button
                onClick={handlePreview}
                className="btn-glass flex items-center justify-center gap-2"
              >
                <Eye className="w-5 h-5" />
                Preview Full Resume
              </button>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Last updated: December 2024 • Available in PDF format
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
