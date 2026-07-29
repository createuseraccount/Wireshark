import React, { useState } from 'react';
import { useTheme, THEMES, ThemeId } from '../context/ThemeContext';
import { Palette, Check, Sparkles, Terminal, Sun, Moon } from 'lucide-react';

export default function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme, themeOption } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const getThemeIcon = (id: ThemeId) => {
    switch (id) {
      case 'matrix-terminal':
        return <Terminal size={16} className="text-[#00ff66]" />;
      case 'enterprise-light':
        return <Sun size={16} className="text-[#2563eb]" />;
      case 'cyber-dark':
      default:
        return <Moon size={16} className="text-[#00d4ff]" />;
    }
  };

  return (
    <div className="relative inline-block">
      {/* TRIGGER BUTTON */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 rounded-xl transition-all cursor-pointer font-sans border ${
          compact
            ? 'p-2 bg-white/5 border-white/10 hover:bg-white/10 text-slate-300'
            : 'px-3 py-1.5 bg-white/5 hover:bg-white/10 border-white/10 text-xs font-semibold text-slate-200'
        }`}
        title="Switch UI Theme Engine"
      >
        <Palette size={16} className="text-[var(--accent-cyan)] shrink-0" />
        {!compact && (
          <>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-wider text-[var(--accent-cyan)] font-bold">
              Theme:
            </span>
            <span className="font-semibold text-slate-100">{themeOption.name}</span>
          </>
        )}
      </button>

      {/* DROPDOWN MENU */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-72 sm:w-80 z-50 bg-[var(--bg-card-solid)] border border-[var(--border-color)] rounded-2xl shadow-2xl p-3.5 space-y-2 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--border-color)] px-1">
              <div className="flex items-center gap-2 text-xs font-bold font-mono text-[var(--accent-cyan)]">
                <Sparkles size={14} />
                THEME ENGINE SWITCHER
              </div>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)] font-semibold">
                3 Themes
              </span>
            </div>

            <div className="space-y-2 pt-1">
              {THEMES.map((t) => {
                const isActive = theme === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => {
                      setTheme(t.id);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                      isActive
                        ? 'border-[var(--accent-cyan)] bg-[var(--accent-cyan)]/10 shadow-sm'
                        : 'border-[var(--border-color)] bg-white/[0.02] hover:bg-white/[0.06]'
                    }`}
                  >
                    {/* COLOR SWATCH */}
                    <div
                      className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center border shadow-inner overflow-hidden relative"
                      style={{ backgroundColor: t.previewBg, borderColor: t.previewAccent }}
                    >
                      <div
                        className="w-4 h-4 rounded-full border shadow-sm"
                        style={{ backgroundColor: t.previewAccent }}
                      />
                    </div>

                    {/* DETAILS */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-[var(--text-main)] truncate flex items-center gap-1.5">
                          {getThemeIcon(t.id)}
                          {t.name}
                        </span>
                        {isActive && (
                          <span className="text-[var(--accent-cyan)] shrink-0">
                            <Check size={14} />
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)] mt-0.5 line-clamp-2 leading-relaxed">
                        {t.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
