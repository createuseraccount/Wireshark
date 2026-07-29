import React, { useState, useEffect } from 'react';
import { 
  Home as HomeIcon, 
  Search, 
  Layers, 
  BookOpen, 
  Terminal, 
  ShieldAlert, 
  Shield, 
  Network, 
  Cpu, 
  Bot, 
  BarChart3, 
  Activity, 
  Sliders, 
  Server, 
  User, 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';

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

interface NavGroup {
  group: string;
  items: {
    id: string;
    label: string;
    icon: React.ElementType;
    badge?: string;
  }[];
}

export default function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileOpen(false);
  }, [currentSection]);

  const navGroups: NavGroup[] = [
    {
      group: 'CORE TOOLKIT',
      items: [
        { id: 'home', label: 'Home', icon: HomeIcon },
        { id: 'filters', label: 'Filter Lookup', icon: Search, badge: 'Fast' },
        { id: 'scenarios', label: 'Scenarios', icon: Layers },
        { id: 'builder', label: 'Filter Builder', icon: Sliders },
      ]
    },
    {
      group: 'SECURITY & ANALYSIS',
      items: [
        { id: 'threats', label: 'Threat Hunting', icon: ShieldAlert, badge: 'New' },
        { id: 'forensics', label: 'Forensics', icon: Shield },
        { id: 'tcp_visualizer', label: 'TCP Visualizer', icon: Activity },
        { id: 'protocols', label: 'Adv. Protocols', icon: Network },
      ]
    },
    {
      group: 'CLI & INFRA',
      items: [
        { id: 'capture', label: 'CLI & Tapping', icon: Terminal },
        { id: 'automation', label: 'Automation', icon: Cpu },
        { id: 'proxysg', label: 'Vendor Playbooks', icon: Server, badge: '5 Vendors' },
      ]
    },
    {
      group: 'INTELLIGENCE & SETTINGS',
      items: [
        { id: 'learning', label: 'Learning Center', icon: BookOpen },
        { id: 'ai', label: 'AI Workflows', icon: Bot },
        { id: 'analytics', label: 'Analytics', icon: BarChart3 },
        { id: 'profile', label: 'Profile', icon: User },
      ]
    }
  ];

  const activeItemLabel = navGroups
    .flatMap(g => g.items)
    .find(i => i.id === currentSection)?.label || 'Overview';

  return (
    <div className="min-h-screen bg-[#080c14] text-[#e2eaf8] font-sans selection:bg-[#00d4ff]/30 selection:text-white flex flex-col lg:flex-row">
      
      {/* MOBILE TOP HEADER BAR */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 h-14 bg-[#080c14]/95 backdrop-blur-md border-b border-white/10 px-4 flex items-center justify-between">
        <button 
          onClick={() => setCurrentSection('home')}
          className="font-mono text-sm font-bold text-[#00d4ff] flex items-center gap-2 bg-transparent cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse"></span>
          WIRE<span className="text-white">SHARK</span>.REF
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#00d4ff]/10 text-[#00d4ff] border border-[#00d4ff]/20">
            {activeItemLabel}
          </span>
          <button 
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle Menu"
          >
            {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER OVERLAY BACKDROP */}
      {isMobileOpen && (
        <div 
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity"
        />
      )}

      {/* DESKTOP SIDEBAR + MOBILE DRAWER */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-50 bg-[#0b101b] border-r border-white/10 flex flex-col transition-all duration-300 ease-in-out
          ${isMobileOpen ? 'translate-x-0 w-72' : '-translate-x-full lg:translate-x-0'}
          ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}
        `}
      >
        {/* SIDEBAR LOGO & HEADER */}
        <div className="h-16 border-b border-white/10 px-5 flex items-center justify-between shrink-0">
          <button 
            onClick={() => setCurrentSection('home')}
            className="font-mono text-sm font-bold text-[#00d4ff] flex items-center gap-2.5 bg-transparent cursor-pointer overflow-hidden"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#00d4ff] animate-pulse shrink-0"></span>
            {!isCollapsed && (
              <span className="tracking-tight text-base whitespace-nowrap">
                WIRE<span className="text-white">SHARK</span>.REF
              </span>
            )}
          </button>

          {/* DESKTOP COLLAPSE TOGGLE */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex p-1.5 rounded-lg bg-white/5 border border-white/10 text-[#8fa3c0] hover:text-white hover:bg-white/10 transition-colors"
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>

          {/* MOBILE CLOSE */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg bg-white/5 text-[#8fa3c0] hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* SIDEBAR NAVIGATION LIST */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6 scrollbar-thin scrollbar-thumb-white/10">
          {navGroups.map((group, idx) => (
            <div key={idx} className="space-y-1">
              {!isCollapsed && (
                <div className="px-3 text-[10px] font-bold tracking-[1.5px] uppercase text-[#4d6278] mb-2">
                  {group.group}
                </div>
              )}

              {group.items.map(item => {
                const Icon = item.icon;
                const isActive = currentSection === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentSection(item.id)}
                    title={isCollapsed ? item.label : undefined}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group cursor-pointer relative ${
                      isActive 
                        ? 'bg-[#00d4ff]/15 text-[#00d4ff] border border-[#00d4ff]/30 shadow-lg shadow-[#00d4ff]/5' 
                        : 'text-[#8fa3c0] hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon 
                      size={18} 
                      className={`shrink-0 transition-transform group-hover:scale-110 ${
                        isActive ? 'text-[#00d4ff]' : 'text-[#8fa3c0] group-hover:text-white'
                      }`} 
                    />

                    {!isCollapsed && (
                      <span className="truncate flex-1 text-left font-medium tracking-wide">
                        {item.label}
                      </span>
                    )}

                    {!isCollapsed && item.badge && (
                      <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold tracking-wider ${
                        isActive 
                          ? 'bg-[#00d4ff]/20 text-[#00d4ff]' 
                          : 'bg-white/10 text-[#8fa3c0] group-hover:text-white'
                      }`}>
                        {item.badge}
                      </span>
                    )}

                    {/* COLLAPSED ACTIVE INDICATOR DOT */}
                    {isCollapsed && isActive && (
                      <span className="absolute right-2 w-1.5 h-1.5 rounded-full bg-[#00d4ff]"></span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* SIDEBAR FOOTER */}
        {!isCollapsed && (
          <div className="p-4 border-t border-white/10 bg-[#080c14]/50 text-center shrink-0">
            <div className="text-[11px] font-mono font-semibold text-[#00d4ff]">Wireshark 3.6+ Reference</div>
            <div className="text-[10px] text-[#4d6278] mt-0.5">Enterprise Packet Playbook</div>
          </div>
        )}
      </aside>

      {/* MAIN CONTENT AREA */}
      <div 
        className={`flex-1 min-w-0 transition-all duration-300 ease-in-out pt-14 lg:pt-0 ${
          isCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        <main className="min-h-screen">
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
    </div>
  );
}

