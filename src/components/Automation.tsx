import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function Automation() {
  const [activeTab, setActiveTab] = useState('pyshark');
  const [copiedKeys, setCopiedKeys] = useState<{ [key: string]: boolean }>({});

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeys((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCopiedKeys((prev) => ({ ...prev, [id]: false }));
    }, 1500);
  };

  const tabs = [
    { id: 'pyshark', label: 'Python & PyShark' },
    { id: 'lua', label: 'Lua Custom Dissectors' },
  ];

  return (
    <div className="w-full">
      <div className="pt-[72px] pb-12 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#00d4ff]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            Automation & <span className="text-[#00d4ff]">Extensions</span>
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[800px] mx-auto">
            Automate packet analysis with PyShark and build custom protocol dissectors using Lua.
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

        {/* PyShark */}
        {activeTab === 'pyshark' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-3 tracking-tight">PyShark: Python Packet Analysis</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                PyShark allows you to parse PCAPs directly in Python. It acts as a wrapper for TShark, giving you full access to Wireshark's deep dissectors from your scripts.
              </p>

              <div className="space-y-6">
                {[
                  {
                    title: "1. Installation",
                    code: "pip install pyshark",
                    desc: "Ensure you also have Wireshark/TShark installed on the system path."
                  },
                  {
                    title: "2. Reading a PCAP File",
                    code: `import pyshark

cap = pyshark.FileCapture('suspicious.pcap', display_filter='http')

for packet in cap:
    try:
        print(f"Host: {packet.http.host}")
        print(f"URI: {packet.http.request_uri}")
    except AttributeError:
        pass`,
                    desc: "Iterate over packets. Always use try/except block because not all HTTP packets (like ACKs) will contain a host header."
                  },
                  {
                    title: "3. Live Capture",
                    code: `import pyshark

# Capture 50 packets on eth0, only DNS
capture = pyshark.LiveCapture(interface='eth0', bpf_filter='udp port 53')
capture.sniff(packet_count=50)

for packet in capture:
    if 'DNS' in packet:
        print(packet.dns.qry_name)`,
                    desc: "Note the difference between BPF filters (used for live sniffing) and Display filters (used on FileCapture)."
                  },
                  {
                    title: "4. Extracting Hidden Layers",
                    code: `import pyshark

cap = pyshark.FileCapture('tunnels.pcap')

for pkt in cap:
    # Check if packet has multiple IP layers (e.g. GRE/VXLAN)
    layers = pkt.get_multiple_layers('ip')
    if len(layers) > 1:
        print(f"Outer IP: {layers[0].src} -> Inner IP: {layers[1].src}")`,
                    desc: "Use get_multiple_layers() when dealing with encapsulated traffic like ICMP-in-ICMP or GRE."
                  }
                ].map((item, i) => {
                  const uid = `pyshark-${i}`;
                  return (
                    <div key={i} className="border border-white/10 rounded-md bg-[#080c14] overflow-hidden">
                      <div className="bg-[#111a2e] px-4 py-2 text-[12px] font-bold text-[#e2eaf8] border-b border-white/10">
                        {item.title}
                      </div>
                      <div className="p-4 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-start">
                        <div className="space-y-3 w-full overflow-x-auto">
                          <pre className="bg-[#111a2e] p-3 rounded border border-white/5 font-mono text-[11px] text-[#00ff9d]">
{item.code}
                          </pre>
                          <p className="text-[12px] text-[#8fa3c0]">{item.desc}</p>
                        </div>
                        <button
                          onClick={() => copyToClipboard(item.code, uid)}
                          className={`mt-1 md:mt-0 px-3 py-1.5 rounded border font-mono text-[10px] transition-colors whitespace-nowrap self-start ${
                            copiedKeys[uid] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/[0.08]' : 'border-white/10 text-[#4d6278] bg-transparent hover:border-[#00d4ff] hover:text-[#00d4ff]'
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
          </div>
        )}

        {/* Lua Scripting */}
        {activeTab === 'lua' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-3 tracking-tight">Lua Protocol Dissectors</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                If your company uses a proprietary or undocumented protocol, Wireshark will just show it as "Data" or "TCP Payload". You can write a custom dissector in Lua to parse the bytes and make it filterable.
              </p>

              <div className="space-y-6">
                <div className="border border-white/10 rounded-md bg-[#080c14] p-5">
                  <div className="flex items-center justify-between mb-3">
                     <h4 className="text-[14px] font-bold text-[#b57aff]">Example: Custom "MYAPP" Protocol Dissector</h4>
                     <button
                        onClick={() => copyToClipboard(`-- Declare the protocol
local myapp_proto = Proto("myapp", "My Custom App Protocol")

-- Declare protocol fields
local f_msgtype = ProtoField.uint8("myapp.msgtype", "Message Type", base.DEC)
local f_length  = ProtoField.uint16("myapp.length", "Payload Length", base.DEC)
local f_data    = ProtoField.string("myapp.data", "Data")

myapp_proto.fields = { f_msgtype, f_length, f_data }

-- Dissector function
function myapp_proto.dissector(buffer, pinfo, tree)
    length = buffer:len()
    if length < 3 then return end -- Incomplete header

    -- Set protocol column name
    pinfo.cols.protocol = myapp_proto.name

    -- Create protocol tree
    local subtree = tree:add(myapp_proto, buffer(), "MYAPP Protocol Data")

    -- Add fields to tree
    subtree:add(f_msgtype, buffer(0, 1))
    
    local payload_len = buffer(1, 2):uint()
    subtree:add(f_length, buffer(1, 2))
    
    if payload_len > 0 and length >= 3 + payload_len then
        subtree:add(f_data, buffer(3, payload_len))
    end
end

-- Bind protocol to TCP port 9000
local tcp_table = DissectorTable.get("tcp.port")
tcp_table:add(9000, myapp_proto)`, 'lua-1')}
                        className={`px-3 py-1.5 rounded border font-mono text-[10px] transition-colors whitespace-nowrap ${
                          copiedKeys['lua-1'] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/[0.08]' : 'border-white/10 text-[#4d6278] bg-transparent hover:border-[#00d4ff] hover:text-[#00d4ff]'
                        }`}
                      >
                        {copiedKeys['lua-1'] ? 'copied!' : 'copy'}
                      </button>
                  </div>
                  
                  <pre className="bg-[#111a2e] p-3 rounded border border-white/5 font-mono text-[11px] text-[#e2eaf8] overflow-x-auto whitespace-pre">
<span className="text-[#4d6278]">-- Declare the protocol</span>
<span className="text-[#b57aff]">local</span> myapp_proto = <span className="text-[#00d4ff]">Proto</span>(<span className="text-[#00ff9d]">"myapp"</span>, <span className="text-[#00ff9d]">"My Custom App Protocol"</span>)

<span className="text-[#4d6278]">-- Declare protocol fields</span>
<span className="text-[#b57aff]">local</span> f_msgtype = <span className="text-[#00d4ff]">ProtoField.uint8</span>(<span className="text-[#00ff9d]">"myapp.msgtype"</span>, <span className="text-[#00ff9d]">"Message Type"</span>, base.DEC)
<span className="text-[#b57aff]">local</span> f_length  = <span className="text-[#00d4ff]">ProtoField.uint16</span>(<span className="text-[#00ff9d]">"myapp.length"</span>, <span className="text-[#00ff9d]">"Payload Length"</span>, base.DEC)
<span className="text-[#b57aff]">local</span> f_data    = <span className="text-[#00d4ff]">ProtoField.string</span>(<span className="text-[#00ff9d]">"myapp.data"</span>, <span className="text-[#00ff9d]">"Data"</span>)

myapp_proto.fields = {"{ f_msgtype, f_length, f_data }"}

<span className="text-[#4d6278]">-- Dissector function</span>
<span className="text-[#b57aff]">function</span> <span className="text-[#00d4ff]">myapp_proto.dissector</span>(buffer, pinfo, tree)
    length = buffer:len()
    <span className="text-[#b57aff]">if</span> length &lt; 3 <span className="text-[#b57aff]">then return end</span> <span className="text-[#4d6278]">-- Incomplete header</span>

    <span className="text-[#4d6278]">-- Set protocol column name</span>
    pinfo.cols.protocol = myapp_proto.name

    <span className="text-[#4d6278]">-- Create protocol tree</span>
    <span className="text-[#b57aff]">local</span> subtree = tree:add(myapp_proto, buffer(), <span className="text-[#00ff9d]">"MYAPP Protocol Data"</span>)

    <span className="text-[#4d6278]">-- Add fields to tree (offset, length)</span>
    subtree:add(f_msgtype, buffer(0, 1))
    
    <span className="text-[#b57aff]">local</span> payload_len = buffer(1, 2):uint()
    subtree:add(f_length, buffer(1, 2))
    
    <span className="text-[#b57aff]">if</span> payload_len &gt; 0 <span className="text-[#b57aff]">and</span> length &gt;= 3 + payload_len <span className="text-[#b57aff]">then</span>
        subtree:add(f_data, buffer(3, payload_len))
    <span className="text-[#b57aff]">end</span>
<span className="text-[#b57aff]">end</span>

<span className="text-[#4d6278]">-- Bind protocol to TCP port 9000</span>
<span className="text-[#b57aff]">local</span> tcp_table = <span className="text-[#00d4ff]">DissectorTable.get</span>(<span className="text-[#00ff9d]">"tcp.port"</span>)
tcp_table:add(9000, myapp_proto)
                  </pre>
                  
                  <div className="mt-5 space-y-4 text-[13px] text-[#e2eaf8] leading-[1.6]">
                    <h5 className="font-bold text-[#ffb020] border-b border-white/10 pb-2">How to load this into Wireshark:</h5>
                    <ol className="list-decimal pl-5 space-y-2 text-[#8fa3c0]">
                      <li>Save the code above as <code>myapp.lua</code>.</li>
                      <li>Go to <strong>Help → About Wireshark → Folders</strong>.</li>
                      <li>Find the <strong>Personal Lua Plugins</strong> folder path.</li>
                      <li>Drop <code>myapp.lua</code> into that folder.</li>
                      <li>In Wireshark: <strong>Analyze → Reload Lua Plugins</strong> (or hit Ctrl+Shift+L).</li>
                    </ol>
                    <div className="bg-[#00d4ff]/10 border border-[#00d4ff]/30 p-3 rounded text-[12px] text-[#00d4ff]">
                      <strong>Result:</strong> Traffic on TCP 9000 will now show up as "MYAPP". 
                      You can now filter it in Wireshark using <code>myapp.msgtype == 1</code> or <code>myapp.data contains "error"</code>.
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
