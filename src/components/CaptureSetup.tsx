import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function CaptureSetup() {
  const [activeTab, setActiveTab] = useState('bpf');
  const [copiedKeys, setCopiedKeys] = useState<{ [key: string]: boolean }>({});

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeys((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCopiedKeys((prev) => ({ ...prev, [id]: false }));
    }, 1500);
  };

  const tabs = [
    { id: 'bpf', label: 'Capture Filters (BPF)' },
    { id: 'tshark', label: 'TShark & CLI Hooks' },
    { id: 'firewalls', label: 'Firewalls & Routers' },
    { id: 'taps', label: 'Tapping & SPAN' },
  ];

  return (
    <div className="w-full">
      <div className="pt-[72px] pb-12 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#00d4ff]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            Capture Setup & <span className="text-[#00d4ff]">CLI</span>
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[800px] mx-auto">
            Everything before you analyze: BPF capture filters, TShark CLI tricks, capturing on firewalls, and setting up SPANs/TAPs.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex gap-1.5 flex-wrap mb-8 justify-center border-b border-white/10 pb-6">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2 rounded-md border text-[12px] font-semibold transition-all font-sans ${
                activeTab === t.id
                  ? 'border-[#00d4ff] bg-[#00d4ff]/10 text-[#00d4ff]'
                  : 'border-white/10 bg-[#0d1320] text-[#4d6278] hover:text-[#e2eaf8] hover:border-[#00d4ff]/25'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* BPF Filters */}
        {activeTab === 'bpf' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-3 tracking-tight">Capture Filters (BPF) vs Display Filters</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                <strong className="text-[#00d4ff]">Capture Filters</strong> apply <em>before</em> packets are saved to disk. They drop unwanted traffic to save memory and CPU (syntax: BPF). <br/>
                <strong className="text-[#00ff9d]">Display Filters</strong> apply <em>after</em> packets are captured to hide them from the view (syntax: Wireshark internal).
              </p>

              <div className="grid grid-cols-1 gap-4">
                {[
                  { desc: 'Single Host (IP)', filter: 'host 10.0.0.1' },
                  { desc: 'Network / Subnet', filter: 'net 192.168.0.0/24' },
                  { desc: 'Exclude an IP', filter: 'not host 192.168.1.100' },
                  { desc: 'Specific Port', filter: 'port 443' },
                  { desc: 'Port Range', filter: 'portrange 2000-3000' },
                  { desc: 'TCP or UDP Only', filter: 'tcp port 80' },
                  { desc: 'Multiple conditions (AND/OR)', filter: 'host 10.0.0.1 and (port 80 or port 443)' },
                  { desc: 'MAC Address', filter: 'ether host 00:11:22:33:44:55' },
                  { desc: 'Exclude Broadcast/Multicast', filter: 'not broadcast and not multicast' },
                ].map((item, i) => {
                  const uid = `bpf-${i}`;
                  return (
                    <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-3 border border-white/10 rounded-md bg-[#080c14] hover:border-[#00d4ff]/25 transition-colors group">
                      <div className="flex-1">
                        <div className="text-[11px] text-[#4d6278] uppercase font-bold tracking-[1px] mb-1">{item.desc}</div>
                        <code className="font-mono text-[#00d4ff] text-[13px]">{item.filter}</code>
                      </div>
                      <button
                        onClick={() => copyToClipboard(item.filter, uid)}
                        className={`mt-3 md:mt-0 px-3 py-1.5 rounded border font-mono text-[10px] transition-colors whitespace-nowrap self-start md:self-auto ${
                          copiedKeys[uid] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/[0.08]' : 'border-white/10 bg-transparent text-[#4d6278] opacity-100 group-hover:border-[#00d4ff] group-hover:text-[#00d4ff]'
                        }`}
                      >
                        {copiedKeys[uid] ? 'copied!' : 'copy'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TShark CLI Hub */}
        {activeTab === 'tshark' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4 tracking-tight">TShark / Editcap / Mergecap</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                Command-line Wireshark is essential for massive PCAP files that crash the GUI, headless servers, or automated parsing.
              </p>

              <div className="space-y-5">
                {[
                  {
                    title: 'tshark: Basic Capture & Display',
                    items: [
                      { desc: 'Capture on eth0, port 80, write to file', cmd: 'tshark -i eth0 -f "port 80" -w trace.pcap' },
                      { desc: 'Read a file and apply a DISPLAY filter', cmd: 'tshark -r trace.pcap -Y "tcp.analysis.flags"' },
                      { desc: 'Extract specific fields (e.g. DNS queries) as CSV', cmd: 'tshark -r trace.pcap -T fields -e dns.qry.name -Y "dns.flags.response==0"' },
                    ]
                  },
                  {
                    title: 'editcap: Split & Reduce PCAPs',
                    items: [
                      { desc: 'Split a large pcap into 100MB chunks', cmd: 'editcap -c 10000 large.pcap split_parts.pcap' },
                      { desc: 'Cut packets down to save space (snaplen 96 bytes)', cmd: 'editcap -s 96 full_payload.pcap headers_only.pcap' },
                      { desc: 'Extract packets based on time frame', cmd: 'editcap -A "2023-11-20 10:00:00" -B "2023-11-20 10:05:00" in.pcap out.pcap' },
                    ]
                  },
                  {
                    title: 'mergecap & capinfos',
                    items: [
                      { desc: 'Combine multiple pcap files strictly by timestamp', cmd: 'mergecap -w merged.pcap part1.pcap part2.pcap part3.pcap' },
                      { desc: 'Show pcap statistics (file details, packet count, rate)', cmd: 'capinfos trace.pcap' },
                    ]
                  }
                ].map((group, gi) => (
                  <div key={gi} className="border border-white/10 rounded-md overflow-hidden">
                    <div className="bg-[#111a2e] px-4 py-2 text-[12px] font-bold text-[#b57aff] uppercase tracking-[1px] border-b border-white/10">
                      {group.title}
                    </div>
                    <div className="bg-[#080c14] divide-y divide-white/10">
                      {group.items.map((item, ii) => {
                        const uid = `cli-${gi}-${ii}`;
                        return (
                          <div key={ii} className="p-4 flex flex-col group/row hover:bg-white/[0.02] transition-colors">
                            <div className="text-[12px] text-[#8fa3c0] mb-2">{item.desc}</div>
                            <div className="flex items-center justify-between gap-4">
                              <code className="text-[#00ff9d] font-mono text-[12px] break-all">{item.cmd}</code>
                              <button
                                onClick={() => copyToClipboard(item.cmd, uid)}
                                className={`px-2 py-1 rounded border font-mono text-[10px] transition-colors whitespace-nowrap ${
                                  copiedKeys[uid] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/[0.08]' : 'border-white/10 text-[#4d6278] hover:border-[#00ff9d] hover:text-[#00ff9d]'
                                }`}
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
            </div>
          </div>
        )}

        {/* Capturing on Firewalls/Routers */}
        {activeTab === 'firewalls' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4 tracking-tight">Capturing on Devices</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                You can't always tap a wire. Often you must pull captures directly from network appliances.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[
                  {
                    vendor: 'Linux (tcpdump)',
                    color: 'text-[#ffb020]',
                    colorCls: 'border-[#ffb020]/30',
                    bgCls: 'bg-[#ffb020]/[0.05]',
                    desc: 'The omnipresent packet sniffer.',
                    commands: [
                      { t: 'Basic sniff on eth0', c: 'tcpdump -i eth0 -n' },
                      { t: 'Write full payload to file', c: 'tcpdump -i eth0 -s 0 -w capture.pcap' },
                      { t: 'With capture filter', c: 'tcpdump -i eth0 -w cap.pcap host 1.1.1.1' },
                    ]
                  },
                  {
                    vendor: 'Palo Alto Networks',
                    color: 'text-[#ff4f5e]',
                    colorCls: 'border-[#ff4f5e]/30',
                    bgCls: 'bg-[#ff4f5e]/[0.05]',
                    desc: 'PAN-OS packet capture setup.',
                    commands: [
                      { t: 'Enable filtering', c: '> debug dataplane packet-diag set filter match source 10.0.0.1\n> debug dataplane packet-diag set filter on' },
                      { t: 'Start PCAP', c: '> debug dataplane packet-diag set capture stage receive file rx.pcap\n> debug dataplane packet-diag set capture on' },
                      { t: 'Export file', c: '> scp export debug-pcap from rx.pcap to user@host:/path' },
                    ]
                  },
                  {
                    vendor: 'Cisco IOS (EPC)',
                    color: 'text-[#00d4ff]',
                    colorCls: 'border-[#00d4ff]/30',
                    bgCls: 'bg-[#00d4ff]/[0.05]',
                    desc: 'Embedded Packet Capture.',
                    commands: [
                      { t: 'Define buffer & capture', c: '# monitor capture MYCAP interface gig1/0/1 both\n# monitor capture MYCAP match ipv4 host 10.0.0.1 any' },
                      { t: 'Start & Stop', c: '# monitor capture MYCAP start\n# monitor capture MYCAP stop' },
                      { t: 'Export to TFTP', c: '# monitor capture MYCAP export tftp://10.0.0.2/cap.pcap' },
                    ]
                  },
                  {
                    vendor: 'F5 BIG-IP / Fortinet',
                    color: 'text-[#00ff9d]',
                    colorCls: 'border-[#00ff9d]/30',
                    bgCls: 'bg-[#00ff9d]/[0.05]',
                    desc: 'tcpdump variations embedded in appliance CLI.',
                    commands: [
                      { t: 'F5 tcpdump (includes F5 noise)', c: 'tcpdump -nni 0.0 host 10.0.0.1 -w /var/tmp/f5.pcap' },
                      { t: 'F5 with p interface (noise stripped)', c: 'tcpdump -nni 0.0:p host 10.0.0.1 -s0 -w /var/tmp/f5.pcap' },
                      { t: 'Fortinet FortiOS', c: 'diagnose sniffer packet any "host 1.1.1.1" 4 0 l' },
                    ]
                  }
                ].map((hw, hwi) => (
                  <div key={hwi} className={`border ${hw.colorCls} rounded-lg overflow-hidden`}>
                    <div className={`px-4 py-3 border-b ${hw.colorCls} ${hw.bgCls} flex items-center justify-between gap-4`}>
                      <div>
                        <h4 className={`text-[14px] font-extrabold ${hw.color} m-0`}>{hw.vendor}</h4>
                        <div className="text-[11px] text-[#8fa3c0]">{hw.desc}</div>
                      </div>
                    </div>
                    <div className="bg-[#080c14] p-4 space-y-4">
                      {hw.commands.map((cmd, ci) => {
                        const uid = `hw-${hwi}-${ci}`;
                        return (
                          <div key={ci}>
                            <div className="text-[11px] text-[#8fa3c0] uppercase tracking-[0.5px] mb-1">{cmd.t}</div>
                            <div className="flex gap-2 items-start relative group/cmd">
                              <pre className="flex-1 bg-[#111a2e] p-2 rounded-md font-mono text-[11px] text-[#e2eaf8] whitespace-pre-wrap outline-none border border-white/5 hover:border-white/10 transition-colors">
                                {cmd.c}
                              </pre>
                              <button
                                onClick={() => copyToClipboard(cmd.c, uid)}
                                className={`shrink-0 self-start p-1.5 rounded border text-[10px] opacity-50 group-hover/cmd:opacity-100 transition-all ${
                                  copiedKeys[uid] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/10' : 'border-white/20 text-[#8fa3c0] hover:text-[#e2eaf8] hover:border-white/50'
                                }`}
                              >
                                {copiedKeys[uid] ? <Check size={14}/> : <Copy size={14}/>}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Taps & Mirroring */}
        {activeTab === 'taps' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4 tracking-tight">Tapping & Port Mirroring</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                How to get a copy of packets from the physical infrastructure over to your Wireshark machine.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 border border-white/10 rounded-lg bg-[#080c14]">
                  <h4 className="text-[16px] font-bold text-[#b57aff] mb-2 flex items-center gap-2">🔌 SPAN (Local Port Mirror)</h4>
                  <p className="text-[12px] text-[#8fa3c0] mb-4">
                    Takes traffic from one or more switch ports (or VLANs) and sends copies to another port on the <strong>same switch</strong>.
                  </p>
                  <pre className="bg-[#111a2e] p-3 rounded font-mono text-[11px] border border-white/5 text-[#e2eaf8]">
{`! Cisco Example
monitor session 1 source interface Gi1/0/1 both
monitor session 1 destination interface Gi1/0/2`}
                  </pre>
                  <div className="mt-3 text-[11px] text-[#ffb020] bg-[#ffb020]/10 p-2 rounded">
                    <strong>Caveat:</strong> Drops packets during high load because the backplane prioritizes production traffic over SPAN traffic.
                  </div>
                </div>

                <div className="p-5 border border-white/10 rounded-lg bg-[#080c14]">
                  <h4 className="text-[16px] font-bold text-[#00d4ff] mb-2 flex items-center gap-2">🌐 ERSPAN (Encapsulated Remote SPAN)</h4>
                  <p className="text-[12px] text-[#8fa3c0] mb-4">
                    Wraps mirrored packets in GRE tunnels and routes them over the IP network. Great for capturing data-center traffic from anywhere.
                  </p>
                  <pre className="bg-[#111a2e] p-3 rounded font-mono text-[11px] border border-white/5 text-[#e2eaf8]">
{`! Wireshark Setup
1. ERSPAN arrives as GRE.
2. Uncheck "IPv4" in the GRE protocol preferences,
   or simply filter "erspan".`}
                  </pre>
                  <div className="mt-3 text-[11px] text-[#00ff9d] bg-[#00ff9d]/10 p-2 rounded">
                    <strong>Benefit:</strong> The captured PCAP will contain the original L2 frames inside the GRE headers.
                  </div>
                </div>
              </div>

              <div className="mt-6 p-5 border border-[#ff4f5e]/30 rounded-lg bg-[#ff4f5e]/[0.05]">
                <h4 className="text-[16px] font-bold text-[#ff4f5e] mb-2">Hardware Network TAPs vs SPAN</h4>
                <div className="text-[13px] text-[#e2eaf8] leading-[1.6]">
                  A <strong>Network TAP</strong> (Test Access Point) is a passive hardware device inserted inline between two network devices (e.g., Router ↔ Firewall). It splits the light (fiber) or electrical signal.
                  <ul className="list-disc pl-5 mt-2 space-y-1 text-[#8fa3c0]">
                    <li><strong>SPAN misses fragments and errors;</strong> TAPs see exactly what is on the wire, including MAC errors and malformed frames.</li>
                    <li>SPAN can become congested (trying to mirror 2x 1Gbps full-duplex onto a 1Gbps SPAN port drops 50% of packets). TAPs split Rx and Tx into two separate monitoring streams to guarantee 100% fidelity.</li>
                    <li>For critical QoS, latency, or forensic analysis, always rely on a TAP, not a SPAN.</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
