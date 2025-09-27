import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import CodeAnimation from '@/components/CodeAnimation';
import Projects from '@/components/Projects';
import Resume from '@/components/Resume';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';

const Index = () => {
  return (
    <div className="min-h-screen content-wrapper">
      {/* Liquid Glass Animation Background */}
      <div 
        data-us-project="L8XALYidHEvWpJ1aqlI5" 
        className="liquid-glass-bg"
        aria-hidden="true"
      />
      
      <ScrollProgress />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <CodeAnimation />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;