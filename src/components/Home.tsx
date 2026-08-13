import { useState, useEffect } from 'react';
import CommunityCard from './CommunityCard';
import CourseCard from './CourseCard';

export default function Home({ onNavigate }: { onNavigate: (section: string) => void }) {
  const [packets, setPackets] = useState<{ id: number, w: number, dur: number, delay: number, bottom: number, color: string }[]>([]);

  useEffect(() => {
    const colors = ['#00d4ff', '#00ff9d', '#ffb020', '#ff4f5e', '#b57aff'];
    let idCounter = 0;
    
    const interval = setInterval(() => {
      const w = 40 + Math.random() * 120;
      const delay = Math.random() * 4;
      const dur = 3 + Math.random() * 4;
      const bottom = Math.random() * 100;
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      const newPacket = { id: idCounter++, w, delay, dur, bottom, color };
      
      setPackets(prev => [...prev, newPacket].slice(-20)); // Keep max 20 packets to avoid DOM overload
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="active">
      <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20 border-b border-white/5">
        <div className="absolute inset-0 hero-grid pointer-events-none"></div>
        <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,.08)_0%,transparent_70%)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] pointer-events-none"></div>
        
        <div className="relative text-center max-w-[880px] z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00d4ff]/25 bg-[#00d4ff]/10 font-mono text-[11px] text-[#00d4ff] tracking-[1px] mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d] animate-blink"></span>
            LIVE REFERENCE · 200+ FILTERS · 21 SCENARIOS
          </div>
          
          <h1 className="text-[clamp(36px,7vw,80px)] font-extrabold leading-[1.05] tracking-[-2px] mb-5">
            The Deep-Level<br />
            <span className="bg-gradient-to-br from-[#00d4ff] to-[#00ff9d] text-transparent bg-clip-text">Wireshark</span> Reference
          </h1>
          
          <p className="text-[clamp(14px,2vw,18px)] text-[#8fa3c0] max-w-[600px] mx-auto mb-10 leading-[1.7]">
            Every filter, every scenario, every protocol — from TCP handshake failures to ProxySG ICAP inspection. Built for engineers who need answers fast.
          </p>
          
          <div className="flex gap-3 justify-center flex-wrap">
            <button 
              onClick={() => onNavigate('filters')}
              className="px-7 py-3 rounded-md bg-[#00d4ff] text-[#080c14] text-[13px] font-bold tracking-[0.5px] hover:bg-[#00eeff] hover:-translate-y-px transition-all font-sans"
            >
              Browse 200+ Filters
            </button>
            <button 
              onClick={() => onNavigate('scenarios')}
              className="px-7 py-3 rounded-md border border-[#00d4ff]/25 bg-transparent text-[#e2eaf8] text-[13px] font-semibold tracking-[0.5px] hover:border-[#00d4ff] hover:text-[#00d4ff] transition-all font-sans"
            >
              21 Real-World Scenarios
            </button>
          </div>
          
          <div className="flex gap-12 justify-center mt-16 pt-12 border-t border-white/10 flex-wrap">
            <div className="text-center">
              <div className="text-4xl font-extrabold text-[#00d4ff] font-mono tracking-[-2px]">200+</div>
              <div className="text-[11px] text-[#4d6278] uppercase tracking-[1.5px] mt-0.5">Display Filters</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-[#00d4ff] font-mono tracking-[-2px]">21</div>
              <div className="text-[11px] text-[#4d6278] uppercase tracking-[1.5px] mt-0.5">Scenarios</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-[#00d4ff] font-mono tracking-[-2px]">12</div>
              <div className="text-[11px] text-[#4d6278] uppercase tracking-[1.5px] mt-0.5">Protocol Layers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-[#00d4ff] font-mono tracking-[-2px]">5</div>
              <div className="text-[11px] text-[#4d6278] uppercase tracking-[1.5px] mt-0.5">Adv. Protocols</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-[#00d4ff] font-mono tracking-[-2px]">3</div>
              <div className="text-[11px] text-[#4d6278] uppercase tracking-[1.5px] mt-0.5">Forensics</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-[#00d4ff] font-mono tracking-[-2px]">2</div>
              <div className="text-[11px] text-[#4d6278] uppercase tracking-[1.5px] mt-0.5">Automation</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-[#00d4ff] font-mono tracking-[-2px]">2</div>
              <div className="text-[11px] text-[#4d6278] uppercase tracking-[1.5px] mt-0.5">AI Integrations</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-[#00d4ff] font-mono tracking-[-2px]">6</div>
              <div className="text-[11px] text-[#4d6278] uppercase tracking-[1.5px] mt-0.5">Analytic Tools</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-[#00d4ff] font-mono tracking-[-2px]">9</div>
              <div className="text-[11px] text-[#4d6278] uppercase tracking-[1.5px] mt-0.5">ProxySG Sections</div>
            </div>
          </div>
        </div>
        
        <div className="absolute top-[80%] left-0 right-0 h-[120px] overflow-hidden pointer-events-none opacity-50 z-0">
          {packets.map(p => (
            <div 
              key={p.id} 
              className="absolute h-0.5 rounded-[1px] animate-stream bg-white"
              style={{
                width: `\${p.w}px`, 
                bottom: `\${p.bottom}%`, 
                backgroundColor: p.color,
                animationDuration: `\${p.dur}s`,
                animationDelay: `\${p.delay}s`
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 pb-4 space-y-6">
        <CourseCard />
        <CommunityCard />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-[clamp(22px,3vw,34px)] font-extrabold tracking-[-0.8px] mb-2.5">What's covered</h2>
          <p className="text-[#8fa3c0] max-w-[500px] mx-auto">Everything you need to diagnose any network issue from first packet to root cause.</p>
        </div>
        
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5 cursor-pointer hover:border-[#00d4ff]/25 hover:-translate-y-0.5 transition-all relative overflow-hidden group" onClick={() => onNavigate('filters')}>
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-2xl mb-3">🔍</div>
            <h3 className="text-[15px] font-bold mb-1.5 tracking-[-0.3px]">Display Filter Reference</h3>
            <p className="text-xs text-[#8fa3c0] leading-[1.6]">200+ filters from Basic to Expert level — searchable by category, level, and keyword. One-click copy.</p>
          </div>
          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5 cursor-pointer hover:border-[#00d4ff]/25 hover:-translate-y-0.5 transition-all relative overflow-hidden group" onClick={() => onNavigate('scenarios')}>
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-2xl mb-3">🔥</div>
            <h3 className="text-[15px] font-bold mb-1.5 tracking-[-0.3px]">21 Real-World Scenarios</h3>
            <p className="text-xs text-[#8fa3c0] leading-[1.6]">TCP handshake fail, zero window, DNS no response, TLS failure, ARP poisoning — step-by-step diagnosis for each.</p>
          </div>
          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5 cursor-pointer hover:border-[#00d4ff]/25 hover:-translate-y-0.5 transition-all relative overflow-hidden group" onClick={() => onNavigate('learning')}>
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-2xl mb-3">📚</div>
            <h3 className="text-[15px] font-bold mb-1.5 tracking-[-0.3px]">Learning Hub</h3>
            <p className="text-xs text-[#8fa3c0] leading-[1.6]">OSI model, TCP state machine, DNS anatomy, TLS handshake, and the golden troubleshooting sequence.</p>
          </div>
          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5 cursor-pointer hover:border-[#00d4ff]/25 hover:-translate-y-0.5 transition-all relative overflow-hidden group" onClick={() => onNavigate('capture')}>
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-2xl mb-3">⚡</div>
            <h3 className="text-[15px] font-bold mb-1.5 tracking-[-0.3px]">CLI & Tapping</h3>
            <p className="text-xs text-[#8fa3c0] leading-[1.6]">BPF Capture filters, TShark CLI, Editcap, Device Capture guides (Cisco, F5, PAN), SPAN & TAP setup.</p>
          </div>
          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5 cursor-pointer hover:border-[#00d4ff]/25 hover:-translate-y-0.5 transition-all relative overflow-hidden group" onClick={() => onNavigate('forensics')}>
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-2xl mb-3">🕵️‍♂️</div>
            <h3 className="text-[15px] font-bold mb-1.5 tracking-[-0.3px]">Decryption & Forensics</h3>
            <p className="text-xs text-[#8fa3c0] leading-[1.6]">TLS Decryption keys, object extraction, hunting C2 beaconing, lateral movement, and data exfil.</p>
          </div>
          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5 cursor-pointer hover:border-[#00d4ff]/25 hover:-translate-y-0.5 transition-all relative overflow-hidden group" onClick={() => onNavigate('protocols')}>
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-2xl mb-3">🛰️</div>
            <h3 className="text-[15px] font-bold mb-1.5 tracking-[-0.3px]">Advanced Protocols</h3>
            <p className="text-xs text-[#8fa3c0] leading-[1.6]">VoIP (SIP/RTP), 802.11 Wireless, BGP/OSPF Routing, Cloud VXLAN tunnels, and SQL wire protocols.</p>
          </div>
          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5 cursor-pointer hover:border-[#00d4ff]/25 hover:-translate-y-0.5 transition-all relative overflow-hidden group" onClick={() => onNavigate('automation')}>
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-2xl mb-3">⚙️</div>
            <h3 className="text-[15px] font-bold mb-1.5 tracking-[-0.3px]">Automation & Scripts</h3>
            <p className="text-xs text-[#8fa3c0] leading-[1.6]">PyShark tutorial for python packet parsing, and Lua scripts to build custom protocol dissectors.</p>
          </div>
          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5 cursor-pointer hover:border-[#00d4ff]/25 hover:-translate-y-0.5 transition-all relative overflow-hidden group" onClick={() => onNavigate('ai')}>
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-2xl mb-3">🤖</div>
            <h3 className="text-[15px] font-bold mb-1.5 tracking-[-0.3px]">Wireshark + AI</h3>
            <p className="text-xs text-[#8fa3c0] leading-[1.6]">Feed packets into GPT/Gemini. Learn data prep (JSON), payload stripping, and automated incident triage.</p>
          </div>
          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5 cursor-pointer hover:border-[#00d4ff]/25 hover:-translate-y-0.5 transition-all relative overflow-hidden group" onClick={() => onNavigate('analytics')}>
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-2xl mb-3">📊</div>
            <h3 className="text-[15px] font-bold mb-1.5 tracking-[-0.3px]">Built-in Analytics</h3>
            <p className="text-xs text-[#8fa3c0] leading-[1.6]">Navigate massive PCAPs without filters using I/O Graphs, TCP Stream metrics, and conversation lists.</p>
          </div>
          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5 cursor-pointer hover:border-[#00d4ff]/25 hover:-translate-y-0.5 transition-all relative overflow-hidden group" onClick={() => onNavigate('tcp_visualizer')}>
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-2xl mb-3">⚡</div>
            <h3 className="text-[15px] font-bold mb-1.5 tracking-[-0.3px]">TCP Visualizer</h3>
            <p className="text-xs text-[#8fa3c0] leading-[1.6]">Interactive timeline displaying exactly what Zero Window, Retransmission, and Duplicate ACKs look like.</p>
          </div>
          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5 cursor-pointer hover:border-[#00d4ff]/25 hover:-translate-y-0.5 transition-all relative overflow-hidden group" onClick={() => onNavigate('builder')}>
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-2xl mb-3">🛠️</div>
            <h3 className="text-[15px] font-bold mb-1.5 tracking-[-0.3px]">Filter Builder</h3>
            <p className="text-xs text-[#8fa3c0] leading-[1.6]">Generate complex Wireshark display filters visually using dynamic dropdowns and logic groups.</p>
          </div>
          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5 cursor-pointer hover:border-[#00d4ff]/25 hover:-translate-y-0.5 transition-all relative overflow-hidden group" onClick={() => onNavigate('proxysg')}>
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-2xl mb-3">🛡️</div>
            <h3 className="text-[15px] font-bold mb-1.5 tracking-[-0.3px]">Broadcom ProxySG</h3>
            <p className="text-xs text-[#8fa3c0] leading-[1.6]">Explicit proxy, WCCP, SSL inspection, NTLM auth, ICAP, and bypass detection — all filter sets.</p>
          </div>
        </div>

        <div className="my-8 h-px bg-white/10"></div>
        
        <div className="bg-[#0d1320] rounded-xl border border-white/10 p-7 mt-2">
          <div className="mb-4">
            <div className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#4d6278] mb-3">Golden Troubleshooting Sequence</div>
          </div>
          <div className="flex gap-2 items-center flex-wrap">
            <div className="px-4 py-2 rounded-md bg-[#b57aff]/10 border border-[#b57aff]/30 text-[#b57aff] text-xs font-bold">1 — DNS</div>
            <div className="text-[#4d6278]">→</div>
            <div className="px-4 py-2 rounded-md bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[#00d4ff] text-xs font-bold">2 — TCP Handshake</div>
            <div className="text-[#4d6278]">→</div>
            <div className="px-4 py-2 rounded-md bg-[#ffb020]/10 border border-[#ffb020]/30 text-[#ffb020] text-xs font-bold">3 — TLS</div>
            <div className="text-[#4d6278]">→</div>
            <div className="px-4 py-2 rounded-md bg-[#00ff9d]/10 border border-[#00ff9d]/20 text-[#00ff9d] text-xs font-bold">4 — HTTP</div>
            <div className="text-[#4d6278]">→</div>
            <div className="px-4 py-2 rounded-md bg-[#ff4f5e]/10 border border-[#ff4f5e]/30 text-[#ff4f5e] text-xs font-bold">5 — Performance</div>
          </div>
          <p className="text-xs text-[#8fa3c0] mt-3.5">Always diagnose from the bottom of the protocol stack upward. A TLS error might actually be a DNS problem.</p>
        </div>
      </div>
    </div>
  );
}
