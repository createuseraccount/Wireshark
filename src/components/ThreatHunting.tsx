import { useState } from 'react';
import { Copy, Check, ShieldAlert } from 'lucide-react';

const THREAT_SIGNATURES = [
  {
    id: 'c2',
    title: 'Command & Control (C2) Beaconing',
    subtitle: 'Malware continuously checking in with an external attacker-controlled server.',
    icon: '📡',
    color: 'text-[#ff4f5e]',
    bg: 'bg-[#ff4f5e]/10',
    border: 'border-[#ff4f5e]/30',
    signatures: [
      {
        name: 'HTTP Timing Cadence (Beaconing)',
        filter: 'http.request.method == "GET" or http.request.method == "POST"',
        description: 'Once filtered, go to `Statistics → I/O Graphs`. Plot this filter to look for perfectly periodic spikes (e.g., every 60 seconds) indicating an automated beacon, not human web browsing.',
      },
      {
        name: 'Cobalt Strike Default Profiles',
        filter: 'http.request.uri matches "^/[A-Za-z0-9]{4,5}$" or http.cookie contains "JSESSIONID="',
        description: 'Detects default Malleable C2 profiles in Cobalt Strike using short alphanumeric URIs.',
      },
      {
        name: 'DNS Text Records as C2',
        filter: 'dns.qry.type == 16 and dns.resp.len > 100',
        description: 'Looks for DNS TXT responses that are unusually long, often used to bypass firewalls and sneak commands disguised as DNS records.',
      },
      {
        name: 'Suspicious TLS SNI (IP Address)',
        filter: 'tls.handshake.extensions.server_name matches "[0-9]{1,3}\\\\.[0-9]{1,3}\\\\.[0-9]{1,3}\\\\.[0-9]{1,3}"',
        description: 'Legitimate TLS uses domain names in the SNI. Malware often uses raw IP addresses, which this regex detects.',
      }
    ]
  },
  {
    id: 'exfil',
    title: 'Data Exfiltration',
    subtitle: 'Sensitive internal data being packaged and smuggled out of the network.',
    icon: '📦',
    color: 'text-[#ffb020]',
    bg: 'bg-[#ffb020]/10',
    border: 'border-[#ffb020]/30',
    signatures: [
      {
        name: 'DNS Tunneling (Long Subdomains)',
        filter: 'dns.qry.name.len > 100 and dns.flags.response == 0',
        description: 'Attackers encode data (like base64) into the subdomains of DNS requests (e.g., `dXNlcm5hbWU6cGFzc3dvcmQ.evil.com`).',
      },
      {
        name: 'ICMP Tunneling (Large Ping Payloads)',
        filter: 'icmp.data_len > 48',
        description: 'Standard ping sends 32 or 48 bytes of data. If the data length is massive, it implies a reverse shell or data stream hidden inside ICMP.',
      },
      {
        name: 'High Outbound Volume on Non-Standard Ports',
        filter: 'tcp.len > 5000 and (tcp.dstport != 443 and tcp.dstport != 80)',
        description: 'Finds sessions transferring large amounts of data to internet destinations bypassing common web ports.',
      }
    ]
  },
  {
    id: 'exploits',
    title: 'Exploits & Application Attacks',
    subtitle: 'Signatures for common CVEs and injection attacks moving across the wire.',
    icon: '💥',
    color: 'text-[#b57aff]',
    bg: 'bg-[#b57aff]/10',
    border: 'border-[#b57aff]/30',
    signatures: [
      {
        name: 'Log4j (CVE-2021-44228) JNDI Lookup',
        filter: 'http.request.uri contains "${jndi:" or http.user_agent contains "${jndi:"',
        description: 'Detects the classic Log4shell string attempting to force the server into connecting to an external LDAP/RMI server.',
      },
      {
        name: 'SQL Injection (Path or Query)',
        filter: 'http.request.uri matches "(?i)(select.*from|union.*select|insert.*into)"',
        description: 'Detects SQL syntax keywords in clear-text HTTP URL parameters or paths.',
      },
      {
        name: 'Cross-Site Scripting (XSS)',
        filter: 'http.request.uri matches "(?i)<script" or http.request.uri contains "%3Cscript"',
        description: 'Spot basic `<script>` tags injected into URLs.',
      },
      {
        name: 'Directory Traversal',
        filter: 'http.request.uri contains "../" or http.request.uri contains "..%2f"',
        description: 'Detects attempts to break out of the web root to access `/etc/passwd` or `C:\\Windows\\System32`.',
      }
    ]
  },
  {
    id: 'lateral',
    title: 'Lateral Movement',
    subtitle: 'Attackers or worms (like WannaCry) attempting to pivot internally.',
    icon: '🦠',
    color: 'text-[#00d4ff]',
    bg: 'bg-[#00d4ff]/10',
    border: 'border-[#00d4ff]/30',
    signatures: [
      {
        name: 'IPC$ / Admin Share Enumeration',
        filter: 'smb2.cmd == 0x03 and (smb2.tree contains "IPC$" or smb2.tree contains "ADMIN$" or smb2.tree contains "C$")',
        description: 'Detects attackers mapping hidden administrative shares to run PsExec, WMI, or drop ransomware.',
      },
      {
        name: 'Internal Network Sweeping (Ping Sweep / Port Scan)',
        filter: 'tcp.flags.syn==1 and tcp.flags.ack==0 and ip.dst==10.0.0.0/8',
        description: 'Detects a flood of SYN packets to internal subnets. Sort by time or use I/O graphs to confirm rapid, sequential scanning.',
      },
      {
        name: 'RDP Brute Force Attempt',
        filter: 'tcp.port == 3389 and tcp.flags.syn==1 and frame.time_delta < 0.1',
        description: 'Visual indicator of rapid connection attempts to the Remote Desktop port.',
      }
    ]
  }
];

export default function ThreatHunting() {
  const [copiedKeys, setCopiedKeys] = useState<{ [key: string]: boolean }>({});

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeys((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCopiedKeys((prev) => ({ ...prev, [id]: false }));
    }, 1500);
  };

  return (
    <div className="w-full">
      <div className="pt-[72px] pb-12 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#ff4f5e]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="w-16 h-16 bg-[#ff4f5e]/10 border border-[#ff4f5e]/30 rounded-2xl flex items-center justify-center text-[#ff4f5e] mb-6 shadow-[#ff4f5e]/20 shadow-xl">
            <ShieldAlert size={32} />
          </div>
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            Threat Hunting <span className="text-[#ff4f5e]">& Signatures</span>
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[800px] mx-auto">
            A specialized view dedicated to cybersecurity. Map out exact packet-level signatures for modern attacks and Indicators of Compromise (IoCs).
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {THREAT_SIGNATURES.map((toolkit) => (
            <div key={toolkit.id} className="bg-[#0d1320] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col">
              <div className={`p-6 border-b ${toolkit.border} ${toolkit.bg} flex items-start gap-4`}>
                <div className="text-3xl">{toolkit.icon}</div>
                <div>
                  <h3 className={`text-[18px] font-bold ${toolkit.color} tracking-tight`}>{toolkit.title}</h3>
                  <p className="text-[#e2eaf8] text-[12px] mt-1 leading-[1.6]">
                    {toolkit.subtitle}
                  </p>
                </div>
              </div>
              
              <div className="p-6 space-y-6 flex-1 bg-[#080c14]">
                {toolkit.signatures.map((sig, idx) => {
                  const uid = `${toolkit.id}-${idx}`;
                  return (
                    <div key={idx} className="group relative">
                      <div className="flex justify-between items-end mb-2">
                        <h4 className="text-[13px] font-bold text-white tracking-tight">{sig.name}</h4>
                        <button 
                          onClick={() => copyToClipboard(sig.filter, uid)}
                          className={`flex items-center gap-1.5 px-2 py-1 rounded text-[10px] uppercase tracking-wider font-bold transition-all ${
                            copiedKeys[uid] 
                              ? 'bg-[#00ff9d]/20 text-[#00ff9d] border border-[#00ff9d]/50' 
                              : 'bg-white/5 text-[#8fa3c0] border border-white/10 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {copiedKeys[uid] ? <><Check size={12}/> Copied</> : <><Copy size={12}/> Copy Filter</>}
                        </button>
                      </div>
                      
                      <div 
                        onClick={() => copyToClipboard(sig.filter, uid)}
                        className={`font-mono text-[13px] p-3 rounded-lg border cursor-pointer break-all mb-3 transition-colors ${
                          copiedKeys[uid] ? 'bg-[#00ff9d]/5 border-[#00ff9d]/30 text-[#00ff9d]' : 'bg-[#111a2e] border-white/5 text-[#00d4ff] hover:border-[#00d4ff]/30'
                        }`}
                      >
                        {sig.filter}
                      </div>

                      <div className="text-[12px] text-[#8fa3c0] leading-[1.6] pl-3 border-l-2 border-white/10">
                        {sig.description}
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
  );
}
