import { useState, useMemo } from 'react';
import { FILTERS, Level, FilterData } from '../data';
import { Copy, Check } from 'lucide-react';

const LVL_MAP: Record<Level, string> = { b: 'Basic', i: 'Intermediate', a: 'Advanced', x: 'Expert' };
const LVL_CLS: Record<Level, string> = { 
  b: 'bg-[#00d4ff]/10 text-[#00d4ff]', 
  i: 'bg-[#00ff9d]/10 text-[#00ff9d]', 
  a: 'bg-[#ffb020]/10 text-[#ffb020]', 
  x: 'bg-[#ff4f5e]/10 text-[#ff4f5e]' 
};
const CATS = Array.from(new Set(FILTERS.map(f => f[4])));

export default function Filters() {
  const [activeLvl, setActiveLvl] = useState<string>('');
  const [activeCat, setActiveCat] = useState<string>('');
  const [search, setSearch] = useState<string>('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const filteredData = useMemo(() => {
    const q = search.toLowerCase();
    return FILTERS.filter(r => {
      if (activeLvl && r[3] !== activeLvl) return false;
      if (activeCat && r[4] !== activeCat) return false;
      if (q && !r.join(' ').toLowerCase().includes(q)) return false;
      return true;
    });
  }, [activeLvl, activeCat, search]);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
    <div className="w-full">
      <div className="pt-[72px] pb-12 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#00d4ff]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            Display <span className="text-[#00d4ff]">Filter</span> Reference
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[600px] mx-auto">
            200+ filters from Basic to Expert — searchable, categorized, one-click copy.
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="relative max-w-[640px] mx-auto mb-8">
          <input 
            type="text" 
            placeholder="Search filters, descriptions, protocols..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full py-3 pr-12 pl-4 rounded-md border border-[#00d4ff]/25 bg-[#0d1320] text-[#e2eaf8] font-mono text-[13px] outline-none transition-all focus:border-[#00d4ff] focus:bg-[#111a2e]"
          />
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#4d6278] text-base">⌕</span>
        </div>
        
        <div className="flex gap-1.5 flex-wrap justify-center mb-7">
          <button onClick={() => setActiveLvl('')} className={`px-3.5 py-1.5 rounded-full border text-[11px] font-semibold tracking-[0.5px] uppercase font-sans transition-all \${!activeLvl ? 'border-[#00d4ff] bg-[#00d4ff]/10 text-[#00d4ff]' : 'border-white/10 bg-transparent text-[#4d6278] hover:text-[#e2eaf8] hover:border-[#00d4ff]/25'}`}>All Levels</button>
          <button onClick={() => setActiveLvl('b')} className={`px-3.5 py-1.5 rounded-full border text-[11px] font-semibold tracking-[0.5px] uppercase font-sans transition-all \${activeLvl === 'b' ? 'border-[#00d4ff] bg-[#00d4ff]/10 text-[#00d4ff]' : 'border-white/10 bg-transparent text-[#4d6278] hover:text-[#e2eaf8] hover:border-[#00d4ff]/25'}`}>Basic</button>
          <button onClick={() => setActiveLvl('i')} className={`px-3.5 py-1.5 rounded-full border text-[11px] font-semibold tracking-[0.5px] uppercase font-sans transition-all \${activeLvl === 'i' ? 'border-[#00d4ff] bg-[#00d4ff]/10 text-[#00d4ff]' : 'border-white/10 bg-transparent text-[#4d6278] hover:text-[#e2eaf8] hover:border-[#00d4ff]/25'}`}>Intermediate</button>
          <button onClick={() => setActiveLvl('a')} className={`px-3.5 py-1.5 rounded-full border text-[11px] font-semibold tracking-[0.5px] uppercase font-sans transition-all \${activeLvl === 'a' ? 'border-[#00d4ff] bg-[#00d4ff]/10 text-[#00d4ff]' : 'border-white/10 bg-transparent text-[#4d6278] hover:text-[#e2eaf8] hover:border-[#00d4ff]/25'}`}>Advanced</button>
          <button onClick={() => setActiveLvl('x')} className={`px-3.5 py-1.5 rounded-full border text-[11px] font-semibold tracking-[0.5px] uppercase font-sans transition-all \${activeLvl === 'x' ? 'border-[#00d4ff] bg-[#00d4ff]/10 text-[#00d4ff]' : 'border-white/10 bg-transparent text-[#4d6278] hover:text-[#e2eaf8] hover:border-[#00d4ff]/25'}`}>Expert</button>
        </div>
        
        <div className="flex gap-1.5 flex-wrap justify-center mb-7">
          <button onClick={() => setActiveCat('')} className={`px-3.5 py-1.5 rounded-full border text-[11px] font-semibold tracking-[0.5px] uppercase font-sans transition-all \${!activeCat ? 'border-[#00d4ff] bg-[#00d4ff]/10 text-[#00d4ff]' : 'border-white/10 bg-transparent text-[#4d6278] hover:text-[#e2eaf8] hover:border-[#00d4ff]/25'}`}>All Categories</button>
          {CATS.map(cat => (
            <button key={cat} onClick={() => setActiveCat(cat)} className={`px-3.5 py-1.5 rounded-full border text-[11px] font-semibold tracking-[0.5px] uppercase font-sans transition-all \${activeCat === cat ? 'border-[#00d4ff] bg-[#00d4ff]/10 text-[#00d4ff]' : 'border-white/10 bg-transparent text-[#4d6278] hover:text-[#e2eaf8] hover:border-[#00d4ff]/25'}`}>{cat}</button>
          ))}
        </div>
        
        <div className="font-mono text-[11px] text-[#4d6278] mb-3 text-center">
          Showing {filteredData.length} of {FILTERS.length} filters
        </div>
        
        {filteredData.length === 0 ? (
          <div className="p-12 text-center text-[#4d6278] font-mono text-[13px]">
            No filters match. Try different keywords.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full border-collapse">
              <thead className="bg-[#111a2e]">
                <tr>
                  <th className="p-3.5 text-left text-[10px] font-bold tracking-[1.5px] uppercase text-[#4d6278] border-b border-white/10 whitespace-nowrap w-[34%]">Filter</th>
                  <th className="p-3.5 text-left text-[10px] font-bold tracking-[1.5px] uppercase text-[#4d6278] border-b border-white/10 whitespace-nowrap w-[28%]">What it shows</th>
                  <th className="p-3.5 text-left text-[10px] font-bold tracking-[1.5px] uppercase text-[#4d6278] border-b border-white/10 whitespace-nowrap w-[24%]">When to use</th>
                  <th className="p-3.5 text-left text-[10px] font-bold tracking-[1.5px] uppercase text-[#4d6278] border-b border-white/10 whitespace-nowrap w-[7%]">Level</th>
                  <th className="p-3.5 text-left text-[10px] font-bold tracking-[1.5px] uppercase text-[#4d6278] border-b border-white/10 whitespace-nowrap w-[7%]">Category</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((r, i) => (
                  <tr key={i} className="border-b border-white/10 hover:bg-[#00d4ff]/[0.03] transition-colors group">
                    <td className="p-3.5 align-top">
                      <div className="flex justify-between items-start">
                        <div 
                          className="font-mono text-xs text-[#00d4ff] cursor-pointer break-all leading-[1.6] hover:text-[#00eeff]" 
                          onClick={() => copyToClipboard(r[0], i)}
                        >
                          {r[0]}
                        </div>
                        <button 
                          onClick={() => copyToClipboard(r[0], i)}
                          className={`ml-2 p-1.5 rounded-md border \${copiedIndex === i ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/10' : 'border-white/10 text-[#4d6278] bg-transparent opacity-0 group-hover:opacity-100'} hover:border-[#00d4ff] hover:text-[#00d4ff] transition-all whitespace-nowrap`}
                        >
                          {copiedIndex === i ? <Check size={12} /> : <Copy size={12} />}
                        </button>
                      </div>
                    </td>
                    <td className="p-3.5 align-top"><div className="text-xs text-[#8fa3c0] leading-[1.5]">{r[1]}</div></td>
                    <td className="p-3.5 align-top"><div className="text-[11px] text-[#4d6278] italic leading-[1.4]">{r[2]}</div></td>
                    <td className="p-3.5 align-top"><span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap \${LVL_CLS[r[3]]}`}>{LVL_MAP[r[3]]}</span></td>
                    <td className="p-3.5 align-top"><span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#111a2e] text-[#4d6278] font-mono">{r[4]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
