import React, { useState } from 'react';
import { Copy, Check, Server, Shield, Network, Cpu, Globe, Terminal } from 'lucide-react';

interface FilterRow {
  filter: string;
  description: string;
  context?: string;
}

interface FilterGroup {
  heading: string;
  colorClass: string;
  rows: FilterRow[];
}

interface SubTab {
  id: string;
  label: string;
  groups: FilterGroup[];
}

interface VendorData {
  id: string;
  name: string;
  subtitle: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  quickPorts: { label: string; value: string; color: string }[];
  captureCli: { title: string; cmd: string; desc: string }[];
  subTabs: SubTab[];
}

const VENDOR_PLAYBOOKS: VendorData[] = [
  {
    id: 'proxysg',
    name: 'Broadcom ProxySG',
    subtitle: 'Explicit proxy, WCCP v2, SSL interception, ICAP malware scanning & proxy auth (NTLM/Kerberos).',
    accentColor: '#00d4ff',
    badgeBg: 'bg-[#00d4ff]/10',
    badgeText: 'text-[#00d4ff]',
    badgeBorder: 'border-[#00d4ff]/30',
    quickPorts: [
      { label: 'Explicit Proxy', value: '8080', color: 'text-[#00d4ff]' },
      { label: 'ICAP Port', value: '1344', color: 'text-[#00ff9d]' },
      { label: 'Proxy Auth', value: '407', color: 'text-[#ffb020]' },
      { label: 'WCCP v2', value: '2049', color: 'text-[#ff4f5e]' },
    ],
    captureCli: [
      {
        title: 'ProxySG Management Console Capture',
        cmd: 'pcap start <filter_name> interface 0:0',
        desc: 'Execute via SGOS SSH CLI to capture raw traffic on physical interfaces before policy processing.'
      },
      {
        title: 'Tshark Dissect Proxy Traffic with HTTP',
        cmd: 'tshark -r proxysg.pcap -d tcp.port==8080,http -Y "http.response.code == 407"',
        desc: 'Forces Tshark/Wireshark to decode port 8080 as plaintext HTTP to analyze proxy challenge headers.'
      }
    ],
    subTabs: [
      {
        id: 'explicit',
        label: 'Explicit Proxy & WCCP',
        groups: [
          {
            heading: 'Explicit Proxy & Tunneling (Ports 8080 / 3128)',
            colorClass: 'bg-[#00d4ff]/10 text-[#00d4ff]',
            rows: [
              { filter: 'tcp.port == 8080 or tcp.port == 3128', description: 'All traffic entering or leaving ProxySG explicit proxy ports.' },
              { filter: 'http.request.method == "CONNECT"', description: 'HTTP CONNECT tunnel requests for HTTPS sites via explicit proxy.' },
              { filter: 'http.response.code == 200 and http.request.method == "CONNECT"', description: 'Successful HTTP CONNECT tunnel established by ProxySG.' },
              { filter: 'ip.proto == 47 and udp.port == 2049', description: 'WCCP v2 GRE-encapsulated redirected traffic from router to ProxySG.' }
            ]
          },
          {
            heading: 'Proxy Authentication Challenges',
            colorClass: 'bg-[#ffb020]/10 text-[#ffb020]',
            rows: [
              { filter: 'http.response.code == 407', description: 'Proxy Authentication Required challenge returned by ProxySG.' },
              { filter: 'http.proxy_authorization', description: 'Client sending Proxy-Authorization header credentials to ProxySG.' },
              { filter: 'http.proxy_authorization contains "NTLM" or http.proxy_authorization contains "Negotiate"', description: 'NTLMSSP or Kerberos ticket negotiation through proxy.' }
            ]
          },
          {
            heading: 'Explicit Proxy Faults & Errors',
            colorClass: 'bg-[#ff4f5e]/10 text-[#ff4f5e]',
            rows: [
              { filter: 'tcp.flags.reset == 1 and tcp.dstport == 8080', description: 'TCP Reset sent to proxy port — proxy service down or connection refused.' },
              { filter: 'http.response.code == 503 and tcp.dstport == 8080', description: 'ProxySG 503 Service Unavailable — Proxy cannot reach upstream origin server.' }
            ]
          }
        ]
      },
      {
        id: 'ssl_icap',
        label: 'SSL Inspection & ICAP',
        groups: [
          {
            heading: 'SSL / TLS Inspection (MITM)',
            colorClass: 'bg-[#00ff9d]/10 text-[#00ff9d]',
            rows: [
              { filter: 'tls.handshake.type == 11 and tls.handshake.certificates contains "ProxySG"', description: 'Identifies certificates re-signed by ProxySG Issuer CA.' },
              { filter: 'tls.alert_message and tcp.port == 8080', description: 'TLS Alerts occurring during proxy SSL intercept handshake.' }
            ]
          },
          {
            heading: 'ICAP Content Inspection (Port 1344)',
            colorClass: 'bg-[#b57aff]/10 text-[#b57aff]',
            rows: [
              { filter: 'icap or tcp.port == 1344', description: 'All ICAP traffic between ProxySG and AV/DLP scanning engines.' },
              { filter: 'icap.response.code >= 400', description: 'ICAP error codes or virus/DLP blocks (e.g., ICAP 201 Modified or 4xx/5xx).' }
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'cisco',
    name: 'Cisco Systems (ASA, FTD, Nexus, ISE)',
    subtitle: 'Proprietary Cisco protocols, voice (SCCP), ASA/FTD drops, NetFlow, RADIUS 802.1X, HSRP/CDP/VTP/PAGP, and Nexus VXLAN overlays.',
    accentColor: '#00e5ff',
    badgeBg: 'bg-[#00e5ff]/10',
    badgeText: 'text-[#00e5ff]',
    badgeBorder: 'border-[#00e5ff]/30',
    quickPorts: [
      { label: 'RADIUS Auth', value: '1812', color: 'text-[#00e5ff]' },
      { label: 'HSRP UDP', value: '1985', color: 'text-[#00ff9d]' },
      { label: 'TACACS+', value: '49', color: 'text-[#ffb020]' },
      { label: 'VXLAN UDP', value: '4789', color: 'text-[#b57aff]' },
    ],
    captureCli: [
      {
        title: 'Cisco ASA In-Line Packet Capture',
        cmd: 'capture CAP_IN interface inside match ip host 10.1.1.50 host 192.168.10.10',
        desc: 'Configures ASA hardware capture buffer on the inside interface for specific bidirectional flow.'
      },
      {
        title: 'Cisco FTD / Firepower LINA Engine Capture',
        cmd: 'capture-traffic interface inside match ip any any dump-file disk0:/ftd_cap.pcap',
        desc: 'Captures packets directly from Firepower Threat Defense (FTD) diagnostic shell.'
      }
    ],
    subTabs: [
      {
        id: 'cisco_protocols',
        label: 'Proprietary Protocols & Voice',
        groups: [
          {
            heading: '★ Single All-in-One Cisco Dissector Filter',
            colorClass: 'bg-[#00e5ff]/20 text-[#00e5ff] font-extrabold',
            rows: [
              { filter: 'cdp || hsrp || eigrp || vtp || dtp || sccp || pagp', description: 'Single composite display filter to isolate all Cisco proprietary control plane, trunking, routing, and voice traffic instantly.' }
            ]
          },
          {
            heading: 'Cisco Proprietary Layer 2/3 & Voice Dissectors',
            colorClass: 'bg-[#00e5ff]/10 text-[#00e5ff]',
            rows: [
              { filter: 'cdp', description: 'Cisco Discovery Protocol — Filters Layer 2 multicast frames used by Cisco devices to announce neighbors.' },
              { filter: 'hsrp', description: 'Hot Standby Router Protocol — Filters Cisco FHRP heartbeat and active/standby state traffic (UDP port 1985).' },
              { filter: 'eigrp', description: 'Enhanced Interior Gateway Routing Protocol — Filters Cisco proprietary distance-vector routing protocol packets.' },
              { filter: 'vtp or dtp', description: 'VLAN Trunking Protocol & Dynamic Trunking Protocol — Filters Layer 2 trunk negotiation frames between Cisco switches.' },
              { filter: 'sccp', description: 'Skinny Client Control Protocol — Filters Cisco Unified Communications (VoIP CallManager) signaling traffic.' },
              { filter: 'pagp', description: 'Port Aggregation Protocol — Filters Cisco proprietary EtherChannel negotiation frames.' }
            ]
          }
        ]
      },
      {
        id: 'asa_ftd',
        label: 'ASA / FTD & 802.1X ISE',
        groups: [
          {
            heading: 'Cisco ASA & Firepower Diagnostics',
            colorClass: 'bg-[#00e5ff]/10 text-[#00e5ff]',
            rows: [
              { filter: 'cisco_asa or cisco_ipsec', description: 'Cisco proprietary dissection fields and embedded metadata.' },
              { filter: 'tcp.flags.reset == 1 and ip.ttl == 255', description: 'TCP Reset directly generated by Cisco ASA/FTD kernel.' },
              { filter: 'icmp.type == 3 and icmp.code == 4', description: 'Fragmentation Needed (Path MTU Discovery) dropped by ASA ACL.' }
            ]
          },
          {
            heading: 'ISE & 802.1X RADIUS Authentication',
            colorClass: 'bg-[#ffb020]/10 text-[#ffb020]',
            rows: [
              { filter: 'radius or udp.port == 1812 or udp.port == 1813', description: 'All RADIUS Authentication & Accounting traffic with Cisco ISE.' },
              { filter: 'radius.code == 3', description: 'RADIUS Access-Reject packet — Authentication failure on Cisco ISE.' },
              { filter: 'eap or eapol', description: 'Extensible Authentication Protocol over LAN (802.1X port authentication).' }
            ]
          }
        ]
      },
      {
        id: 'cisco_infra',
        label: 'NetFlow, VXLAN & Control Plane',
        groups: [
          {
            heading: 'NetFlow & IPFIX Export (UDP 2055/9995)',
            colorClass: 'bg-[#00ff9d]/10 text-[#00ff9d]',
            rows: [
              { filter: 'cflow or netflow or ipfix', description: 'Cisco NetFlow v5/v9 and IPFIX flow records exported from routers/switches.' },
              { filter: 'udp.port == 2055 or udp.port == 9995', description: 'Standard Cisco NetFlow collector ports.' }
            ]
          },
          {
            heading: 'Switching & Routing Protocols (HSRP, CDP, VXLAN)',
            colorClass: 'bg-[#b57aff]/10 text-[#b57aff]',
            rows: [
              { filter: 'hsrp or hsrp2', description: 'Cisco Hot Standby Router Protocol heartbeat and state transitions.' },
              { filter: 'cdp or vtp', description: 'Cisco Discovery Protocol & VLAN Trunking Protocol frames.' },
              { filter: 'vxlan or udp.port == 4789', description: 'Cisco Nexus VXLAN overlay encapsulated tenant traffic.' }
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'paloalto',
    name: 'Palo Alto Networks (PAN-OS)',
    subtitle: 'App-ID, User-ID mapping, GlobalProtect SSL VPN, IPsec, PAN-OS HA state sync & WildFire sandbox.',
    accentColor: '#ff6b00',
    badgeBg: 'bg-[#ff6b00]/10',
    badgeText: 'text-[#ff6b00]',
    badgeBorder: 'border-[#ff6b00]/30',
    quickPorts: [
      { label: 'GlobalProtect', value: '4795-4797', color: 'text-[#ff6b00]' },
      { label: 'GP IPsec UDP', value: '4501', color: 'text-[#00d4ff]' },
      { label: 'User-ID Agent', value: '5007', color: 'text-[#00ff9d]' },
      { label: 'Syslog Export', value: '514', color: 'text-[#ffb020]' },
    ],
    captureCli: [
      {
        title: 'PAN-OS CLI Packet Capture (Four-stage capture)',
        cmd: 'set capture filter match source 10.0.0.5 destination 8.8.8.8\ndebug pcap on receive-stream\ndebug pcap on transmit-stream',
        desc: 'Sets up hardware packet capture across receive, firewall, transmit, and drop stages in PAN-OS.'
      },
      {
        title: 'View PAN-OS Dropped Packets CLI',
        cmd: 'show counter global filter delta yes packet-filter yes',
        desc: 'Displays real-time hardware drop counters filtered by active packet test filter.'
      }
    ],
    subTabs: [
      {
        id: 'gp_vpn',
        label: 'GlobalProtect & VPN Tunnels',
        groups: [
          {
            heading: '★ Single All-in-One Palo Alto Filter',
            colorClass: 'bg-[#ff6b00]/20 text-[#ff6b00] font-extrabold',
            rows: [
              { filter: 'tcp.port in {4795 4796 4797} || udp.port == 4501 || pan_oss', description: 'Single composite display filter matching GlobalProtect portals/gateways, IPSec tunnels, and PAN-OS HA state sync.' }
            ]
          },
          {
            heading: 'GlobalProtect Portal & Gateway Service Ports',
            colorClass: 'bg-[#ff6b00]/10 text-[#ff6b00]',
            rows: [
              { filter: 'tcp.port == 4795 || tcp.port == 4796 || tcp.port == 4797', description: 'Filters GlobalProtect portal, gateway, and internal gateway service communication.' },
              { filter: 'udp.port == 4501', description: 'Filters GlobalProtect IPsec (UDP) data tunnel traffic.' },
              { filter: 'isakmp || esp', description: 'Filters standard IKE/IPsec VPN tunnels used extensively by Palo Alto firewalls.' },
              { filter: 'pan_oss', description: 'PAN-OS System State — Dissects Palo Alto internal High Availability (HA) state synchronization packets.' }
            ]
          }
        ]
      },
      {
        id: 'pan_app',
        label: 'App-ID & User-ID',
        groups: [
          {
            heading: 'Palo Alto Dissection & App-ID Identification',
            colorClass: 'bg-[#ff6b00]/10 text-[#ff6b00]',
            rows: [
              { filter: 'pan_agent or pan_ws', description: 'Palo Alto User-ID Agent communication and XML API updates.' },
              { filter: 'tcp.port == 5007', description: 'Palo Alto User-ID Windows Agent service listening port.' },
              { filter: 'tls.handshake.extensions.server_name', description: 'SNI header evaluated by Palo Alto App-ID engine before full SSL decryption.' }
            ]
          },
          {
            heading: 'GlobalProtect HTTP Endpoints',
            colorClass: 'bg-[#00d4ff]/10 text-[#00d4ff]',
            rows: [
              { filter: 'http.request.uri contains "/ssl-vpn/login.esp"', description: 'GlobalProtect portal/gateway authentication endpoint.' },
              { filter: 'http.request.uri contains "getconfig.esp"', description: 'GlobalProtect client fetching configuration & routing table from firewall.' }
            ]
          }
        ]
      },
      {
        id: 'pan_decrypt',
        label: 'Decryption & Threat Logs',
        groups: [
          {
            heading: 'PAN-OS SSL Decryption Mirroring',
            colorClass: 'bg-[#00ff9d]/10 text-[#00ff9d]',
            rows: [
              { filter: 'tls.handshake.type == 11 and tls.handshake.certificates contains "Palo Alto"', description: 'Decrypted session re-signed by Palo Alto Forward Trust CA.' },
              { filter: 'tls.alert_message', description: 'Handshake failures caused by Untrusted CA or Certificate Pinning.' }
            ]
          },
          {
            heading: 'WildFire & Threat Prevention',
            colorClass: 'bg-[#ff4f5e]/10 text-[#ff4f5e]',
            rows: [
              { filter: 'http.host contains "wildfire" or http.host contains "paloaltonetworks.com"', description: 'Firewall forwarding suspicious binaries to WildFire Cloud for sandbox analysis.' },
              { filter: 'syslog and syslog.msg contains "THREAT"', description: 'Syslog alerts generated by Palo Alto Threat Prevention engine.' }
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'f5',
    name: 'F5 BIG-IP (LTM, AFM, APM)',
    subtitle: 'BIGipServer & TS cookies, mcpd management daemon, F5ETRAILER metadata dissection, VIPs & pools.',
    accentColor: '#ff2a2a',
    badgeBg: 'bg-[#ff2a2a]/10',
    badgeText: 'text-[#ff2a2a]',
    badgeBorder: 'border-[#ff2a2a]/30',
    quickPorts: [
      { label: 'Management', value: '443 / 8443', color: 'text-[#ff2a2a]' },
      { label: 'mcpd / iQuery', value: '4353', color: 'text-[#00d4ff]' },
      { label: 'Cookie Filter', value: 'BIGipServer', color: 'text-[#00ff9d]' },
      { label: 'F5ETRAILER', value: 'Metadata', color: 'text-[#ffb020]' },
    ],
    captureCli: [
      {
        title: 'F5 BIG-IP tcpdump with F5ETRAILER Metadata (tmm noise)',
        cmd: 'tcpdump -ni 0.0:nnn -s0 -w /var/tmp/f5_capture.pcap host 10.10.10.10',
        desc: ':nnn flag attaches internal F5 trailer data (Virtual Server name, Pool member IP, TMM plugin ID, VLAN).'
      },
      {
        title: 'F5 Client-side AND Server-side simultaneous capture',
        cmd: 'tcpdump -ni 0.0:nnnp -s0 -w /var/tmp/full_proxy.pcap "host 10.1.1.50 or host 172.16.20.100"',
        desc: 'Captures both the client-to-VIP session and the TMM server-side pool connection in one file.'
      }
    ],
    subTabs: [
      {
        id: 'f5_persistence',
        label: 'Persistence, Headers & mcpd',
        groups: [
          {
            heading: '★ Single All-in-One F5 BIG-IP Filter',
            colorClass: 'bg-[#ff2a2a]/20 text-[#ff2a2a] font-extrabold',
            rows: [
              { filter: 'http.cookie contains "BIGipServer" || http.cookie contains "TS" || tcp.port == 4353 || http.server contains "BigIP"', description: 'Single composite display filter targeting BIG-IP persistence cookies, ASM/TS cookies, mcpd daemon traffic, and F5 Server headers.' }
            ]
          },
          {
            heading: 'F5 Session Persistence & Management Daemon',
            colorClass: 'bg-[#ff2a2a]/10 text-[#ff2a2a]',
            rows: [
              { filter: 'http.cookie contains "BIGipServer"', description: 'BIG-IP persistence cookie injected into HTTP responses to maintain session stickiness to pool members.' },
              { filter: 'http.cookie contains "TS"', description: 'F5 ASM/WAF security & traffic management cookies starting with TS (e.g. TS0184a...).' },
              { filter: 'tcp.port == 4353', description: 'Filters F5 proprietary mcpd (Management Control Plane Daemon) & iQuery inter-device traffic.' },
              { filter: 'http.server contains "BigIP"', description: 'Matches HTTP Server response headers where BIG-IP load balancer identifies itself.' }
            ]
          }
        ]
      },
      {
        id: 'f5_trailer',
        label: 'F5ETRAILER & VIP Correlation',
        groups: [
          {
            heading: 'F5ETRAILER Dissection (Wireshark Native Plugin)',
            colorClass: 'bg-[#ff2a2a]/10 text-[#ff2a2a]',
            rows: [
              { filter: 'f5etrailer', description: 'Exposes F5 internal metadata appended to tcpdump -ni 0.0:nnn captures.' },
              { filter: 'f5etrailer.vip', description: 'Filter packets by exact F5 Virtual Server (VIP) name string.' },
              { filter: 'f5etrailer.pool', description: 'Filter packets by exact F5 Pool name string.' },
              { filter: 'f5etrailer.tmm', description: 'Filter by TMM core/blade processing the packet.' }
            ]
          },
          {
            heading: 'Client-Side vs Server-Side Full-Proxy Correlation',
            colorClass: 'bg-[#00d4ff]/10 text-[#00d4ff]',
            rows: [
              { filter: 'ip.addr == 192.168.1.10 or ip.addr == 10.0.0.50', description: 'Matches both client IP and backend Pool Member IP simultaneously.' },
              { filter: 'http.x_forwarded_for', description: 'Inspect X-Forwarded-For header inserted by F5 HTTP Profile.' },
              { filter: 'http.user_agent contains "BigIP" or http.user_agent contains "F5"', description: 'F5 active health check monitors querying backend servers.' }
            ]
          }
        ]
      },
      {
        id: 'f5_services',
        label: 'APM SSL VPN & iQuery',
        groups: [
          {
            heading: 'F5 APM (Access Policy Manager) & SSL VPN',
            colorClass: 'bg-[#00ff9d]/10 text-[#00ff9d]',
            rows: [
              { filter: 'http.cookie contains "MRHSession"', description: 'F5 APM session cookie tracking user authorization state.' },
              { filter: 'http.request.uri contains "/my.policy"', description: 'F5 APM Access Policy execution flow endpoint.' }
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'zscaler',
    name: 'Zscaler (ZIA, ZPA & ZCC)',
    subtitle: 'SNI zscaler/zscloud, PAC files, ZCC Agent User-Agent, GRE/IPsec tunnels, and ZPA App Connectors.',
    accentColor: '#00ff9d',
    badgeBg: 'bg-[#00ff9d]/10',
    badgeText: 'text-[#00ff9d]',
    badgeBorder: 'border-[#00ff9d]/30',
    quickPorts: [
      { label: 'GRE Tunnel', value: 'IP Proto 47', color: 'text-[#00ff9d]' },
      { label: 'ZPA CGNAT', value: '100.64.0.0/16', color: 'text-[#00d4ff]' },
      { label: 'DTLS Port', value: '443 UDP', color: 'text-[#ffb020]' },
      { label: 'SNI Domain', value: 'zscloud.net', color: 'text-[#b57aff]' },
    ],
    captureCli: [
      {
        title: 'Zscaler Client Connector (ZCC) Packet Capture',
        cmd: 'ZSATunnel.exe --log-level=debug --capture-pcap=1',
        desc: 'Enables debug-level PCAP logging inside Zscaler Client Connector daemon on Windows/macOS.'
      },
      {
        title: 'Filter Zscaler Tunnel 2.0 (DTLS/TLS Encapsulation)',
        cmd: 'tshark -r zscaler.pcap -Y "udp.port==443 and ip.dst==165.225.0.0/16"',
        desc: 'Filters DTLS-encapsulated Tunnel 2.0 traffic routed to Zscaler Public Service Edges (ZSE).'
      }
    ],
    subTabs: [
      {
        id: 'zscaler_cloud',
        label: 'TLS SNI, PAC & Agent Header',
        groups: [
          {
            heading: '★ Single All-in-One Zscaler Cloud Filter',
            colorClass: 'bg-[#00ff9d]/20 text-[#00ff9d] font-extrabold',
            rows: [
              { filter: 'tls.handshake.extensions_server_name contains "zscaler" || tls.handshake.extensions_server_name contains "zscloud" || http.host contains "zscaler" || http.user_agent contains "Zscaler"', description: 'Single composite display filter targeting Zscaler TLS SNIs, HTTP hosts, and Zscaler Client Connector user-agent strings.' }
            ]
          },
          {
            heading: 'Zscaler Cloud Infrastructure & Client Identifiers',
            colorClass: 'bg-[#00ff9d]/10 text-[#00ff9d]',
            rows: [
              { filter: 'tls.handshake.extensions_server_name contains "zscaler"', description: 'Filters TLS SNI (Server Name Indication) when client browser requests Zscaler cloud certificates.' },
              { filter: 'tls.handshake.extensions_server_name contains "zscloud"', description: 'zscloud.net is the primary backend cloud domain used by Zscaler distributed nodes.' },
              { filter: 'http.host contains "zscaler"', description: 'Filters HTTP requests directed to Zscaler proxy infrastructure or PAC servers.' },
              { filter: 'http.request.uri contains "pac"', description: 'Identifies the initial PAC (Proxy Auto-Configuration) file download request by client endpoints.' },
              { filter: 'http.user_agent contains "Zscaler"', description: 'Identifies Zscaler Client Connector (ZSA/ZCC) agent communicating with the cloud.' }
            ]
          }
        ]
      },
      {
        id: 'zia',
        label: 'ZIA & GRE Tunnels',
        groups: [
          {
            heading: 'Zscaler Internet Access (ZIA) Tunnel Traffic',
            colorClass: 'bg-[#00ff9d]/10 text-[#00ff9d]',
            rows: [
              { filter: 'ip.proto == 47', description: 'GRE encapsulated packets sent from router/firewall to Zscaler ZEN nodes.' },
              { filter: 'ip.dst == 165.225.0.0/16 or ip.dst == 185.46.212.0/22', description: 'Traffic directed to Zscaler Public Service Edge node subnets.' }
            ]
          },
          {
            heading: 'Zscaler Client Connector (ZCC / ZApp)',
            colorClass: 'bg-[#00d4ff]/10 text-[#00d4ff]',
            rows: [
              { filter: 'http.header contains "Z-Forwarded-For" or http.header contains "X-Zscaler-Client"', description: 'Headers added by ZCC agent for cloud identification.' },
              { filter: 'udp.port == 443 and ip.addr == 165.225.0.0/16', description: 'Zscaler Tunnel 2.0 (ZT2) DTLS stream traffic.' }
            ]
          }
        ]
      },
      {
        id: 'zpa',
        label: 'ZPA Private Access',
        groups: [
          {
            heading: 'Zscaler Private Access (ZPA CGNAT & App Connectors)',
            colorClass: 'bg-[#ffb020]/10 text-[#ffb020]',
            rows: [
              { filter: 'ip.addr == 100.64.0.0/16', description: 'ZPA Synthetic IP range (Carrier-Grade NAT) assigned to internal applications.' },
              { filter: 'tcp.port == 443 and ip.addr == 100.64.0.0/16', description: 'Micro-segmented application access routed via ZPA App Connector.' },
              { filter: 'tls.handshake.extensions.server_name contains "zpa"', description: 'TLS SNI during ZPA Control Plane enrollment.' }
            ]
          }
        ]
      }
    ]
  }
];

export default function ProxySG() {
  const [selectedVendorId, setSelectedVendorId] = useState<string>('proxysg');
  const [activeSubTab, setActiveSubTab] = useState<string>('explicit');
  const [copiedKeys, setCopiedKeys] = useState<{ [key: string]: boolean }>({});

  const currentVendor = VENDOR_PLAYBOOKS.find(v => v.id === selectedVendorId) || VENDOR_PLAYBOOKS[0];

  const handleVendorSelect = (vendorId: string) => {
    setSelectedVendorId(vendorId);
    const vendor = VENDOR_PLAYBOOKS.find(v => v.id === vendorId);
    if (vendor && vendor.subTabs.length > 0) {
      setActiveSubTab(vendor.subTabs[0].id);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeys(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCopiedKeys(prev => ({ ...prev, [id]: false }));
    }, 1500);
  };

  const activeGroupData = currentVendor.subTabs.find(st => st.id === activeSubTab) || currentVendor.subTabs[0];

  return (
    <div className="w-full">
      {/* HEADER HERO */}
      <div className="pt-[72px] pb-10 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#00d4ff]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="w-16 h-16 bg-[#00d4ff]/10 border border-[#00d4ff]/30 rounded-2xl flex items-center justify-center text-[#00d4ff] mb-6 shadow-[#00d4ff]/20 shadow-xl">
            <Server size={32} />
          </div>
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            Enterprise Vendor <span className="text-[#00d4ff]">Diagnostic Playbooks</span>
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[760px] mx-auto leading-relaxed">
            Deep packet analysis & Wireshark dissection reference for enterprise security & network platforms — Broadcom ProxySG, Cisco Systems, Palo Alto Networks, F5 BIG-IP, and Zscaler.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        
        {/* VENDOR SELECTOR BAR */}
        <div className="mb-8">
          <div className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#4d6278] mb-3">
            SELECT VENDOR ARCHITECTURE
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {VENDOR_PLAYBOOKS.map(v => {
              const isSelected = v.id === selectedVendorId;
              return (
                <button
                  key={v.id}
                  onClick={() => handleVendorSelect(v.id)}
                  className={`flex flex-col items-start p-3.5 rounded-xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                    isSelected 
                      ? 'bg-[#0d1320] border-[#00d4ff] shadow-lg shadow-[#00d4ff]/10' 
                      : 'bg-[#080c14] border-white/10 hover:border-white/20 hover:bg-[#0d1320]/60'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1.5">
                    <span className={`text-[13px] font-bold tracking-tight ${isSelected ? 'text-white' : 'text-[#8fa3c0]'}`}>
                      {v.name.split(' ')[0]}
                    </span>
                    <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-[#00d4ff] animate-pulse' : 'bg-white/10'}`} />
                  </div>
                  <span className="text-[11px] text-[#4d6278] truncate w-full">
                    {v.name.split(' ').slice(1).join(' ')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ACTIVE VENDOR SUMMARY & QUICK METRICS */}
        <div className="bg-[#0d1320] border border-white/10 rounded-2xl p-6 mb-8 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-6 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${currentVendor.badgeBg} ${currentVendor.badgeText} border ${currentVendor.badgeBorder}`}>
                  Active Vendor
                </span>
                <h3 className="text-2xl font-bold text-white tracking-tight">{currentVendor.name}</h3>
              </div>
              <p className="text-[#8fa3c0] text-[13px] leading-relaxed max-w-2xl">
                {currentVendor.subtitle}
              </p>
            </div>

            {/* QUICK STAT BADGES */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
              {currentVendor.quickPorts.map((qp, idx) => (
                <div key={idx} className="bg-[#080c14] border border-white/10 rounded-xl p-3 text-center min-w-[110px]">
                  <div className={`text-[16px] font-bold font-mono ${qp.color}`}>{qp.value}</div>
                  <div className="text-[10px] text-[#4d6278] mt-0.5 font-medium">{qp.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* VENDOR NATIVE CLI CAPTURE SNIPPETS */}
          <div className="space-y-3">
            <div className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#00d4ff] flex items-center gap-2">
              <Terminal size={14} /> Native Platform Capture Commands
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentVendor.captureCli.map((cli, idx) => (
                <div key={idx} className="bg-[#080c14] border border-white/10 rounded-xl p-4 flex flex-col justify-between">
                  <div>
                    <div className="text-[12px] font-bold text-white mb-1.5">{cli.title}</div>
                    <p className="text-[11px] text-[#8fa3c0] mb-3 leading-relaxed">{cli.desc}</p>
                  </div>
                  <div className="flex items-center justify-between bg-[#111a2e] border border-white/5 rounded-lg p-2.5 font-mono text-[11px] text-[#00d4ff] break-all">
                    <span>{cli.cmd}</span>
                    <button
                      onClick={() => copyToClipboard(cli.cmd, `cli-${idx}`)}
                      className="ml-2 text-[10px] uppercase font-bold text-[#8fa3c0] hover:text-white shrink-0 px-2 py-0.5 rounded bg-white/5"
                    >
                      {copiedKeys[`cli-${idx}`] ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SUB-CATEGORY TABS FOR ACTIVE VENDOR */}
        <div className="flex gap-2 border-b border-white/10 mb-6 overflow-x-auto pb-2 scrollbar-none">
          {currentVendor.subTabs.map(st => {
            const isActive = st.id === activeSubTab;
            return (
              <button
                key={st.id}
                onClick={() => setActiveSubTab(st.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer border ${
                  isActive
                    ? 'border-[#00d4ff] bg-[#00d4ff]/15 text-[#00d4ff] shadow-md shadow-[#00d4ff]/5'
                    : 'border-white/10 bg-transparent text-[#8fa3c0] hover:text-white hover:border-white/20'
                }`}
              >
                {st.label}
              </button>
            );
          })}
        </div>

        {/* DISPLAY FILTERS TABLE LIST */}
        <div className="space-y-6">
          {activeGroupData?.groups.map((group, groupIdx) => (
            <div key={groupIdx} className="rounded-2xl overflow-hidden border border-white/10 bg-[#080c14] shadow-xl">
              <div className={`px-5 py-3 text-xs font-bold tracking-wider uppercase border-b border-white/10 ${group.colorClass}`}>
                {group.heading}
              </div>

              <div className="divide-y divide-white/5">
                {group.rows.map((row, rowIndex) => {
                  const uid = `${selectedVendorId}-${activeSubTab}-${groupIdx}-${rowIndex}`;
                  const isCopied = copiedKeys[uid];

                  return (
                    <div 
                      key={rowIndex} 
                      className="flex flex-col md:flex-row md:items-center justify-between p-4 gap-4 hover:bg-white/[0.02] transition-colors group"
                    >
                      <div className="flex-1 min-w-0">
                        <div 
                          onClick={() => copyToClipboard(row.filter, uid)}
                          className={`font-mono text-[13px] font-semibold cursor-pointer transition-colors break-all mb-1 ${
                            isCopied ? 'text-[#00ff9d]' : 'text-[#00d4ff] hover:text-[#00eeff]'
                          }`}
                        >
                          {row.filter}
                        </div>
                        <div className="text-[12px] text-[#8fa3c0] leading-relaxed">
                          {row.description}
                        </div>
                      </div>

                      <div className="shrink-0">
                        <button
                          onClick={() => copyToClipboard(row.filter, uid)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-mono font-bold transition-all uppercase tracking-wider ${
                            isCopied 
                              ? 'bg-[#00ff9d]/15 text-[#00ff9d] border-[#00ff9d]/40' 
                              : 'bg-white/5 text-[#8fa3c0] border-white/10 hover:text-white hover:border-[#00d4ff]/40 hover:bg-[#00d4ff]/10'
                          }`}
                        >
                          {isCopied ? <><Check size={12}/> Copied</> : <><Copy size={12}/> Copy Filter</>}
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
  );
}
