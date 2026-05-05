import { PROFILE_DATA } from '../data';

export default function Profile() {
  return (
    <div className="w-full">
      <div className="pt-[72px] pb-12 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#00d4ff]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            Advanced <span className="text-[#00d4ff]">Profile</span>
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[600px] mx-auto">
            The complete Wireshark expert configuration — color rules, custom columns, and 100+ saved filters.
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5">
            <h3 className="text-[15px] font-bold mb-1 tracking-[-0.3px] flex items-center gap-2">🎨 Color Rules ({PROFILE_DATA.colors.length})</h3>
            <p className="text-xs text-[#8fa3c0] mb-3 leading-[1.6]">Applied automatically — problems glow red/orange before you filter anything.</p>
            
            <div className="space-y-0 text-xs">
              {PROFILE_DATA.colors.map((c, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-2 py-1.5 border-b border-white/10 last:border-b-0 text-[11px]">
                  <div className="flex items-center gap-2 flex-1">
                    <div className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: c.chip }}></div>
                    <span className="text-[#8fa3c0]">{c.lbl}</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#4d6278] sm:text-right">{c.f.substring(0,25)}…</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0d1320] rounded-xl border border-white/10 p-5">
            <h3 className="text-[15px] font-bold mb-1 tracking-[-0.3px] flex items-center gap-2">📋 Custom Columns</h3>
            <p className="text-xs text-[#8fa3c0] mb-3 leading-[1.6]">TCP RTT, DNS Time, HTTP Time, TCP Window, TTL — the power columns.</p>
            
            <div className="space-y-0 text-xs">
              {PROFILE_DATA.columns.map((c, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-2 py-1.5 border-b border-white/10 last:border-b-0 text-[11px]">
                  <span className={`font-mono text-[11px] \${c.n.includes('★') ? 'text-[#00d4ff] font-bold' : 'text-[#8fa3c0]'} flex-1`}>{c.n}</span>
                  <span className="font-mono text-[10px] text-[#4d6278]">{c.why}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#00d4ff]/[0.08] to-[#00ff9d]/[0.05] border border-[#00d4ff]/25 rounded-xl p-7 text-center mt-6">
          <h3 className="text-xl font-extrabold mb-2">Download the Profile</h3>
          <p className="text-[#8fa3c0] text-[13px] mb-5">Import directly into Wireshark — Edit → Configuration Profiles → Import from ZIP</p>
          <button 
            onClick={() => alert('Profile ZIP download — deploy this site and add the ZIP file to your repo root!')}
            className="px-7 py-3 rounded-md bg-[#00d4ff] text-[#080c14] text-[13px] font-bold tracking-[0.5px] hover:bg-[#00eeff] transition-colors"
          >
            Download Profile ZIP
          </button>
        </div>

        <div className="my-8 h-px bg-white/10"></div>
        
        <h3 className="text-lg font-bold mb-4">Recommended First-Capture Workflow</h3>
        <div className="flex flex-col gap-0">
          {PROFILE_DATA.workflow.map((s, i) => (
            <div key={i} className="flex gap-3 py-2.5 border-b border-white/10 last:border-b-0">
              <div className="w-6 h-6 rounded-full bg-[#00d4ff]/15 border border-[#00d4ff]/30 text-[#00d4ff] text-[11px] font-bold flex items-center justify-center shrink-0 font-mono">
                {s.n}
              </div>
              <div>
                <h4 className="text-[13px] font-semibold mb-0.5">{s.t}</h4>
                <p className="text-[11px] text-[#8fa3c0] leading-[1.5] break-words">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
