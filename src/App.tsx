import { useState, useEffect } from 'react';
import Home from './components/Home';
import Filters from './components/Filters';
import Scenarios from './components/Scenarios';
import Learning from './components/Learning';
import ProxySG from './components/ProxySG';
import Profile from './components/Profile';
import CaptureSetup from './components/CaptureSetup';
import Forensics from './components/Forensics';
import ThreatHunting from './components/ThreatHunting';
import Protocols from './components/Protocols';
import Automation from './components/Automation';
import AiIntegration from './components/AiIntegration';
import Analytics from './components/Analytics';
import TcpVisualizer from './components/TcpVisualizer';
import FilterBuilder from './components/FilterBuilder';

export default function App() {
  const [currentSection, setCurrentSection] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentSection]);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'filters', label: 'Filters' },
    { id: 'scenarios', label: 'Scenarios' },
    { id: 'learning', label: 'Learning' },
    { id: 'capture', label: 'CLI & Tapping' },
    { id: 'forensics', label: 'Forensics' },
    { id: 'threats', label: 'Threat Hunting' },
    { id: 'protocols', label: 'Adv. Protocols' },
    { id: 'automation', label: 'Automation' },
    { id: 'ai', label: 'AI' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'tcp_visualizer', label: 'TCP Viz' },
    { id: 'builder', label: 'Filter Builder' },
    { id: 'proxysg', label: 'ProxySG' },
    { id: 'profile', label: 'Profile' },
  ];

  return (
    <div className="min-h-screen bg-[#080c14] text-[#e2eaf8] font-sans selection:bg-[#00d4ff]/30 selection:text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#080c14]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-[58px] flex items-center">
          <button 
            onClick={() => setCurrentSection('home')}
            className="font-mono text-sm font-bold text-[#00d4ff] flex items-center gap-2 mr-8 whitespace-nowrap bg-transparent cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#00d4ff] animate-blink"></span>
            WIRE<span className="text-white">SHARK</span>.REF
          </button>
          
          <div className="flex gap-0.5 flex-1 overflow-x-auto scrollbar-hide">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentSection(item.id)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors tracking-[0.5px] uppercase border-none \${currentSection === item.id ? 'text-[#00d4ff] bg-[#00d4ff]/[0.08]' : 'text-[#8fa3c0] bg-transparent hover:text-[#00d4ff] hover:bg-[#00d4ff]/5'}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          <button 
            onClick={() => setCurrentSection('filters')}
            className="ml-auto px-4 py-2 rounded-md bg-[#00d4ff] text-[#080c14] text-[11px] font-bold tracking-[0.8px] uppercase whitespace-nowrap hover:bg-[#00eeff] transition-colors hidden sm:block"
          >
            Filter Lookup →
          </button>
        </div>
      </nav>

      <main className="pt-[58px]">
        {currentSection === 'home' && <Home onNavigate={setCurrentSection} />}
        {currentSection === 'filters' && <Filters />}
        {currentSection === 'scenarios' && <Scenarios />}
        {currentSection === 'learning' && <Learning />}
        {currentSection === 'capture' && <CaptureSetup />}
        {currentSection === 'forensics' && <Forensics />}
        {currentSection === 'threats' && <ThreatHunting />}
        {currentSection === 'protocols' && <Protocols />}
        {currentSection === 'automation' && <Automation />}
        {currentSection === 'ai' && <AiIntegration />}
        {currentSection === 'analytics' && <Analytics />}
        {currentSection === 'tcp_visualizer' && <TcpVisualizer />}
        {currentSection === 'builder' && <FilterBuilder />}
        {currentSection === 'proxysg' && <ProxySG />}
        {currentSection === 'profile' && <Profile />}
      </main>

      <footer className="border-t border-white/10 py-8 px-6 mt-16 text-center">
        <div className="font-mono text-sm font-bold text-[#00d4ff] mb-2">● WIRESHARK.REF</div>
        <p className="text-xs text-[#4d6278]">
          Advanced network troubleshooting reference for engineers.<br />
          Filters, scenarios, and workflows for Wireshark 3.6+
        </p>
      </footer>
    </div>
  );
}
