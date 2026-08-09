import React, { useState } from 'react';
import { Send, Check, Copy, ExternalLink, ShieldCheck, Users, Zap, BookOpen, Search, Radio } from 'lucide-react';

export default function CommunityCard({ variant = 'full' }: { variant?: 'full' | 'banner' | 'compact' }) {
  const [copied, setCopied] = useState(false);
  const telegramLink = 'https://t.me/wireshark_cyb';

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(telegramLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const benefits = [
    { icon: <Zap size={16} className="text-[#00ff9d]" />, text: 'Wireshark tips & tricks' },
    { icon: <Search size={16} className="text-[#00d4ff]" />, text: 'Display filter examples' },
    { icon: <BookOpen size={16} className="text-[#ffb020]" />, text: 'Packet analysis case studies' },
    { icon: <ShieldCheck size={16} className="text-[#b57aff]" />, text: 'Networking & cybersecurity content' },
    { icon: <Radio size={16} className="text-[#00ff9d]" />, text: 'Real-world troubleshooting scenarios' },
    { icon: <Users size={16} className="text-[#00d4ff]" />, text: 'Free learning resources' },
  ];

  if (variant === 'compact') {
    return (
      <div className="bg-gradient-to-r from-[#0088cc]/15 via-[#00d4ff]/10 to-[#00ff9d]/10 border border-[#0088cc]/30 rounded-2xl p-4 shadow-lg backdrop-blur-md">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0088cc] flex items-center justify-center text-white shrink-0 shadow-md shadow-[#0088cc]/20">
              <Send size={20} className="-mr-0.5 mt-0.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-[var(--text-main)] font-sans">Wireshark Learning Community</h4>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#0088cc]/20 text-[#00d4ff] font-bold border border-[#0088cc]/30">
                  Telegram
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Join our Telegram channel for daily tips, filter examples & case studies!
              </p>
            </div>
          </div>

          <a
            href={telegramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-[#0088cc] hover:bg-[#0099e6] text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-md shadow-[#0088cc]/25 hover:scale-105"
          >
            <Send size={14} />
            Join Channel
            <ExternalLink size={12} className="opacity-70" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gradient-to-br from-[#0c1626] via-[#0d182b] to-[#080d19] border border-[#0088cc]/30 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl backdrop-blur-xl group">
      {/* BACKGROUND DECORATION */}
      <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#0088cc]/10 blur-3xl pointer-events-none group-hover:bg-[#0088cc]/15 transition-all"></div>
      <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-[#00ff9d]/10 blur-3xl pointer-events-none"></div>

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        
        {/* LEFT CONTENT */}
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#0088cc]/40 bg-[#0088cc]/15 text-[#00d4ff] font-mono text-xs font-bold uppercase tracking-wider">
            <Radio size={14} className="text-[#00ff9d] animate-pulse" />
            <span>Wireshark Learning Community</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)] tracking-tight font-sans leading-tight">
            📡 Want to improve your packet analysis & network troubleshooting skills?
          </h3>

          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            Whether you&apos;re a beginner or an experienced network engineer, join our Telegram channel for practical, real-world content to enhance your expertise every single day.
          </p>

          {/* BENEFIT GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.03] border border-white/5 text-xs font-medium text-[var(--text-main)]">
                <span className="shrink-0">{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-[var(--text-dim)] italic pt-1">
            💡 Feel free to invite your friends and colleagues who are interested in networking and cybersecurity!
          </p>
        </div>

        {/* RIGHT ACTION CARD */}
        <div className="w-full lg:w-auto shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3 min-w-[260px] bg-[#070b13]/80 p-5 rounded-2xl border border-[#0088cc]/30 shadow-xl">
          <div className="flex items-center gap-3 pb-3 border-b border-white/10">
            <div className="w-12 h-12 rounded-2xl bg-[#0088cc] flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#0088cc]/30">
              <Send size={24} className="-mr-0.5 mt-0.5" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase text-[#00d4ff] font-bold">Official Telegram</div>
              <div className="text-sm font-bold text-white">@wireshark_cyb</div>
            </div>
          </div>

          <a
            href={telegramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-[#0088cc] to-[#00a2ed] hover:from-[#0099e6] hover:to-[#00b4ff] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#0088cc]/30 flex items-center justify-center gap-2 group/btn cursor-pointer"
          >
            <Send size={16} className="group-hover/btn:translate-x-0.5 transition-transform" />
            <span>Join Telegram Channel</span>
            <ExternalLink size={14} className="opacity-80" />
          </a>

          <button
            onClick={handleCopy}
            className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-[var(--text-muted)] hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {copied ? (
              <>
                <Check size={14} className="text-[#00ff9d]" />
                <span className="text-[#00ff9d] font-bold">Link Copied!</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>Copy Channel Link</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
