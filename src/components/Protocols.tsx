import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function Protocols() {
  const [activeTab, setActiveTab] = useState('voip');
  const [copiedKeys, setCopiedKeys] = useState<{ [key: string]: boolean }>({});

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeys((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCopiedKeys((prev) => ({ ...prev, [id]: false }));
    }, 1500);
  };

  const tabs = [
    { id: 'voip', label: 'VoIP & Telephony' },
    { id: 'wireless', label: 'Wireless (802.11)' },
    { id: 'routing', label: 'Routing Protocols' },
    { id: 'iot', label: 'IoT & Cloud Tunnels' },
    { id: 'database', label: 'Database Wire' },
  ];

  return (
    <div className="w-full">
      <div className="pt-[72px] pb-12 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#00d4ff]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            Advanced <span className="text-[#00d4ff]">Protocols</span>
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[800px] mx-auto">
            Deep drill into VoIP, Wi-Fi handshakes, routing adjacencies, VXLAN tunnels, and database queries.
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

        {/* VoIP & Telephony */}
        {activeTab === 'voip' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4 tracking-tight">VoIP: SIP & RTP</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                Troubleshoot one-way audio, call setup failures, and jitter. Wireshark can even playback unencrypted voice calls.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="border border-white/10 rounded-md bg-[#080c14] overflow-hidden">
                   <div className="bg-[#111a2e] px-4 py-2 text-[12px] font-bold text-[#b57aff] uppercase tracking-[1px] border-b border-white/10">SIP Signaling</div>
                   <div className="p-4 space-y-4 text-[13px]">
                     {[
                       { f: 'sip', d: 'All SIP control traffic' },
                       { f: 'sip.Method == "INVITE"', d: 'Call Initiation' },
                       { f: 'sip.Method == "REGISTER"', d: 'Phone registering to PBX' },
                       { f: 'sip.Status-Code >= 400', d: 'Call failures (4xx, 5xx, 6xx)' },
                       { f: 'sip.Call-ID == "1234@abc"', d: 'Track a specific call end-to-end' }
                     ].map((fil, fi) => {
                        const uid = `voip-sip-${fi}`;
                        return (
                          <div key={fi} className="flex justify-between items-start gap-3 group">
                              <div className="flex-1">
                                <span className="font-mono text-[#00d4ff] text-[12px] cursor-pointer hover:text-[#00eeff]" onClick={() => copyToClipboard(fil.f, uid)}>{fil.f}</span>
                                <div className="text-[11px] text-[#8fa3c0] mt-0.5">{fil.d}</div>
                              </div>
                              <button onClick={() => copyToClipboard(fil.f, uid)} className={`shrink-0 p-1.5 rounded border text-[10px] transition-all ${copiedKeys[uid] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/10' : 'border-white/10 text-[#4d6278] opacity-0 group-hover:opacity-100 hover:text-[#e2eaf8]'}`}>{copiedKeys[uid] ? <Check size={14}/> : <Copy size={14}/>}</button>
                          </div>
                        )
                     })}
                   </div>
                </div>

                <div className="border border-white/10 rounded-md bg-[#080c14] overflow-hidden">
                   <div className="bg-[#111a2e] px-4 py-2 text-[12px] font-bold text-[#00ff9d] uppercase tracking-[1px] border-b border-white/10">RTP Audio Stream</div>
                   <div className="p-4 space-y-4 text-[13px]">
                     {[
                       { f: 'rtp', d: 'All Real-time Transport Protocol media' },
                       { f: 'rtp.marker == 1', d: 'Start of a new talkspurt' },
                       { f: 'rtp.ssrc == 0x12345678', d: 'Isolate one specific audio stream' },
                       { f: 'rtp.pt == 0', d: 'Identify G.711 PCMU codec' },
                     ].map((fil, fi) => {
                        const uid = `voip-rtp-${fi}`;
                        return (
                          <div key={fi} className="flex justify-between items-start gap-3 group">
                              <div className="flex-1">
                                <span className="font-mono text-[#00d4ff] text-[12px] cursor-pointer hover:text-[#00eeff]" onClick={() => copyToClipboard(fil.f, uid)}>{fil.f}</span>
                                <div className="text-[11px] text-[#8fa3c0] mt-0.5">{fil.d}</div>
                              </div>
                              <button onClick={() => copyToClipboard(fil.f, uid)} className={`shrink-0 p-1.5 rounded border text-[10px] transition-all ${copiedKeys[uid] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/10' : 'border-white/10 text-[#4d6278] opacity-0 group-hover:opacity-100 hover:text-[#e2eaf8]'}`}>{copiedKeys[uid] ? <Check size={14}/> : <Copy size={14}/>}</button>
                          </div>
                        )
                     })}
                   </div>
                </div>
              </div>

              <div className="p-5 border border-[#00d4ff]/30 rounded-lg bg-[#00d4ff]/[0.05]">
                <h4 className="text-[16px] font-bold text-[#00d4ff] mb-2">🎧 Playing Back Voice Calls</h4>
                <p className="text-[13px] text-[#e2eaf8] mb-4 leading-[1.6]">
                  If the RTP packets are unencrypted (not SRTP), Wireshark can reassemble and play the audio.
                </p>
                <ol className="list-decimal pl-5 space-y-2 text-[12px] text-[#8fa3c0]">
                  <li>Go to <strong>Telephony → VoIP Calls</strong>.</li>
                  <li>Select the call from the list and click <strong>Play Streams</strong>.</li>
                  <li>Click the play button to listen. You can play both sides of the conversation or isolate one speaker.</li>
                  <li className="mt-2"><em>Need to analyze jitter?</em> Go to <strong>Telephony → RTP → RTP Streams</strong>, select the stream, and click <strong>Analyze</strong> for jitter/packet loss graphs.</li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* Wireless */}
        {activeTab === 'wireless' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4 tracking-tight">Wireless (802.11) Diagnostics</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                Monitor mode captures are required to see 802.11 management frames.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-[#ffb020]/30 rounded-md bg-[#ffb020]/[0.05] p-5">
                   <h4 className="text-[14px] font-bold text-[#ffb020] mb-3">802.11 Management & Roaming</h4>
                   <div className="space-y-3">
                     {[
                       { f: 'wlan.fc.type_subtype == 0x08', d: 'Beacon frames (SSID broadcasts)' },
                       { f: 'wlan.fc.type_subtype == 0x04', d: 'Probe Requests (Clients looking for SSIDs)' },
                       { f: 'wlan.fc.type_subtype == 0x05', d: 'Probe Responses' },
                       { f: 'wlan.fc.type_subtype == 0x0b', d: 'Authentication frames' },
                       { f: 'wlan.fc.subtype == 12', d: 'Deauthentication (Drop/Disconnect event)' },
                     ].map((fil, fi) => {
                        const uid = `wifi-mgmt-${fi}`;
                        return (
                          <div key={fi} className="flex justify-between items-start gap-3 group">
                              <div className="flex-1">
                                <span className="font-mono text-[#00d4ff] text-[12px] cursor-pointer hover:text-[#00eeff]" onClick={() => copyToClipboard(fil.f, uid)}>{fil.f}</span>
                                <div className="text-[11px] text-[#8fa3c0] mt-0.5">{fil.d}</div>
                              </div>
                              <button onClick={() => copyToClipboard(fil.f, uid)} className={`shrink-0 p-1.5 rounded border text-[10px] transition-all ${copiedKeys[uid] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/10' : 'border-white/10 text-[#4d6278] opacity-0 group-hover:opacity-100 hover:text-[#e2eaf8]'}`}>{copiedKeys[uid] ? <Check size={14}/> : <Copy size={14}/>}</button>
                          </div>
                        )
                     })}
                   </div>
                </div>

                <div className="border border-[#00ff9d]/30 rounded-md bg-[#00ff9d]/[0.05] p-5">
                   <h4 className="text-[14px] font-bold text-[#00ff9d] mb-3">WPA/WPA2 Handshakes & Decryption</h4>
                   <div className="space-y-3 mb-4">
                     {[
                       { f: 'eapol', d: '4-Way Handshake packets' },
                       { f: 'wlan.fc.type_subtype == 0x01 || eapol', d: 'Assoc requests + EAPOL' },
                     ].map((fil, fi) => {
                        const uid = `wifi-wpa-${fi}`;
                        return (
                          <div key={fi} className="flex justify-between items-start gap-3 group">
                              <div className="flex-1">
                                <span className="font-mono text-[#00d4ff] text-[12px] cursor-pointer hover:text-[#00eeff]" onClick={() => copyToClipboard(fil.f, uid)}>{fil.f}</span>
                                <div className="text-[11px] text-[#8fa3c0] mt-0.5">{fil.d}</div>
                              </div>
                              <button onClick={() => copyToClipboard(fil.f, uid)} className={`shrink-0 p-1.5 rounded border text-[10px] transition-all ${copiedKeys[uid] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/10' : 'border-white/10 text-[#4d6278] opacity-0 group-hover:opacity-100 hover:text-[#e2eaf8]'}`}>{copiedKeys[uid] ? <Check size={14}/> : <Copy size={14}/>}</button>
                          </div>
                        )
                     })}
                   </div>
                   <h5 className="text-[12px] font-bold text-white mb-1">How to decrypt WPA2 Personal:</h5>
                   <ul className="text-[11px] text-[#8fa3c0] list-disc pl-4 space-y-1">
                     <li>You MUST capture the EAPOL 4-way handshake.</li>
                     <li>Go to <strong>Edit → Preferences → Protocols → IEEE 802.11</strong>.</li>
                     <li>Click <strong>Edit...</strong> next to Decryption Keys.</li>
                     <li>Add Key Type: <code>wpa-pwd</code>, Key: <code>password:SSID</code>.</li>
                   </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Routing protocols */}
        {activeTab === 'routing' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4 tracking-tight">Routing Protocols</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                Diagnose broken adjacencies, flapping routes, and MTU mismatches breaking routing.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-white/10 rounded-md bg-[#080c14] p-4">
                  <h4 className="text-[14px] font-bold text-[#b57aff] mb-3">BGP (Border Gateway Protocol)</h4>
                  <div className="space-y-3">
                     {[
                       { f: 'tcp.port == 179', d: 'All BGP traffic' },
                       { f: 'bgp.type == 1', d: 'BGP OPEN messages' },
                       { f: 'bgp.type == 3', d: 'BGP NOTIFICATION (Errors/Drops)' },
                       { f: 'bgp.type == 2', d: 'UPDATE messages (Routes)' }
                     ].map((fil, fi) => {
                        const uid = `bgp-${fi}`;
                        return (
                          <div key={fi} className="group relative">
                            <span className="font-mono text-[#00d4ff] text-[11px] block cursor-pointer hover:text-[#00eeff]" onClick={() => copyToClipboard(fil.f, uid)}>{fil.f}</span>
                            <div className="text-[10px] text-[#8fa3c0]">{fil.d}</div>
                          </div>
                        )
                     })}
                   </div>
                </div>

                <div className="border border-white/10 rounded-md bg-[#080c14] p-4">
                  <h4 className="text-[14px] font-bold text-[#ffb020] mb-3">OSPF</h4>
                  <div className="space-y-3">
                     {[
                       { f: 'ospf', d: 'All OSPF traffic' },
                       { f: 'ospf.msg == 1', d: 'Hello packets (check timers!)' },
                       { f: 'ospf.msg == 4', d: 'Link State Update (LSU)' },
                       { f: 'ospf.msg == 2', d: 'Database Description' }
                     ].map((fil, fi) => {
                        const uid = `ospf-${fi}`;
                        return (
                          <div key={fi} className="group relative">
                            <span className="font-mono text-[#00d4ff] text-[11px] block cursor-pointer hover:text-[#00eeff]" onClick={() => copyToClipboard(fil.f, uid)}>{fil.f}</span>
                            <div className="text-[10px] text-[#8fa3c0]">{fil.d}</div>
                          </div>
                        )
                     })}
                   </div>
                   <div className="mt-3 text-[10px] text-white/50 border-t border-white/10 pt-2">Tip: Check Hello/Dead timers and Area ID inside OSPF Hellos!</div>
                </div>

                <div className="border border-white/10 rounded-md bg-[#080c14] p-4">
                  <h4 className="text-[14px] font-bold text-[#00ff9d] mb-3">EIGRP</h4>
                  <div className="space-y-3">
                     {[
                       { f: 'eigrp', d: 'All EIGRP traffic' },
                       { f: 'eigrp.opcode == 5', d: 'EIGRP Hello' },
                       { f: 'eigrp.opcode == 1', d: 'EIGRP Update' },
                     ].map((fil, fi) => {
                        const uid = `eigrp-${fi}`;
                        return (
                          <div key={fi} className="group relative">
                            <span className="font-mono text-[#00d4ff] text-[11px] block cursor-pointer hover:text-[#00eeff]" onClick={() => copyToClipboard(fil.f, uid)}>{fil.f}</span>
                            <div className="text-[10px] text-[#8fa3c0]">{fil.d}</div>
                          </div>
                        )
                     })}
                   </div>
                   <div className="mt-3 text-[10px] text-white/50 border-t border-white/10 pt-2">Tip: K-values MUST match for adj to form.</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* IoT & Cloud */}
        {activeTab === 'iot' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4 tracking-tight">IoT & Cloud Tunnels</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <h4 className="text-[14px] font-bold text-white mb-3">IoT Protocols</h4>
                   <div className="border border-white/10 rounded-md bg-[#080c14] p-4 space-y-3">
                     {[
                       { f: 'mqtt', d: 'Message Queuing Telemetry Transport' },
                       { f: 'mqtt.msgtype == 1', d: 'MQTT CONNECT' },
                       { f: 'mqtt.topic contains "sensor"', d: 'Filter by specific MQTT topic' },
                       { f: 'coap', d: 'Constrained Application Protocol' },
                     ].map((fil, fi) => {
                        const uid = `iot-${fi}`;
                        return (
                          <div key={fi} className="flex justify-between items-start gap-3 group">
                              <div className="flex-1">
                                <span className="font-mono text-[#00d4ff] text-[12px] cursor-pointer hover:text-[#00eeff]" onClick={() => copyToClipboard(fil.f, uid)}>{fil.f}</span>
                                <div className="text-[11px] text-[#8fa3c0] mt-0.5">{fil.d}</div>
                              </div>
                              <button onClick={() => copyToClipboard(fil.f, uid)} className={`shrink-0 p-1.5 rounded border text-[10px] transition-all ${copiedKeys[uid] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/10' : 'border-white/10 text-[#4d6278] opacity-0 group-hover:opacity-100'}`}>{copiedKeys[uid] ? <Check size={14}/> : <Copy size={14}/>}</button>
                          </div>
                        )
                     })}
                   </div>
                </div>

                <div>
                   <h4 className="text-[14px] font-bold text-white mb-3">Cloud Tunnels (Overlay Networks)</h4>
                   <div className="border border-white/10 rounded-md bg-[#080c14] p-4 space-y-3">
                     {[
                       { f: 'vxlan', d: 'Virtual eXtensible LAN (AWS/Azure/NSX)' },
                       { f: 'vxlan.vni == 100', d: 'Filter specific VXLAN Network Identifier' },
                       { f: 'gre', d: 'Generic Routing Encapsulation' },
                       { f: 'ip.proto == 47', d: 'IP Protocol 47 (GRE)' },
                       { f: 'ip.addr == 10.0.0.1', d: 'NOTE: You can filter the INNER IP address normally once Wireshark decodes the tunnel' },
                     ].map((fil, fi) => {
                        const uid = `cloud-${fi}`;
                        return (
                          <div key={fi} className="flex justify-between items-start gap-3 group">
                              <div className="flex-1">
                                <span className="font-mono text-[#00d4ff] text-[12px] cursor-pointer hover:text-[#00eeff]" onClick={() => copyToClipboard(fil.f, uid)}>{fil.f}</span>
                                <div className="text-[11px] text-[#8fa3c0] mt-0.5">{fil.d}</div>
                              </div>
                              <button onClick={() => copyToClipboard(fil.f, uid)} className={`shrink-0 p-1.5 rounded border text-[10px] transition-all ${copiedKeys[uid] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/10' : 'border-white/10 text-[#4d6278] opacity-0 group-hover:opacity-100'}`}>{copiedKeys[uid] ? <Check size={14}/> : <Copy size={14}/>}</button>
                          </div>
                        )
                     })}
                   </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Database */}
        {activeTab === 'database' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4 tracking-tight">Database Wire Protocols</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                Find the exact SQL query slowing down the application without looking at the DB server logs.
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: 'TDS (Microsoft SQL Server)',
                    color: 'text-[#ffb020]',
                    bg: 'bg-[#ffb020]/10',
                    desc: 'Tabular Data Stream protocol over port 1433.',
                    filters: [
                      { f: 'tds', d: 'All MS SQL traffic' },
                      { f: 'tds.query', d: 'Extract the actual SQL query plaintext' },
                      { f: 'tds.query contains "SELECT"', d: 'Filter for specific queries' },
                    ]
                  },
                  {
                    title: 'PostgreSQL',
                    color: 'text-[#00d4ff]',
                    bg: 'bg-[#00d4ff]/10',
                    desc: 'Postgres wire protocol over port 5432.',
                    filters: [
                      { f: 'pgsql', d: 'All Postgres traffic' },
                      { f: 'pgsql.query', d: 'Extract the SQL query string' },
                      { f: 'pgsql.val.error', d: 'Postgres execution errors' },
                    ]
                  },
                  {
                    title: 'MySQL',
                    color: 'text-[#00ff9d]',
                    bg: 'bg-[#00ff9d]/[0.08]',
                    desc: 'MySQL protocol over port 3306.',
                    filters: [
                      { f: 'mysql', d: 'All MySQL traffic' },
                      { f: 'mysql.query', d: 'Extract the SQL query string' },
                      { f: 'mysql.error_code', d: 'MySQL execution errors' },
                    ]
                  }
                ].map((db, di) => (
                  <div key={di} className="border border-white/10 rounded-md overflow-hidden bg-[#080c14] flex flex-col md:flex-row">
                    <div className={`md:w-1/3 p-4 border-r border-white/10 ${db.bg}`}>
                      <h4 className={`text-[14px] font-bold ${db.color} mb-1`}>{db.title}</h4>
                      <div className="text-[11px] text-[#e2eaf8]/70">{db.desc}</div>
                    </div>
                    <div className="md:w-2/3 p-4 space-y-3">
                      {db.filters.map((fil, fi) => {
                          const uid = `db-${di}-${fi}`;
                          return (
                            <div key={fi} className="flex justify-between items-start gap-3 group">
                              <div className="flex-1">
                                <span className="font-mono text-[#00d4ff] text-[12px] cursor-pointer hover:text-[#00eeff]" onClick={() => copyToClipboard(fil.f, uid)}>{fil.f}</span>
                                <div className="text-[11px] text-[#8fa3c0] mt-0.5">{fil.d}</div>
                              </div>
                              <button onClick={() => copyToClipboard(fil.f, uid)} className={`shrink-0 p-1.5 rounded border text-[10px] transition-all ${copiedKeys[uid] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/10' : 'border-white/10 text-[#4d6278] opacity-0 group-hover:opacity-100 hover:text-[#e2eaf8]'}`}>{copiedKeys[uid] ? <Check size={14}/> : <Copy size={14}/>}</button>
                            </div>
                          )
                      })}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 border border-[#b57aff]/30 rounded-lg bg-[#b57aff]/[0.05]">
                <h4 className="text-[14px] font-bold text-[#b57aff] mb-2">Analyzing SQL Latency</h4>
                <p className="text-[13px] text-[#e2eaf8] leading-[1.6]">
                  To find slow database queries: Filter for <code>pgsql.query</code> (or tds/mysql), add the query field as a custom column, then track the TCP Stream or calculate the time delta to the first response packet. If the query runs instantly in packet land but the app is slow, the delay is inside the application code, not the database.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
