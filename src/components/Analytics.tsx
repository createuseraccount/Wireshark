import { useState } from 'react';

export default function Analytics() {
  const [activeTab, setActiveTab] = useState('conversations');

  const tabs = [
    { id: 'conversations', label: 'Conversations & Endpoints' },
    { id: 'graphs', label: 'I/O & TCP Graphs' },
    { id: 'flow', label: 'Flow Graphs (Ladder)' },
    { id: 'app', label: 'HTTP / DNS Stats' },
  ];

  return (
    <div className="w-full">
      <div className="pt-[72px] pb-12 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#00d4ff]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            Built-in <span className="text-[#00d4ff]">Analytics</span>
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[800px] mx-auto">
            How experts navigate multi-gigabyte PCAPs using the Statistics menu before applying a single filter.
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

        {/* Conversations */}
        {activeTab === 'conversations' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4 tracking-tight">Conversations & Endpoints</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                When opening a massive PCAP, you need to know who is talking to whom and who is using the most bandwidth.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-white/10 rounded-md bg-[#080c14] overflow-hidden">
                  <div className="px-4 py-3 border-b border-white/10 bg-[#111a2e] flex items-center gap-2 text-[#00d4ff] font-bold text-[14px]">
                    👥 Statistics &rarr; Conversations
                  </div>
                  <div className="p-4">
                    <p className="text-[13px] text-[#e2eaf8] leading-[1.6] mb-4">
                      Shows the traffic between two specific addresses (L2 MAC, L3 IP, or L4 TCP/UDP ports).
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-[12px] text-[#8fa3c0]">
                      <li><strong>Sort by Bytes:</strong> Identify the top talkers instantly. Who downloaded the 5GB ISO?</li>
                      <li><strong>IPv4 vs TCP Tabs:</strong> IPv4 shows you total machine-to-machine traffic. TCP breaks it down per connection (port pairs).</li>
                      <li><strong>Quick Filter:</strong> Right-click a row &rarr; <em>Apply as Filter &rarr; Selected &rarr; A&harr;B</em> to instantly filter the main view to just that exact session.</li>
                    </ul>
                  </div>
                </div>

                <div className="border border-white/10 rounded-md bg-[#080c14] overflow-hidden">
                  <div className="px-4 py-3 border-b border-white/10 bg-[#111a2e] flex items-center gap-2 text-[#00ff9d] font-bold text-[14px]">
                    📍 Statistics &rarr; Endpoints
                  </div>
                  <div className="p-4">
                    <p className="text-[13px] text-[#e2eaf8] leading-[1.6] mb-4">
                      Lists every unique MAC, IP, or Port seen in the capture.
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-[12px] text-[#8fa3c0]">
                      <li><strong>Network Discovery:</strong> Great way to see every IP active on the subnet.</li>
                      <li><strong>Geolocation:</strong> If you have MaxMind GeoIP configured, Wireshark will show the City/Country of external IPs directly in this window.</li>
                      <li><strong>Port Scans:</strong> If you see one IP reaching out to 500 different TCP ports in the TCP tab, you just found your Nmap scanner.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Graphs */}
        {activeTab === 'graphs' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4 tracking-tight">I/O & TCP Stream Graphs</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                Visualizing data is the fastest way to spot microbursts, latency spikes, and packet loss.
              </p>

              <div className="space-y-6">
                <div className="p-5 border border-white/10 rounded-lg bg-[#080c14]">
                  <h4 className="text-[16px] font-bold text-[#b57aff] mb-2">📈 Statistics &rarr; I/O Graphs</h4>
                  <p className="text-[13px] text-[#8fa3c0] mb-4">
                    Graphs overall traffic volume (packets/bytes over time). You can overlay multiple filters into one graph.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-[#111a2e] p-3 rounded border border-white/5">
                      <div className="text-[11px] font-bold text-white mb-1">Detecting Microbursts</div>
                      <div className="text-[11px] text-[#8fa3c0]">Change the Interval down from 1 sec to <strong>1 ms</strong> or <strong>0.001 sec</strong>. A 1Gbps link might look fine over 1 second, but hitting 1.5Gbps for 5 milliseconds will cause switch tail-drops.</div>
                    </div>
                    <div className="bg-[#111a2e] p-3 rounded border border-white/5">
                      <div className="text-[11px] font-bold text-white mb-1">Overlaying Drops vs Traffic</div>
                      <div className="text-[11px] text-[#8fa3c0]">Add Graph 1: <code>tcp</code> (Style: Line). Add Graph 2: <code>tcp.analysis.retransmission</code> (Style: FBar, Color: Red). Instantly see if packet drops correlate with traffic spikes.</div>
                    </div>
                  </div>
                </div>

                <div className="p-5 border border-[#ffb020]/30 rounded-lg bg-[#ffb020]/[0.05]">
                  <h4 className="text-[16px] font-bold text-[#ffb020] mb-2 flex items-center gap-2">📉 Statistics &rarr; TCP Stream Graphs</h4>
                  <p className="text-[13px] text-[#e2eaf8] mb-4">
                    Select a TCP packet in your capture, then open these graphs to analyze the performance of that specific connection.
                  </p>
                  
                  <ul className="list-disc pl-5 space-y-3 text-[12px] text-[#8fa3c0]">
                    <li>
                      <strong className="text-white block mb-0.5">Time-Sequence (Stevens)</strong>
                      Graphs Sequence numbers over time. A straight diagonal line going up = good throughput. Flat horizontal lines = traffic stopped (delay/drops).
                    </li>
                    <li>
                      <strong className="text-white block mb-0.5">Throughput Graph</strong>
                      Graphs moving average throughput (bits/s) for the selected direction. Helps prove if a file transfer was slow.
                    </li>
                    <li>
                      <strong className="text-white block mb-0.5">Round Trip Time (RTT)</strong>
                      Visualizes latency jitter. If RTT is 20ms and suddenly jumps to 800ms during a backup window, the network is congested.
                    </li>
                    <li>
                      <strong className="text-white block mb-0.5">Window Scaling Graph</strong>
                      Shows the Receiver's TCP Window Size. If this line hits ZERO (TCP Zero Window), the <em>receiving server</em> is freezing up, not the network.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Flow Graph */}
        {activeTab === 'flow' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4 tracking-tight">Flow Graphs (Ladder Diagrams)</h3>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6">
                <div>
                  <div className="p-4 border border-[#00d4ff]/30 bg-[#00d4ff]/10 rounded-lg text-center h-full flex flex-col justify-center">
                    <div className="text-[20px] mb-2">🪜</div>
                    <div className="font-bold text-[#00d4ff] mb-2 text-[14px]">Statistics &rarr; Flow Graph</div>
                    <div className="text-[12px] text-[#8fa3c0]">
                      Converts your packet list into a classic Alice &rarr; Bob sequence diagram.
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[#e2eaf8] text-[13px] leading-[1.6]">
                    The Flow Graph makes complex handshakes human-readable. It's the best way to visualize a sequence, especially for management or root-cause reports.
                  </p>
                  
                  <div className="bg-[#080c14] border border-white/10 p-4 rounded-md">
                    <h5 className="font-bold text-white text-[13px] mb-2">Pro Tips for Flow Graphs:</h5>
                    <ul className="list-decimal pl-5 space-y-2 text-[12px] text-[#8fa3c0]">
                      <li><strong>Pre-filter First:</strong> Do not run this on an empty filter. Filter down to a specific TCP stream or IP pair first, otherwise the graph will be unreadable spiderwebs.</li>
                      <li><strong>Change Flow Type:</strong> Change the "Flow type" dropdown to <strong>TCP Flows</strong> to replace MAC/IPs with Application Ports and TCP flags in the visual boxes.</li>
                      <li><strong>Export to PDF:</strong> You can export the ladder diagram directly to image/PDF to paste into incident reports.</li>
                    </ul>
                  </div>

                  <div className="bg-[#111a2e] p-4 rounded border border-white/5 font-mono text-[10px] text-[#00ff9d] opacity-80 select-none">
                    {`10.0.0.1 (Client)                        10.0.0.2 (Server)\n`}
                    {`   |                                           |\n`}
                    {`   | -------------- SYN (Seq=0) -------------> |\n`}
                    {`   | <--------- SYN, ACK (Seq=0, Ack=1) ------ |\n`}
                    {`   | -------------- ACK (Seq=1, Ack=1) ------> |\n`}
                    {`   | -------- HTTP GET /index.html ----------> |\n`}
                    {`   | <------- HTTP 200 OK (Data) ------------- |\n`}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* HTTP/DNS Stats */}
        {activeTab === 'app' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4 tracking-tight">Application Level Statistics</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                Aggregate metrics across higher-level protocols to quickly find the bottleneck.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-white/10 rounded-md bg-[#080c14]">
                  <div className="px-4 py-3 border-b border-white/10 bg-[#111a2e] font-bold text-[#00d4ff] text-[14px]">
                    🌐 Statistics &rarr; HTTP
                  </div>
                  <div className="p-4 space-y-4">
                    <div>
                      <div className="text-[12px] font-bold text-white mb-1">Packet Counter</div>
                      <div className="text-[11px] text-[#8fa3c0]">Aggregates all HTTP requests and responses by Status Code. Instantly see if you have 10,000 HTTP 500 Internal Server Errors hiding in your capture.</div>
                    </div>
                    <div>
                      <div className="text-[12px] font-bold text-white mb-1">Requests</div>
                      <div className="text-[11px] text-[#8fa3c0]">Aggregates by HTTP Host and URI. Which URLs are being hit the most?</div>
                    </div>
                  </div>
                </div>

                <div className="border border-white/10 rounded-md bg-[#080c14]">
                  <div className="px-4 py-3 border-b border-white/10 bg-[#111a2e] font-bold text-[#b57aff] text-[14px]">
                    🔍 Statistics &rarr; DNS
                  </div>
                  <div className="p-4 space-y-4">
                    <div>
                      <div className="text-[12px] font-bold text-white mb-1">DNS Statistics</div>
                      <div className="text-[11px] text-[#8fa3c0]">Groups DNS traffic by Query Type (A, AAAA, MX, TXT) and Response Code.</div>
                    </div>
                    <div className="bg-[#b57aff]/10 p-3 rounded border border-[#b57aff]/30">
                      <div className="text-[11px] font-bold text-[#b57aff] mb-1">Threat Hunting Trick:</div>
                      <div className="text-[11px] text-[#e2eaf8]">If you see a massive spike in <strong>NXDomain</strong> errors (Name Error), it often indicates malware using a DGA (Domain Generation Algorithm) desperately trying to find an active C2 server.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
