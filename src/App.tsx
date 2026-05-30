import { useState } from 'react';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { MainHero } from './components/sections/MainHero';
import { Philosophy } from './components/sections/Philosophy';
import { Works } from './components/sections/Works';
import { Services } from './components/sections/Services';
import { Contact } from './components/sections/Contact';

function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  // Modular routing based on state - Single Responsibility Principle
  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return <MainHero onSectionChange={setActiveSection} />;
      case 'philosophy':
        return <Philosophy />;
      case 'works':
        return <Works />;
      case 'services':
        return <Services />;
      case 'contact':
        return <Contact />;
      default:
        return <MainHero onSectionChange={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-jp-cream select-none selection:bg-jp-gold/20 selection:text-jp-dark">
      
      {/* Structural layout lines for exquisite Japanese screens appearance */}
      <div className="fixed inset-0 grid-lines opacity-100 pointer-events-none z-0" />

      {/* Persistent minimal header */}
      <Header activeSection={activeSection} onSectionChange={setActiveSection} />

      {/* Main active frame */}
      <main className="flex-grow z-10">
        <div key={activeSection} className="animate-fade-in">
          {renderContent()}
        </div>
      </main>

      {/* Persistent footer */}
      <Footer onSectionChange={setActiveSection} />
      
    </div>
  );
}

export default App;
