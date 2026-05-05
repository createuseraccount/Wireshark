import { useState } from 'react';
import { PROXY_TABS_DATA } from '../data';
import { Copy, Check } from 'lucide-react';

export default function ProxySG() {
  const [activeTab, setActiveTab] = useState(PROXY_TABS_DATA[0].id);
  const [copiedKeys, setCopiedKeys] = useState<{ [key: string]: boolean }>({});

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeys(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCopiedKeys(prev => ({ ...prev, [id]: false }));
    }, 1500);
  };

  return (
    <div className="w-full">
      <div className="pt-[72px] pb-12 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#00d4ff]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            Broadcom <span className="text-[#00d4ff]">ProxySG</span>
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[600px] mx-auto">
            Complete Wireshark filter reference for ProxySG troubleshooting — explicit proxy, SSL inspection, ICAP, authentication, and bypass.
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-7">
          <div className="bg-[#0d1320] border border-white/10 rounded-md p-3.5 text-center">
            <div className="text-[22px] font-bold font-mono text-[#00d4ff]">8080</div>
            <div className="text-[10px] text-[#4d6278] mt-0.5">Explicit Proxy</div>
          </div>
          <div className="bg-[#0d1320] border border-white/10 rounded-md p-3.5 text-center">
            <div className="text-[22px] font-bold font-mono text-[#00ff9d]">1344</div>
            <div className="text-[10px] text-[#4d6278] mt-0.5">ICAP Port</div>
          </div>
          <div className="bg-[#0d1320] border border-white/10 rounded-md p-3.5 text-center">
            <div className="text-[22px] font-bold font-mono text-[#ffb020]">407</div>
            <div className="text-[10px] text-[#4d6278] mt-0.5">Proxy Auth</div>
          </div>
          <div className="bg-[#0d1320] border border-white/10 rounded-md p-3.5 text-center">
            <div className="text-[22px] font-bold font-mono text-[#ff4f5e]">2049</div>
            <div className="text-[10px] text-[#4d6278] mt-0.5">WCCP v2</div>
          </div>
        </div>

        <div className="flex gap-1.5 flex-wrap mb-6">
          {PROXY_TABS_DATA.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-1.5 rounded-md border text-[12px] font-semibold transition-all font-sans \${activeTab === t.id ? 'border-[#00d4ff] bg-[#00d4ff]/10 text-[#00d4ff]' : 'border-white/10 bg-transparent text-[#4d6278] hover:text-[#e2eaf8] hover:border-[#00d4ff]/25'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="space-y-5">
          {PROXY_TABS_DATA.map(t => (
            <div key={t.id} className={`\${activeTab === t.id ? 'block' : 'hidden'}`}>
              {t.groups.map((g, i) => (
                <div key={i} className="mb-5 rounded-xl overflow-hidden border border-white/10 bg-[#080c14]">
                  <div className={`px-4 py-2.5 text-[11px] font-bold tracking-[1px] uppercase \${g.cls === 'fg-blue' ? 'bg-[#00d4ff]/10 text-[#00d4ff]' : g.cls === 'fg-amber' ? 'bg-[#ffb020]/10 text-[#ffb020]' : g.cls === 'fg-red' ? 'bg-[#ff4f5e]/10 text-[#ff4f5e]' : g.cls === 'fg-green' ? 'bg-[#00ff9d]/[0.08] text-[#00ff9d]' : 'bg-[#111a2e] text-[#4d6278]'}`}>
                    {g.head}
                  </div>
                  <div className="py-1">
                    {g.rows.map((r, rowIndex) => {
                      const uid = `\${t.id}-\${i}-\${rowIndex}`;
                      return (
                        <div key={rowIndex} className="flex flex-col md:flex-row md:items-start gap-2.5 px-4 py-2 border-t border-white/10 first:border-t-0 hover:bg-[#00d4ff]/[0.03] transition-colors group">
                          <div 
                            className="font-mono text-[11px] text-[#00d4ff] flex-1 break-all cursor-pointer leading-[1.6] py-0.5 hover:text-[#00eeff]"
                            onClick={() => copyToClipboard(r[0], uid)}
                          >
                            {r[0]}
                          </div>
                          <div className="text-[11px] text-[#8fa3c0] md:w-[240px] md:shrink-0 leading-[1.5] py-0.5">
                            {r[1]}
                          </div>
                          <div className="shrink-0 mt-2 md:mt-0">
                            <button 
                              onClick={() => copyToClipboard(r[0], uid)}
                              className={`px-2 py-0.5 rounded border font-mono text-[10px] transition-colors whitespace-nowrap \${copiedKeys[uid] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/[0.08]' : 'border-white/10 bg-transparent text-[#4d6278] hover:border-[#00d4ff] hover:text-[#00d4ff]'}`}
                            >
                              {copiedKeys[uid] ? 'copied!' : 'copy'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
