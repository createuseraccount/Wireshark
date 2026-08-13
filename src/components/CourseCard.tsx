import React, { useState } from 'react';
import { GraduationCap, ExternalLink, Check, Copy, Sparkles, Star, ShieldCheck, Video, Tag, Award, PlayCircle } from 'lucide-react';

export default function CourseCard({ variant = 'full' }: { variant?: 'full' | 'banner' | 'compact' }) {
  const [copied, setCopied] = useState(false);
  const referralCode = 'FE112B7F1FC8DCD88DD3';
  const courseUrl = `https://www.udemy.com/course/wireshark-enterprise-network-troubleshooting/?referralCode=${referralCode}`;

  const handleCopyCode = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const courseHighlights = [
    { icon: <Video size={16} className="text-[#a435f0]" />, text: 'Complete On-Demand Video Training' },
    { icon: <ShieldCheck size={16} className="text-[#00ff9d]" />, text: 'Enterprise Vendor Labs (Cisco, PAN, F5, Zscaler)' },
    { icon: <Star size={16} className="text-[#ffb020]" />, text: 'Deep TCP Dissection & PCAP Forensics' },
    { icon: <Award size={16} className="text-[#00d4ff]" />, text: 'Certificate of Completion Included' },
  ];

  if (variant === 'compact') {
    return (
      <div className="bg-gradient-to-r from-[#a435f0]/15 via-[#6e25be]/10 to-[#00d4ff]/10 border border-[#a435f0]/30 rounded-2xl p-4 shadow-lg backdrop-blur-md">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#a435f0] to-[#6e25be] flex items-center justify-center text-white shrink-0 shadow-md shadow-[#a435f0]/20">
              <GraduationCap size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-[var(--text-main)] font-sans">
                  Udemy Masterclass: Wireshark Enterprise
                </h4>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#a435f0]/20 text-[#d896ff] font-bold border border-[#a435f0]/30">
                  Course
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Master enterprise packet analysis & vendor troubleshooting on Udemy with coupon <span className="font-mono text-[#00ff9d] font-bold">{referralCode}</span>
              </p>
            </div>
          </div>

          <a
            href={courseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-[#a435f0] hover:bg-[#8722cd] text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-md shadow-[#a435f0]/25 hover:scale-105"
          >
            <PlayCircle size={14} />
            Enroll on Udemy
            <ExternalLink size={12} className="opacity-70" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gradient-to-br from-[#120a21] via-[#160c2b] to-[#0a0714] border border-[#a435f0]/40 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl backdrop-blur-xl group">
      {/* BACKGROUND GLOW */}
      <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#a435f0]/15 blur-3xl pointer-events-none group-hover:bg-[#a435f0]/20 transition-all"></div>
      <div className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-[#00d4ff]/10 blur-3xl pointer-events-none"></div>

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        
        {/* LEFT CONTENT */}
        <div className="space-y-4 max-w-2xl">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#a435f0]/40 bg-[#a435f0]/15 text-[#d896ff] font-mono text-xs font-bold uppercase tracking-wider">
              <GraduationCap size={14} className="text-[#a435f0]" />
              <span>Official Udemy Course</span>
            </div>
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#ffb020]/15 border border-[#ffb020]/30 text-[#ffb020] text-xs font-bold">
              <Star size={12} fill="currentColor" />
              <span>Instructor Referral Discount</span>
            </div>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)] tracking-tight font-sans leading-tight">
            🎓 Wireshark Enterprise Network Troubleshooting
          </h3>

          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            Take your packet analysis skills to an enterprise level. Master real-world troubleshooting across Cisco, Palo Alto, F5 BIG-IP, Zscaler, and Broadcom ProxySG with hands-on PCAP lab walkthroughs.
          </p>

          {/* HIGHLIGHTS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            {courseHighlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs font-medium text-[var(--text-main)]">
                <span className="shrink-0">{h.icon}</span>
                <span>{h.text}</span>
              </div>
            ))}
          </div>

          {/* COUPON BAR */}
          <div className="flex items-center gap-3 pt-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/40 border border-[#a435f0]/30 text-xs font-mono">
              <Tag size={14} className="text-[#a435f0]" />
              <span className="text-[var(--text-muted)]">Referral Code:</span>
              <span className="text-[#00ff9d] font-bold tracking-wider">{referralCode}</span>
            </div>
            <button
              onClick={handleCopyCode}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-[var(--text-muted)] hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
              title="Copy referral coupon code"
            >
              {copied ? (
                <>
                  <Check size={12} className="text-[#00ff9d]" />
                  <span className="text-[#00ff9d] font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* RIGHT ACTION CARD */}
        <div className="w-full lg:w-auto shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3 min-w-[270px] bg-[#0c0717]/85 p-5 rounded-2xl border border-[#a435f0]/35 shadow-2xl">
          <div className="flex items-center gap-3 pb-3 border-b border-white/10">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#a435f0] to-[#6e25be] flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#a435f0]/30">
              <GraduationCap size={24} />
            </div>
            <div>
              <div className="text-xs font-mono uppercase text-[#d896ff] font-bold">Udemy Online Course</div>
              <div className="text-sm font-bold text-white">Lifetime Access</div>
            </div>
          </div>

          <a
            href={courseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#a435f0] to-[#7c22cc] hover:from-[#b146fc] hover:to-[#8c26e6] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#a435f0]/35 flex items-center justify-center gap-2 group/btn cursor-pointer"
          >
            <PlayCircle size={18} className="group-hover/btn:scale-110 transition-transform" />
            <span>Enroll Course on Udemy</span>
            <ExternalLink size={14} className="opacity-80" />
          </a>

          <div className="text-[11px] text-[var(--text-dim)] text-center italic">
            ⚡ Includes instructor discount code applied automatically!
          </div>
        </div>

      </div>
    </div>
  );
}
