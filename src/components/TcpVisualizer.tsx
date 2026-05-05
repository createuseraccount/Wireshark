import { useState } from 'react';

export default function TcpVisualizer() {
  const [activeScenario, setActiveScenario] = useState<keyof typeof SCENARIOS>('retransmission');

  const SCENARIOS = {
    retransmission: {
      title: 'Packet Loss & Retransmission',
      description: 'When a packet is lost in transit, the sender waits for an acknowledgment. If the Retransmission Timeout (RTO) expires, or it receives Duplicate ACKs, it resends the lost packet.',
      filter: 'tcp.analysis.retransmission',
      packets: [
        { id: 1, sender: 'client', msg: 'Seq=1, Len=100 (Data A)', lost: true },
        { id: 2, sender: 'client', msg: 'Seq=101, Len=100 (Data B)', lost: false },
        { id: 3, sender: 'server', msg: 'ACK=1 (Give me Data A)', lost: false },
        { id: 4, sender: 'client', msg: '[Retransmission] Seq=1, Len=100 (Data A)', lost: false, highlight: 'text-[#ff4f5e]' },
        { id: 5, sender: 'server', msg: 'ACK=201 (Got both)', lost: false },
      ]
    },
    dup_ack: {
      title: 'Duplicate ACKs (Fast Retransmit)',
      description: 'If a receiver gets out-of-order packets (implying a skipped packet), it immediately sends a Duplicate ACK for the missing sequence number. After 3 Dup ACKs, the sender fast-retransmits.',
      filter: 'tcp.analysis.duplicate_ack',
      packets: [
        { id: 1, sender: 'client', msg: 'Seq=1, Len=100', lost: false },
        { id: 2, sender: 'client', msg: 'Seq=101, Len=100', lost: true },
        { id: 3, sender: 'client', msg: 'Seq=201, Len=100', lost: false },
        { id: 4, sender: 'server', msg: '[Dup ACK] ACK=101', lost: false, highlight: 'text-[#ffb020]' },
        { id: 5, sender: 'client', msg: 'Seq=301, Len=100', lost: false },
        { id: 6, sender: 'server', msg: '[Dup ACK] ACK=101', lost: false, highlight: 'text-[#ffb020]' },
        { id: 7, sender: 'client', msg: '[Fast Retransmit] Seq=101, Len=100', lost: false, highlight: 'text-[#00ff9d]' },
      ]
    },
    zero_window: {
      title: 'TCP Zero Window',
      description: 'The receiver\'s application is busy and its TCP receive buffer is full. It sends a Window Size of 0 to tell the sender to STOP sending data until it catches up.',
      filter: 'tcp.analysis.zero_window',
      packets: [
        { id: 1, sender: 'client', msg: 'Seq=1, Len=1000', lost: false },
        { id: 2, sender: 'server', msg: 'ACK=1001, Win=500', lost: false },
        { id: 3, sender: 'client', msg: 'Seq=1001, Len=500', lost: false },
        { id: 4, sender: 'server', msg: '[TCP Zero Window] ACK=1501, Win=0', lost: false, highlight: 'text-[#ff4f5e] font-bold' },
        { id: 5, sender: 'client', msg: '[TCP Keep-Alive] Window Probe', lost: false, highlight: 'text-[#8fa3c0]' },
        { id: 6, sender: 'server', msg: '[TCP Zero Window] ACK=1501, Win=0', lost: false, highlight: 'text-[#ff4f5e] font-bold' },
        { id: 7, sender: 'server', msg: '[TCP Window Update] Win=1000', lost: false, highlight: 'text-[#00ff9d] font-bold' },
      ]
    },
    keep_alive: {
      title: 'TCP Keep-Alive',
      description: 'Used to keep an idle connection open so stateful firewalls/NATs don\'t drop it. It sends a dummy packet (often Seq minus 1) and expects an ACK.',
      filter: 'tcp.analysis.keep_alive',
      packets: [
        { id: 1, sender: 'client', msg: 'Seq=500, Len=100', lost: false },
        { id: 2, sender: 'server', msg: 'ACK=600', lost: false },
        { id: 3, sender: 'none', msg: '--- 300 Seconds Idle ---', lost: false, isSeparator: true },
        { id: 4, sender: 'client', msg: '[TCP Keep-Alive] Seq=599, Len=0', lost: false, highlight: 'text-[#00d4ff]' },
        { id: 5, sender: 'server', msg: '[TCP Keep-Alive ACK] ACK=600', lost: false, highlight: 'text-[#00ff9d]' },
      ]
    }
  };

  return (
    <div className="w-full">
      <div className="pt-[72px] pb-12 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#00d4ff]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            TCP State <span className="text-[#00d4ff]">Visualizer</span>
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[800px] mx-auto">
            Interactive ladder diagrams showing exactly what network errors look like on the wire.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Controls */}
          <div className="md:w-1/3 flex flex-col gap-3">
            <h3 className="text-[14px] font-bold text-white mb-2 uppercase tracking-wider">Scenarios</h3>
            {Object.entries(SCENARIOS).map(([key, data]) => (
              <button
                key={key}
                onClick={() => setActiveScenario(key as keyof typeof SCENARIOS)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  activeScenario === key
                    ? 'border-[#00d4ff] bg-[#00d4ff]/10 relative overflow-hidden'
                    : 'border-white/10 bg-[#0d1320] hover:border-[#00d4ff]/30 hover:bg-[#00d4ff]/5'
                }`}
              >
                {activeScenario === key && <div className="absolute top-0 left-0 w-1 h-full bg-[#00d4ff]"></div>}
                <div className={`font-bold text-[14px] mb-1 ${activeScenario === key ? 'text-[#00d4ff]' : 'text-white'}`}>
                  {data.title}
                </div>
                <div className="text-[11px] text-[#8fa3c0] font-mono">{data.filter}</div>
              </button>
            ))}
          </div>

          {/* Visualizer Canvas */}
          <div className="md:w-2/3">
            <div className="bg-[#080c14] border border-white/10 rounded-xl overflow-hidden h-full flex flex-col">
              <div className="p-5 border-b border-white/10 bg-[#111a2e]">
                <h3 className="text-[16px] font-bold text-white mb-2">{SCENARIOS[activeScenario].title}</h3>
                <p className="text-[13px] text-[#8fa3c0] leading-[1.6]">
                  {SCENARIOS[activeScenario].description}
                </p>
              </div>
              
              <div className="p-6 flex-1 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-20">
                {/* Timeline Headers */}
                <div className="flex justify-between items-center px-4 mb-6 relative">
                   <div className="w-16 text-center font-bold text-[13px] text-[#00d4ff] bg-[#080c14] z-10 px-2 py-1 rounded border border-[#00d4ff]/30">Client</div>
                   <div className="absolute left-[3.5rem] right-[3.5rem] top-1/2 h-px bg-white/10 border-dashed border-t"></div>
                   <div className="w-16 text-center font-bold text-[13px] text-[#00ff9d] bg-[#080c14] z-10 px-2 py-1 rounded border border-[#00ff9d]/30">Server</div>
                </div>

                {/* Packets */}
                <div className="space-y-6 relative mb-8">
                  {/* Vertical Lines */}
                  <div className="absolute left-[2rem] top-0 bottom-0 w-px bg-[#00d4ff]/20"></div>
                  <div className="absolute right-[2rem] top-0 bottom-0 w-px bg-[#00ff9d]/20"></div>

                  {SCENARIOS[activeScenario].packets.map((pkt, i) => (
                    <div key={pkt.id} className="relative z-10 flex items-center justify-center">
                       {pkt.isSeparator ? (
                         <div className="bg-[#111a2e] px-4 py-1 rounded-full text-[11px] text-[#8fa3c0] border border-white/10 italic">
                           {pkt.msg}
                         </div>
                       ) : (
                         <div className="w-full flex items-center relative h-6 group">
                            {pkt.sender === 'client' ? (
                             <div className={`absolute left-[2rem] ${pkt.lost ? 'right-1/2' : 'right-[2rem]'} h-px ${pkt.lost ? 'bg-red-500/50' : 'bg-[#00d4ff]/50'}`}>
                               {/* Arrow Head */}
                               {!pkt.lost && <div className="absolute right-0 top-[-4px] border-y-4 border-y-transparent border-l-4 border-l-[#00d4ff]/50"></div>}
                               {pkt.lost && (
                                 <div className="absolute right-0 top-1/2 -translate-y-1/2 text-red-500 text-[14px]">✖</div>
                               )}
                               {/* Label */}
                               <div className={`absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-mono px-2 py-0.5 rounded ${pkt.highlight || 'text-[#e2eaf8] bg-[#080c14] group-hover:bg-[#111a2e] transition-colors'}`}>
                                 {pkt.msg}
                               </div>
                             </div>
                           ) : (
                             <div className={`absolute right-[2rem] ${pkt.lost ? 'left-1/2' : 'left-[2rem]'} h-px ${pkt.lost ? 'bg-red-500/50' : 'bg-[#00ff9d]/50'}`}>
                               {/* Arrow Head */}
                               {!pkt.lost && <div className="absolute left-0 top-[-4px] border-y-4 border-y-transparent border-r-4 border-r-[#00ff9d]/50"></div>}
                               {pkt.lost && (
                                 <div className="absolute left-0 top-1/2 -translate-y-1/2 text-red-500 text-[14px]">✖</div>
                               )}
                               {/* Label */}
                               <div className={`absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-mono px-2 py-0.5 rounded ${pkt.highlight || 'text-[#e2eaf8] bg-[#080c14] group-hover:bg-[#111a2e] transition-colors'}`}>
                                 {pkt.msg}
                               </div>
                             </div>
                           )}
                           
                           {/* Dots on the line */}
                           {pkt.sender === 'client' && <div className="absolute left-[2rem] w-2 h-2 rounded-full bg-[#00d4ff] -translate-x-1/2"></div>}
                           {pkt.sender === 'client' && !pkt.lost && <div className="absolute right-[2rem] w-2 h-2 rounded-full bg-[#00ff9d] translate-x-1/2"></div>}
                           
                           {pkt.sender === 'server' && <div className="absolute right-[2rem] w-2 h-2 rounded-full bg-[#00ff9d] translate-x-1/2"></div>}
                           {pkt.sender === 'server' && !pkt.lost && <div className="absolute left-[2rem] w-2 h-2 rounded-full bg-[#00d4ff] -translate-x-1/2"></div>}

                         </div>
                       )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#111a2e] border-t border-white/10 p-3 flex justify-between items-center text-[12px]">
                <div className="text-[#8fa3c0]">
                  Press <span className="font-mono text-white bg-white/10 px-1.5 py-0.5 rounded">Ctrl+F</span> to use this filter in Wireshark:
                </div>
                <div className="font-mono text-[#00d4ff] bg-[#00d4ff]/10 px-2 py-1 rounded border border-[#00d4ff]/30">
                  {SCENARIOS[activeScenario].filter}
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
