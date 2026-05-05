import { useState, useMemo } from 'react';
import { SCENARIOS } from '../data';
import { Copy, Check } from 'lucide-react';

export default function Scenarios() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedIndex, setCopiedIndex] = useState<number | string | null>(null);

  const categories = useMemo(() => Array.from(new Set(SCENARIOS.map(s => s.cat))), []);
  const activeScenario = SCENARIOS[activeIdx];

  const copyToClipboard = (text: string, id: number | string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
    <div className="w-full">
      <div className="pt-[72px] pb-12 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#00d4ff]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            Real-World <span className="text-[#00d4ff]">Scenarios</span>
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[600px] mx-auto">
            21 production scenarios with filters, diagnosis steps, root causes, and fixes.
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6 items-start">
          <div className="md:sticky md:top-[78px] bg-[#0d1320] rounded-xl border border-white/10 overflow-hidden max-h-[80vh] overflow-y-auto">
            {categories.map(cat => {
              const catScenarios = SCENARIOS.filter(s => s.cat === cat);
              return (
                <div key={cat}>
                  <div className="px-3.5 py-2 text-[9px] font-bold tracking-[2px] uppercase text-[#4d6278] bg-[#111a2e] border-b border-white/10">
                    {cat}
                  </div>
                  {catScenarios.map((s) => {
                    const idx = SCENARIOS.indexOf(s);
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={idx}
                        onClick={() => setActiveIdx(idx)}
                        className={`block w-full px-3.5 py-2.5 bg-transparent border-none text-[12px] font-sans cursor-pointer text-left border-b border-white/10 transition-colors tracking-[0.2px] \${isActive ? 'bg-[#00d4ff]/10 text-[#00d4ff] border-l-2 border-l-[#00d4ff]' : 'text-[#8fa3c0] hover:bg-[#00d4ff]/5 hover:text-[#00d4ff]'}`}
                      >
                        {s.title}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>

          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-7">
            <div className="mb-5 pb-5 border-b border-white/10">
              <h3 className="text-[22px] font-extrabold mb-1.5 tracking-[-0.5px]">{activeScenario.title}</h3>
              <p className="text-[#8fa3c0] text-[13px] leading-[1.6]">{activeScenario.desc}</p>
              
              <div className="flex gap-1.5 flex-wrap mt-2.5">
                {activeScenario.pills?.map((p, i) => {
                  let cls = '';
                  if (p === 'critical' || p === 'security' || p === 'mitm') {
                    cls = 'bg-[#ff4f5e]/10 text-[#ff4f5e] border-[#ff4f5e]/30';
                  } else if (p === 'performance' || p === 'latency') {
                    cls = 'bg-[#ffb020]/10 text-[#ffb020] border-[#ffb020]/25';
                  } else {
                    cls = 'bg-[#00d4ff]/10 text-[#00d4ff] border-[#00d4ff]/25';
                  }
                  return (
                    <span key={i} className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-[0.5px] border uppercase \${cls}`}>
                      {p}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mb-4 text-[#00d4ff]">
              <div className="px-3.5 py-2 text-[10px] font-bold tracking-[1.5px] uppercase bg-[#00d4ff]/10 flex items-center gap-2 rounded-t-md">
                🔍 Wireshark Filters
              </div>
              <div className="px-3.5 py-3 text-[13px] leading-[1.7] border border-t-0 border-[#00d4ff]/15 bg-[#00d4ff]/[0.03] text-[#e2eaf8] rounded-b-md">
                {activeScenario.filters.map((f, i) => (
                  <div key={i} className="flex justify-between items-center py-1 border-b border-white/5 last:border-0 group">
                    <span className="font-mono text-xs cursor-pointer hover:text-[#00d4ff] break-all mr-4">{f}</span>
                    <button 
                      onClick={() => copyToClipboard(f, i)}
                      className={`p-1.5 rounded bg-transparent border \${copiedIndex === i ? 'border-[#00ff9d] text-[#00ff9d]' : 'border-white/10 text-[#4d6278] opacity-0 group-hover:opacity-100'} hover:border-[#00d4ff] hover:text-[#00d4ff] transition-all`}
                    >
                      {copiedIndex === i ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-4 text-[#ffb020]">
              <div className="px-3.5 py-2 text-[10px] font-bold tracking-[1.5px] uppercase bg-[#ffb020]/10 flex items-center gap-2 rounded-t-md">
                👁 What to look for
              </div>
              <div className="px-3.5 py-3 text-[13px] leading-[1.7] border border-t-0 border-[#ffb020]/15 bg-[#ffb020]/[0.02] text-[#8fa3c0] rounded-b-md">
                {activeScenario.look}
              </div>
            </div>

            <div className="mb-4 text-[#ff4f5e]">
              <div className="px-3.5 py-2 text-[10px] font-bold tracking-[1.5px] uppercase bg-[#ff4f5e]/10 flex items-center gap-2 rounded-t-md">
                ⚠ Root causes
              </div>
              <div className="px-3.5 py-3 text-[13px] leading-[1.7] border border-t-0 border-[#ff4f5e]/15 bg-[#ff4f5e]/[0.02] text-[#8fa3c0] rounded-b-md">
                <ul className="list-none space-y-1">
                  {activeScenario.causes?.map((c, i) => (
                    <li key={i} className="flex items-start before:content-['●'] before:text-[#ff4f5e] before:mr-2 before:text-[10px] before:leading-relaxed">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mb-4 text-[#00ff9d]">
              <div className="px-3.5 py-2 text-[10px] font-bold tracking-[1.5px] uppercase bg-[#00ff9d]/[0.08] flex items-center gap-2 rounded-t-md">
                ✅ How to fix
              </div>
              <div className="px-3.5 py-3 text-[13px] leading-[1.7] border border-t-0 border-[#00ff9d]/[0.12] bg-[#00ff9d]/[0.02] text-[#8fa3c0] rounded-b-md">
                {activeScenario.fix}
              </div>
            </div>

            {activeScenario.aiPrompt && (
              <div className="text-[#a855f7]">
                <div className="px-3.5 py-2 text-[10px] font-bold tracking-[1.5px] uppercase bg-[#a855f7]/10 flex items-center justify-between rounded-t-md">
                  <div className="flex items-center gap-2">
                    🤖 Ready-to-use AI Prompt
                  </div>
                  <button 
                    onClick={() => copyToClipboard(activeScenario.aiPrompt!, 'prompt')}
                    className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-[9px] uppercase tracking-wider transition-all \${copiedIndex === 'prompt' ? 'bg-[#00ff9d]/20 text-[#00ff9d]' : 'bg-black/20 text-[#a855f7]/80 hover:bg-[#a855f7]/20 hover:text-[#a855f7]'}`}
                  >
                    {copiedIndex === 'prompt' ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy Prompt</>}
                  </button>
                </div>
                <div className="px-3.5 py-3 text-[13px] leading-[1.7] border border-t-0 border-[#a855f7]/20 bg-[#a855f7]/[0.03] text-[#e2eaf8] rounded-b-md italic whitespace-pre-wrap">
                  "{activeScenario.aiPrompt}"
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
