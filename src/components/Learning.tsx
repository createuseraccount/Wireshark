import React, { useState } from 'react';
import { LEARN_TOPICS, LEARN_CONTENT } from '../data';
import { X } from 'lucide-react';
import CommunityCard from './CommunityCard';
import CourseCard from './CourseCard';

export default function Learning() {
  const [openTopic, setOpenTopic] = useState<string | null>(null);

  const toggleTopic = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (openTopic === id) {
      setOpenTopic(null);
    } else {
      setOpenTopic(id);
      // Let states update before scrolling
      setTimeout(() => {
        const el = document.getElementById(`topic-\${id}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 50);
    }
  };

  return (
    <div className="w-full">
      <div className="pt-[72px] pb-12 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#00d4ff]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            Learning <span className="text-[#00d4ff]">Hub</span>
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[600px] mx-auto">
            OSI model, protocol anatomy, TCP state machine, and Wireshark fundamentals.
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-10 space-y-6">
          <CourseCard />
          <CommunityCard />
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4 mb-12">
          {LEARN_TOPICS.map(topic => (
            <div 
              key={topic.id}
              onClick={(e) => toggleTopic(topic.id, e)}
              className="bg-[#0d1320] rounded-xl border border-white/10 p-5 cursor-pointer relative overflow-hidden group transition-all hover:-translate-y-0.5 hover:border-[#00d4ff]/25"
            >
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] transition-opacity \${openTopic === topic.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}></div>
              <div className="text-2xl mb-3">{topic.icon}</div>
              <h3 className="text-[15px] font-bold mb-1.5 tracking-[-0.3px]">{topic.title}</h3>
              <p className="text-xs text-[#8fa3c0] leading-[1.6]">{topic.summary}</p>
            </div>
          ))}
        </div>

        {Object.entries(LEARN_CONTENT).map(([id, content]) => (
          <div 
            key={id}
            id={`topic-\${id}`}
            className={`bg-[#0d1320] rounded-xl border border-white/10 p-7 mt-6 prose prose-invert max-w-none prose-headings:font-extrabold prose-headings:tracking-[-0.5px] prose-table:text-sm prose-td:border-white/10 prose-th:border-white/10 prose-th:bg-[#111a2e] prose-th:text-[10px] prose-th:font-bold prose-th:tracking-[1px] prose-th:uppercase prose-th:text-[#4d6278] \${openTopic === id ? 'block' : 'hidden'}`}
          >
            <button 
              onClick={() => setOpenTopic(null)}
              className="float-right bg-transparent border border-white/10 text-[#8fa3c0] px-2.5 py-1 rounded cursor-pointer text-xs mb-3 hover:text-white hover:border-white/30 flex items-center gap-1 transition-colors"
            >
              Close <X size={14} />
            </button>
            <div dangerouslySetInnerHTML={{ __html: content }} />
          </div>
        ))}
      </div>
    </div>
  );
}
