export type Level = 'b' | 'i' | 'a' | 'x';
export type FilterData = [string, string, string, Level, string];

export const FILTERS: FilterData[] = [
  ["ip.addr == 192.168.1.5","All traffic to or from this IP","Start of any investigation","b","IP"],
  ["ip.src == 192.168.1.5","Packets FROM this IP only","Isolate outgoing traffic from a specific client","b","IP"],
  ["ip.dst == 192.168.1.5","Packets TO this IP only","Traffic being sent to a specific server","b","IP"],
  ["ip.addr == 192.168.1.0/24","All traffic within this subnet","View LAN communication for a whole segment","b","IP"],
  ["not ip.addr == 192.168.1.5","Exclude a specific host","Remove noise from a known device","b","IP"],
  ["not (ip.addr==10.0.0.0/8 or ip.addr==172.16.0.0/12 or ip.addr==192.168.0.0/16)","Only external/internet traffic","Remove RFC1918 and see internet-bound flows","i","IP"],
  ["ip.ttl < 10","Very low TTL packets","Find routing loops or expiring packets","a","IP"],
  ["ip.ttl == 64","TTL=64 (Linux/macOS origin)","OS fingerprint — Linux starts at TTL 64","a","IP"],
  ["ip.ttl == 128","TTL=128 (Windows origin)","OS fingerprint — Windows starts at TTL 128","a","IP"],
  ["ip.flags.df == 1","Don't Fragment bit set","Diagnose MTU/fragmentation problems","a","IP"],
  ["ip.frag_offset > 0","Fragmented packets","Find reassembly issues","a","IP"],
  ["ip.len > 1400","Packets near MTU limit","Detect oversized packets near MTU","i","IP"],
  ["tcp","All TCP traffic","View all TCP connections","b","TCP"],
  ["tcp.port == 443","Traffic on port 443","View all HTTPS connections","b","TCP"],
  ["tcp.dstport == 80","Traffic TO port 80","HTTP requests to web servers","b","TCP"],
  ["tcp.flags.syn == 1 and tcp.flags.ack == 0","SYN only — new connections","Find all new connections; detect port scans","b","TCP"],
  ["tcp.flags.syn == 1 and tcp.flags.ack == 1","SYN-ACK — server accepting","Verify servers responding to connections","b","TCP"],
  ["tcp.flags.reset == 1","All RST packets","Find abruptly terminated connections","b","TCP"],
  ["tcp.flags.fin == 1","FIN packets — graceful close","See connection teardown","b","TCP"],
  ["tcp.analysis.flags","ALL TCP expert analysis events","One filter for ALL TCP anomalies","b","TCP"],
  ["tcp.analysis.retransmission","Retransmitted segments","Detect packet loss","b","TCP"],
  ["tcp.analysis.fast_retransmission","Fast retransmissions","3 dup ACKs triggered — severe loss","i","TCP"],
  ["tcp.analysis.spurious_retransmission","False retransmissions","Diagnose delayed ACKs","i","TCP"],
  ["tcp.analysis.duplicate_ack","Duplicate ACKs","Gap in sequence — possible loss","b","TCP"],
  ["tcp.analysis.duplicate_ack_num >= 3","3+ consecutive dup ACKs","Strong loss signal — triggers fast retransmit","i","TCP"],
  ["tcp.analysis.zero_window","Zero window — buffer full","Upload/download stalls","b","TCP"],
  ["tcp.analysis.zero_window_probe","Zero window probe","Sender checking if window reopened","i","TCP"],
  ["tcp.analysis.window_update","Window update — buffer freed","Find when stall ends","i","TCP"],
  ["tcp.analysis.zero_window or tcp.analysis.zero_window_probe or tcp.analysis.window_update","Complete zero window cycle","See full stall: freeze→probe→resume","i","TCP"],
  ["tcp.analysis.out_of_order","Out-of-order segments","Find reordering or multi-path loss","i","TCP"],
  ["tcp.analysis.keep_alive","TCP keep-alive probes","Find idle connections being tested","i","TCP"],
  ["tcp.analysis.ack_rtt > 0.1","RTT above 100ms","Find slow connections","i","TCP"],
  ["tcp.analysis.ack_rtt > 0.5","RTT above 500ms","Critical latency — apps feel broken","a","TCP"],
  ["tcp.window_size == 0","Window size literally zero","Exact moment of zero-window stall","i","TCP"],
  ["tcp.window_size < 8192","Window below 8KB","Small windows limit throughput","a","TCP"],
  ["tcp.options.mss","TCP MSS option","Read negotiated MSS — critical for MTU","a","TCP"],
  ["tcp.options.wscale","Window scale option","Check if scaling enabled","a","TCP"],
  ["tcp.flags.syn==1 and tcp.analysis.retransmission","SYN retransmits","3-way handshake failure","b","TCP"],
  ["frame.time_delta > 1","Packet gaps over 1 second","Find long pauses in conversation","i","TCP"],
  ["tcp.flags & 0x02 == 0x02","SYN bit set (bitwise)","Test specific TCP flag bits directly","a","TCP"],
  ["tcp.flags & 0x12 == 0x12","SYN+ACK (bitwise)","Precisely match SYN-ACK","a","TCP"],
  ["tcp[0:2] == 00:50","TCP bytes 0-1 = port 80","Slice notation: raw header bytes","x","TCP"],
  ["udp","All UDP traffic","View DNS, QUIC, DHCP, streaming","b","UDP"],
  ["udp.port == 53","UDP DNS","All DNS queries and responses","b","UDP"],
  ["udp.port == 443","UDP 443 — QUIC/HTTP3","Find HTTP/3 traffic","i","UDP"],
  ["udp.dstport == 67 or udp.dstport == 68","DHCP ports","All DHCP traffic","b","UDP"],
  ["dns","All DNS traffic","Start of any DNS investigation","b","DNS"],
  ["dns.flags.response == 0","DNS queries only","What names are being resolved?","b","DNS"],
  ["dns.flags.response == 1","DNS responses only","Check IPs and response codes","b","DNS"],
  ["dns.flags.rcode != 0","Any DNS error","Failed lookups: NXDOMAIN, SERVFAIL","b","DNS"],
  ["dns.flags.rcode == 3","NXDOMAIN — not found","Domain doesn't exist","b","DNS"],
  ["dns.flags.rcode == 2","SERVFAIL — resolver failure","Resolver couldn't complete lookup","i","DNS"],
  ["dns.flags.rcode == 5","REFUSED — query rejected","Policy refusing DNS query","i","DNS"],
  ["dns.time > 0.3","DNS over 300ms","Slow DNS adds to every page load","i","DNS"],
  ["dns.time > 1","DNS over 1 second","Critical — 1s delay per lookup","b","DNS"],
  ["dns.qry.name == \"example.com\"","Specific domain queries","Track resolution of one domain","b","DNS"],
  ["dns.qry.name contains \"api\"","Domain containing substring","Find all API endpoint queries","i","DNS"],
  ["dns.qry.type == 1","A record — IPv4","Most common DNS query type","b","DNS"],
  ["dns.qry.type == 28","AAAA record — IPv6","IPv6 address lookups","i","DNS"],
  ["dns.qry.type == 16","TXT record","SPF/DKIM or DNS tunneling risk","i","DNS"],
  ["dns.qry.type == 255","ANY record queries","Suspicious — used in amplification attacks","a","DNS"],
  ["dns.a == 93.184.216.34","Response with specific IP","Detect DNS hijacking","a","DNS"],
  ["dns.resp.ttl < 60","Very low TTL < 60s","Fast-flux or misconfigured servers","a","DNS"],
  ["dns.flags.tc == 1","Truncated DNS response","Response too large for UDP","a","DNS"],
  ["frame.len > 200 and dns","Large DNS packets","DNS tunneling indicator","a","DNS"],
  ["dns.qry.type == 16 and frame.len > 150","Large TXT queries","High-confidence DNS tunneling","a","DNS"],
  ["http","All HTTP/1.1 traffic","View unencrypted HTTP","b","HTTP"],
  ["http.request","HTTP requests only","See URLs being requested","b","HTTP"],
  ["http.response","HTTP responses only","See server responses","b","HTTP"],
  ["http.response.code >= 400","All HTTP error responses","4xx and 5xx failures","b","HTTP"],
  ["http.response.code >= 500","HTTP server errors","Backend failures 500-599","b","HTTP"],
  ["http.response.code == 404","404 Not Found","Wrong URL path","b","HTTP"],
  ["http.response.code == 401","401 Unauthorized","Auth failure — missing token","b","HTTP"],
  ["http.response.code == 503","503 Service Unavailable","Server overloaded or down","b","HTTP"],
  ["http.response.code == 504","504 Gateway Timeout","Upstream too slow","b","HTTP"],
  ["http.time > 1","HTTP response over 1 second","Slow TTFB — investigate backend","b","HTTP"],
  ["http.time > 3","HTTP response over 3 seconds","Critical — users will abandon","i","HTTP"],
  ["http.request.method == \"POST\"","HTTP POST requests","Data submissions, API calls","b","HTTP"],
  ["http.request.method == \"GET\"","HTTP GET requests","Page/resource fetch requests","b","HTTP"],
  ["http.host contains \"api\"","Host containing 'api'","Find API server traffic","i","HTTP"],
  ["http.authorization","Authorization header","Find authenticated requests","i","HTTP"],
  ["http.authorization contains \"Basic\"","HTTP Basic Auth — cleartext!","Credentials sent without encryption","i","HTTP"],
  ["http.authorization contains \"Bearer\"","Bearer token auth","JWT or OAuth token requests","i","HTTP"],
  ["http or dns","HTTP + DNS","Page load analysis","b","HTTP"],
  ["tls","All TLS traffic","All encrypted HTTPS connections","b","TLS"],
  ["tls.handshake","TLS handshake messages","Connection setup phase","b","TLS"],
  ["tls.handshake.type == 1","TLS Client Hello","See offered cipher suites and version","b","TLS"],
  ["tls.handshake.type == 2","TLS Server Hello","Server's chosen cipher and version","b","TLS"],
  ["tls.handshake.type == 11","TLS Certificate","Server's certificate — check issuer","i","TLS"],
  ["tls.handshake.type == 21","TLS Alert message","FAILURE — fatal alerts mean failure","b","TLS"],
  ["tls.alert_message","TLS alert details","Read exact alert code","b","TLS"],
  ["tls.handshake.extensions.server_name","SNI hostname","What hostname client is connecting to","i","TLS"],
  ["tls.record.version == 0x0304","TLS 1.3 records","Verify modern TLS in use","i","TLS"],
  ["arp","All ARP traffic","Layer 2 resolution — start here","b","ARP"],
  ["arp.opcode == 1","ARP requests","Who is asking for MACs?","b","ARP"],
  ["arp.opcode == 2","ARP replies","MAC address announcements","b","ARP"],
  ["arp.duplicate_address_detected","IP conflict detected","Wireshark auto-detects: 2 MACs, 1 IP","b","ARP"],
  ["arp.isgratuitous == 1","Gratuitous ARP","ARP poisoning indicator","i","ARP"],
  ["arp.src.proto_ipv4 == 192.168.1.1","ARP claiming specific IP","Detect fake gateway","a","ARP"],
  ["dhcp","All DHCP traffic","IP assignment troubleshooting","b","DHCP"],
  ["dhcp.option.dhcp == 1","DHCP Discover","Client searching for DHCP server","b","DHCP"],
  ["dhcp.option.dhcp == 2","DHCP Offer","Find rogue DHCP servers!","b","DHCP"],
  ["dhcp.option.dhcp == 5","DHCP ACK — success","IP lease confirmed","b","DHCP"],
  ["dhcp.option.dhcp == 6","DHCP NAK — failure","Server rejected lease","b","DHCP"],
  ["icmp","All ICMP traffic","Ping, traceroute, network errors","b","ICMP"],
  ["icmp.type == 8","ICMP Echo Request — ping","Outgoing pings","b","ICMP"],
  ["icmp.type == 0","ICMP Echo Reply — pong","Remote host responding","b","ICMP"],
  ["icmp.type == 3","All ICMP Unreachable","Packet couldn't reach destination","b","ICMP"],
  ["icmp.type == 3 and icmp.code == 4","Fragmentation needed — MTU","MTU problem on path","b","ICMP"],
  ["icmp.type == 3 and icmp.code == 13","Admin prohibited — FW block","Firewall ACL blocking","i","ICMP"],
  ["icmp.type == 11","TTL Exceeded — traceroute","Traceroute hop or routing loop","i","ICMP"],
  ["ftp.request.command == \"PASS\"","FTP password command","Cleartext FTP password — critical","b","SEC"],
  ["telnet","All Telnet traffic","Cleartext remote shell","b","SEC"],
  ["tcp.flags.syn==1 and tcp.flags.ack==0 and frame.time_delta < 0.005","Rapid SYN — port scan","nmap SYN scan signature","a","SEC"],
  ["http.authorization contains \"Basic\" and not tls","Basic auth over plain HTTP","Credentials sent without encryption","a","SEC"],
  ["dns.qry.type==16 and frame.len > 150 and dns.flags.response==0","DNS tunneling indicator","Data exfiltration via DNS","a","SEC"],
  ["ntlmssp","NTLM auth tokens","Windows authentication packets","i","SEC"],
  ["tcp.analysis.flags or dns.flags.rcode!=0 or http.response.code>=400 or tls.alert_message","ALL problems in one view","Composite: every TCP, DNS, HTTP, TLS failure","i","COMPOSITE"],
  ["dns or (tcp.flags.syn==1) or tls.handshake or http","Full page load sequence","DNS→TCP→TLS→HTTP","i","COMPOSITE"],
  ["arp or dhcp or dns or icmp","Network control plane","Infrastructure protocols only","i","COMPOSITE"],
  ["frame.time_relative >= 10.0 and frame.time_relative <= 20.0","Specific time window","Isolate the 10-second window of interest","a","COMPOSITE"],
  ["not tcp.analysis.flags","Clean TCP only","Show only anomaly-free packets","i","COMPOSITE"],
];

export const SCENARIOS = [
{cat:"TCP Layer",title:"TCP 3-Way Handshake Failure",desc:"Client sends SYN but handshake never completes. Browser shows ERR_CONNECTION_TIMED_OUT.",pills:["critical","firewall"],
filters:["tcp.flags.syn==1 and tcp.flags.ack==0","tcp.analysis.retransmission and tcp.flags.syn==1","tcp.flags.reset==1","ip.addr==93.184.216.34 and tcp.flags.syn==1"],
look:"Look for SYN packets repeating with exponential backoff (1s, 2s, 4s, 8s). No SYN-ACK in entire capture = firewall silently dropping. Immediate RST after SYN = port closed (app not running).",
causes:["Firewall blocking destination port","Server down / not listening","Wrong IP from DNS poisoning","ISP blocking port (common: port 25, 445)"],
fix:"Run traceroute -T -p 443 <host> to find where packets stop. Check iptables/firewall rules on server. Confirm service is listening: netstat -tlnp | grep <port>",
aiPrompt: "I am analyzing a PCAP where a TCP 3-way handshake fails. Please help me determine if this is a silent firewall drop (repeated SYNs with no response), a closed port (immediate RST), or an unresponsive host. Tell me exactly what commands to suggest to the network admin based on these packets."},
{cat:"TCP Layer",title:"TCP RST — Connection Reset",desc:"Active connection abruptly terminated. Browser shows ERR_CONNECTION_RESET. Mid-session death.",pills:["high"],
filters:["tcp.flags.reset==1","tcp.flags.reset==1 and ip.addr==10.0.0.1","tcp.flags.reset==1 and tcp.flags.ack==1"],
look:"Check TTL of RST packet. Server packets have consistent TTL (64 Linux, 128 Windows). RST with DIFFERENT TTL = middlebox injection (firewall, IDS, ISP). RST immediately after SYN = port closed. RST after data = app crash or timeout.",
causes:["Server application crashed or timed out","Firewall/IDS injecting RST (content filtering)","Load balancer timeout — backend changed","NAT state table expired"],
fix:"Check server logs at exact RST timestamp. If RST TTL differs from server TTL: investigate IDS/WAF/DPI rules. For LB RSTs: increase idle timeout.",
aiPrompt: "In this PCAP, a TCP connection is abruptly terminated with a RST flag. Can you compare the TTL of the RST packet with the preceding packets from the same IP to determine if an intermediate device (like an IDS/Firewall) injected the RST, or if it came from the actual server application crashing?"},
{cat:"TCP Layer",title:"Retransmissions & Packet Loss",desc:"Everything feels slow and jittery. Video drops, downloads stall, pages load partially.",pills:["performance","wifi"],
filters:["tcp.analysis.retransmission","tcp.analysis.fast_retransmission","tcp.analysis.spurious_retransmission","(tcp.analysis.retransmission or tcp.analysis.fast_retransmission)"],
look:"Regular retransmission: same seq# after 200ms-1s timeout = actual loss. Fast retransmit: 3 dup ACKs, immediate resend = loss detected early. Use Statistics → TCP Stream Graphs → Throughput for sawtooth pattern.",
causes:["Wi-Fi interference or weak signal (most common)","Saturated WAN/ISP link","Duplex mismatch (half vs full)","Faulty cable or switch port with CRC errors"],
fix:"Run ethtool eth0 to check interface errors. Check switch port error counters. For Wi-Fi: move to 5GHz. Use mtr --report <host> to find the lossy hop.",
aiPrompt: "I have a PCAP showing numerous TCP retransmissions, duplicate ACKs, and fast retransmissions. Help me analyze the gaps in sequence numbers and the frequency of loss to determine if this is Wi-Fi interference, a congested WAN link, or a duplex mismatch."},
{cat:"TCP Layer",title:"TCP Zero Window Stall",desc:"Upload/download starts fast then stalls completely. Throughput looks like a heartbeat on IO graph.",pills:["performance","buffer"],
filters:["tcp.analysis.zero_window","tcp.window_size==0","tcp.analysis.window_update","tcp.analysis.zero_window_probe","(tcp.analysis.zero_window or tcp.analysis.zero_window_probe)"],
look:"Window=0 in ACK packets = receiver buffer full. Look for: Zero Window → Transfer stalls. Zero Window Probe → Sender checking. Window Update → Transfer resumes. Use Statistics → TCP Stream Graphs → Window Scaling.",
causes:["Slow disk I/O on receiver (app can't consume data)","CPU/RAM overloaded on receiving end","TCP receive buffer too small in OS","Application reading socket too slowly"],
fix:"On Linux: sysctl -w net.core.rmem_max=16777216. Check disk I/O with iostat -xz 1. Check CPU usage during transfer. Profile app for socket read bottlenecks.",
aiPrompt: "Review this PCAP demonstrating TCP Zero Window events. Based on the window scaling factor and the time between the Zero Window packet and the Window Update, explain if the receiver's application is struggling with disk I/O, CPU, or socket buffer size, and provide Linux tuning recommendations."},
{cat:"DNS",title:"DNS No Response",desc:"Browser spins forever. DNS_PROBE_FINISHED_NO_INTERNET. Resolver isn't answering.",pills:["critical","dns"],
filters:["dns","dns.flags.response==0","dns and not dns.flags.response==1","dns.time > 2","udp.port==53"],
look:"Look for DNS queries WITHOUT matching responses. Wireshark shows [DNS query, no response found!] in Info column. Multiple retries (same Transaction ID) with no response = resolver unreachable. Right-click → Follow UDP Stream to confirm.",
causes:["DNS resolver server is down or unreachable","Firewall blocking UDP port 53 outbound","ISP DNS overloaded or rate-limiting","DHCP assigned wrong DNS server IP"],
fix:"Test alternate resolvers: nslookup example.com 1.1.1.1 and 8.8.8.8. Check UDP port 53: nmap -p 53 -sU 8.8.8.8. Switch to Cloudflare (1.1.1.1) or Quad9 (9.9.9.9).",
aiPrompt: "These packets contain DNS queries leaving the client but zero DNS responses returning. Suggest troubleshooting steps referencing firewall UDP port 53 blockage, resolving IP issues, or overloaded ISP infrastructure."},
{cat:"DNS",title:"DNS NXDOMAIN",desc:"DNS_PROBE_FINISHED_NXDOMAIN in browser. Domain appears not to exist.",pills:["dns error"],
filters:["dns.flags.rcode==3","dns.flags.rcode!=0","dns.flags.rcode==2","dns.qry.name contains \"internal\""],
look:"Response Code 3 = NXDOMAIN. Code 2 = SERVFAIL. Key diagnostic: does same query to 1.1.1.1 vs 8.8.8.8 also return NXDOMAIN? If both = domain genuinely gone. If only yours = ISP blocking or split-DNS misconfiguration.",
causes:["Domain expired or deleted","Internal domain on wrong resolver (split-DNS)","ISP DNS hijacking — returning NXDOMAIN for blocked","Typo in hostname"],
fix:"Run dig +trace domain.com to trace from root. Compare dig @8.8.8.8 vs dig @1.1.1.1. For internal domains: ensure correct DNS search domain and internal resolver assigned via DHCP.",
aiPrompt: "Analyze this DNS conversation resulting in an NXDOMAIN (Response Code 3). What follow-up 'dig' commands or split-DNS configuration checks should I perform to determine if the name simply doesn't exist, or if my local resolver is misconfigured?"},
{cat:"DNS",title:"Slow DNS Resolution",desc:"Pages take 2-3 seconds to start loading. Once loaded, refresh is fast (cache hit).",pills:["performance","dns"],
filters:["dns.time > 0.3","dns.time > 1","dns"],
look:"Add dns.time as column (right-click field → Apply as Column). Sort descending. Under 50ms = excellent. 50-150ms = acceptable. 150ms-500ms = slow. Over 500ms = critical. Find which resolver is consistently slow.",
causes:["ISP resolver is slow or distant","Long CNAME chains requiring multiple lookups","Missing AAAA records causing timeout fallback","Resolver cache miss requiring full recursive lookup"],
fix:"Switch to 1.1.1.1 (Cloudflare) or 9.9.9.9 (Quad9). Run local caching resolver (dnsmasq, Unbound). Enable DNS-over-HTTPS (DoH). Add dns-prefetch for known 3rd-party domains.",
aiPrompt: "I am extracting packets with very high dns.time values (> 500ms). Help me explain to the client how this single slow UDP lookup delays the ENTIRE TCP/TLS/HTTP sequence, and provide instructions to test Cloudflare (1.1.1.1) or Quad9 (9.9.9.9) as an alternative."},
{cat:"HTTP/HTTPS",title:"HTTPS Connection Timeout",desc:"ERR_CONNECTION_TIMED_OUT. DNS resolves fine but page never loads.",pills:["critical","https"],
filters:["tcp.flags.syn==1 and ip.dst==93.184.216.34","tcp.analysis.retransmission and tcp.flags.syn==1","tcp.port==443","tls.handshake.type==1"],
look:"Work through layers: (1) Did DNS resolve? (2) Did SYN go out? (3) Did SYN-ACK come back? (4) Did TLS Client Hello go? Each missing step tells you which layer blocked.",
causes:["Firewall blocking port 443 outbound","Server-side firewall blocking your IP (geo-block)","Routing black hole — packets not delivered","Proxy required but not configured"],
fix:"traceroute -T -p 443 example.com — find where packets stop. Test from another network (hotspot) to isolate. Check local firewall: iptables -L -n -v.",
aiPrompt: "I have a trace where DNS succeeds, TCP SYN for port 443 goes out, and nothing comes back. Write a brief explanation of how to use layer-by-layer troubleshooting and TCP traceroute to identify the exact routing black hole or firewall dropping this traffic."},
{cat:"HTTP/HTTPS",title:"TLS/SSL Handshake Failure",desc:"ERR_SSL_PROTOCOL_ERROR or certificate errors. TCP connects but HTTPS fails.",pills:["tls","security"],
filters:["tls.handshake","tls.handshake.type==1","tls.handshake.type==21","tls.alert_message"],
look:"TLS Alert type 21 = fatal failure. Expand to read alert description: 40=handshake_failure (cipher mismatch), 45=certificate_expired, 46=certificate_unknown (untrusted CA), 70=protocol_version (TLS version mismatch).",
causes:["Certificate expired or hostname mismatch","TLS version mismatch (too old/new)","No common cipher suite","Middlebox SSL inspection breaking chain"],
fix:"openssl s_client -connect host:443 -tls1_2 to test. Check cert: echo | openssl s_client -connect host:443 2>/dev/null | openssl x509 -noout -dates. Update server to TLS 1.2/1.3.",
aiPrompt: "Review this TLS Handshake. It terminates with a Fatal Alert (Level 21). Break down the specific Alert Description (e.g., handshake_failure 40, certificate_unknown 46) and generate the exact 'openssl s_client' command needed to verify cipher suites and expiration dates."},
{cat:"HTTP/HTTPS",title:"HTTP 4xx / 5xx Errors",desc:"Server responds but with error codes. API calls fail. Dashboard shows errors.",pills:["application"],
filters:["http.response.code >= 400","http.response.code >= 500","http.response.code == 503","http.response.code == 404","http.request.method == \"POST\""],
look:"Right-click error response → Follow TCP Stream to see full request + response including all headers. 503 = backend down. 502 = proxy got bad response. 504 = upstream too slow. 401 = missing/bad auth.",
causes:["5xx: Server application error, crash, or overload","4xx: Missing auth, wrong Content-Type, CORS","503: Connection pool exhausted, circuit breaker open"],
fix:"Follow TCP Stream to see exact request/response. Compare headers with working requests. Check server error logs at exact packet timestamp. For 5xx: check server health, memory, upstream dependencies.",
aiPrompt: "I am providing an HTTP stream that results in a 5xx error. Help me analyze the Request Headers (Payload, Auth) vs the Server's Response Headers to determine if this is an overloaded backend resource, a load balancer timeout, or a badly formatted API request."},
{cat:"HTTP/HTTPS",title:"Slow Page Load",desc:"Page loads but takes 5-15 seconds. Significant blank screen time.",pills:["performance"],
filters:["http or tls","frame.time_delta > 0.5","http.time > 1","dns and http"],
look:"Add http.time column and sort descending. Check: DNS resolution time, TCP RTT (SYN to SYN-ACK), TLS handshake time, TTFB (time from request to first byte). TTFB > 500ms = server-side problem.",
causes:["High TTFB → server processing slow (DB, backend)","HTTP/1.1 serial requests → upgrade to HTTP/2","Many DNS lookups → add DNS prefetch","Large uncompressed JS/CSS → enable gzip/brotli"],
fix:"Export as CSV (File → Export Packet Dissections). Sort by http.time. Enable HTTP/2 on server. Use CDN for static assets. Add dns-prefetch. TTFB > 500ms = server-side.",
aiPrompt: "Examine this sequence of DNS, TCP, TLS, and HTTP packets representing a web page load. Provide a performance breakdown analyzing the DNS resolution time, TCP RTT, TLS negotiation time, and Time To First Byte (TTFB). Where is the largest delay?"},
{cat:"Performance",title:"Slow Upload",desc:"File upload takes far longer than bandwidth allows. Stalls intermittently.",pills:["performance","upload"],
filters:["tcp.analysis.zero_window","tcp.analysis.retransmission","tcp.analysis.window_update","http.request.method == \"POST\""],
look:"Statistics → IO Graphs → bits/s to see throughput drops. TCP Stream Graphs → Window Scaling for zero-window events. If zero windows + no retransmissions: receiver is bottleneck. If retransmissions: path has loss.",
causes:["Receiver disk I/O too slow (app can't write fast)","Upload path packet loss (ISP/WAN)","Asymmetric bandwidth (10Mbps up vs 100Mbps down)","TCP window too small — window scaling disabled"],
fix:"On server: iostat -xz 1 during upload. Increase TCP buffers: sysctl -w net.ipv4.tcp_wmem='4096 87380 16777216'. Ensure window scaling: sysctl net.ipv4.tcp_window_scaling should be 1.",
aiPrompt: "I am capturing a very slow TCP file upload. Are there signs of path packet loss, or is the receiver issuing Zero Windows? Draft an explanation for the server team on how they can increase TCP receive buffers and scale their window."},
{cat:"Performance",title:"Slow Download",desc:"Download speed caps far below expected. Progress bar moves slowly or inconsistently.",pills:["performance","download"],
filters:["tcp.analysis.retransmission","tcp.analysis.duplicate_ack","tcp.window_size < 8192","tcp.analysis.flags and ip.src==10.0.0.50"],
look:"Throughput → Sawtooth = packet loss + AIMD recovery. Flat plateau = window too small for BDP. Bursts + pauses = server-side rate limiting. BDP = Bandwidth × RTT. Window must exceed BDP for full speed.",
causes:["Download path packet loss (ISP, Wi-Fi)","TCP window too small for bandwidth-delay product","Server rate-limiting or throttling","Server disk read too slow (HDD, cold cache)"],
fix:"Calculate BDP: 100Mbps × 50ms = 625KB minimum window. Enable BBR: sysctl -w net.ipv4.tcp_congestion_control=bbr. Test path loss: mtr --report <server>.",
aiPrompt: "This PCAP shows a slow download. Please calculate the estimated Bandwidth-Delay Product (BDP) based on the RTT and assumed bandwidth. Check if the TCP Window Size ever reaches this BDP, or if it is prematurely capping throughput."},
{cat:"Performance",title:"High Latency / RTT",desc:"Everything feels sluggish. Real-time apps (VoIP, gaming) most affected.",pills:["latency","performance"],
filters:["tcp.analysis.ack_rtt > 0.1","tcp.analysis.ack_rtt > 0.5","frame.time_delta > 0.2","icmp"],
look:"Add tcp.analysis.ack_rtt as column. Under 5ms=LAN, <20ms=same city, <80ms=country, <180ms=continent, >200ms=noticeable, >500ms=critical. RTT spikes during load test = bufferbloat.",
causes:["Geographic distance (cross-continental)","Bufferbloat — large router buffers causing queue delay","Congested WAN link — packets queuing","Satellite/4G link (inherently 500ms+)"],
fix:"Test bufferbloat: ping during speedtest. If ping spikes → bufferbloat. Enable fq_codel or CAKE AQM on router. Switch to BBR congestion control.",
aiPrompt: "Analyze the tcp.analysis.ack_rtt values in this capture. If there are massive jitter spikes (e.g., from 30ms up to 800ms) during data transfer, explain how bufferbloat causes this queue delay and recommend Active Queue Management (AQM) mitigations."},
{cat:"Network Layer",title:"DHCP Failures",desc:"Device gets 169.254.x.x (APIPA). No internet. Other devices work fine.",pills:["dhcp","layer2"],
filters:["dhcp","dhcp.option.dhcp==1","dhcp.option.dhcp==2","udp.port==67 or udp.port==68"],
look:"DHCP DORA: Discover→Offer→Request→ACK. No Offer after Discover = DHCP server unreachable or pool exhausted. Offer from unexpected IP = rogue DHCP server. NAK = IP conflict or wrong subnet.",
causes:["DHCP server down or unreachable","IP pool exhausted — no addresses left","Rogue DHCP server on network","VLAN misconfiguration — DHCP not reaching segment"],
fix:"Filter dhcp.option.dhcp==2 (Offers). Multiple Offer sources = rogue server — find its MAC. Expand pool or reduce lease time if full. Enable DHCP snooping on managed switches.",
aiPrompt: "Review this DHCP DORA sequence. The client broadcasts a Discover but receives a NAK or no Offer at all. Outline the probable causes, such as an exhausted IP pool, a rogue DHCP server, or a missing IP helper/relay agent on the VLAN."},
{cat:"Network Layer",title:"ARP / IP Conflict",desc:"Two devices share same IP. Connectivity intermittent. Windows shows IP conflict popup.",pills:["arp","conflict"],
filters:["arp","arp.duplicate_address_detected","arp.isgratuitous==1","arp.opcode==2"],
look:"Wireshark shows black background in Expert Info: 'Duplicate IP address detected'. Look for two different MACs in ARP replies for same IP. Gratuitous ARPs from wrong MAC = potential poisoning.",
causes:["Static IP in DHCP pool","DHCP gave same IP twice (pool corruption)","VM or container with cloned IP","IoT device with hardcoded IP"],
fix:"Filter arp.duplicate_address_detected. Note both MACs. Look up MAC OUI (macvendors.com) to identify devices. Reserve IP for correct MAC in DHCP. Move conflicting device to different IP.",
aiPrompt: "In this PCAP, multiple ARP replies are returning different MAC addresses for the same IP. Act as an incident responder: tell me how to track down the offending vendors via OUI, and how to stabilize the network using static ARP mappings or DHCP reservations."},
{cat:"Network Layer",title:"MTU / Fragmentation Issues",desc:"Small pings work, large transfers fail. VPN or tunnel connectivity problems.",pills:["mtu","vpn"],
filters:["ip.flags.df==1","icmp.type==3 and icmp.code==4","ip.len > 1400","tcp.options.mss"],
look:"ICMP Type 3 Code 4 = Fragmentation needed DF set. A router saying: packet is too big, reduce to [next-hop MTU]. Sender ignores → PMTUD black hole. Small packets work, large fail = MTU mismatch.",
causes:["VPN or tunnel adding headers reducing MTU","ICMP filtered by firewall (PMTUD black hole)","PPPoE overhead (MTU 1492 not 1500)","Jumbo frame mismatch"],
fix:"ping -M do -s 1472 <host> (1472+28=1500). Reduce size until ping works = path MTU. Allow ICMP Type 3 Code 4 through firewalls. Clamp MSS on VPN: iptables -t mangle -A FORWARD -p tcp --tcp-flags SYN,RST SYN -j TCPMSS --clamp-mss-to-pmtu.",
aiPrompt: "Analyze the 'ICMP Type 3 Code 4 (Fragmentation Needed)' messages in this trace. The sender is dropping these PMTUD packets. Write a script or iptables command to clamp the TCP MSS to fix this VPN MTU black hole."},
{cat:"Security",title:"Port Scan Detection",desc:"Network reconnaissance. Many SYN packets to sequential ports from one source.",pills:["security","recon"],
filters:["tcp.flags.syn==1 and tcp.flags.ack==0","tcp.flags.syn==1 and tcp.flags.ack==0 and frame.time_delta < 0.005","tcp.flags.syn==1 and ip.src==10.0.0.200"],
look:"Pattern: same source IP, many destination ports in rapid succession (2ms intervals). Open ports = SYN-ACK returned. Closed ports = RST returned. No response = filtered. SYN scan never completes handshake.",
causes:["Attacker mapping open services","Automated vulnerability scanner","Legitimate network audit (check if authorized)"],
fix:"Alert if same IP sends SYN to 10+ different ports in 5 seconds. Block at firewall. Enable port scan detection in IDS. Log for incident response.",
aiPrompt: "Here is a sample of rapid TCP SYN packets hitting sequential ports. Can you classify what type of scan this is (e.g., Nmap SYN Stealth) and list out which ports responded with SYN-ACK (open) vs RST (closed/filtered)?"},
{cat:"Security",title:"ARP Poisoning",desc:"Attacker claiming gateway IP to intercept all traffic. Man-in-the-middle.",pills:["security","mitm"],
filters:["arp.isgratuitous==1","arp.duplicate_address_detected","arp.opcode==2"],
look:"Gratuitous ARP from wrong MAC claiming gateway IP. Two different MACs announcing ownership of same IP. Real gateway and attacker both sending ARP for same IP. Attacker sends every 200ms to keep poisoning active.",
causes:["Attacker running arpspoof or ettercap","Misconfigured device sending wrong ARP","DHCP rogue server poisoning gateway table"],
fix:"Enable Dynamic ARP Inspection (DAI) on managed switches. Use DHCP snooping binding table. Static ARP entries for gateway. Monitor for gratuitous ARPs from unexpected MACs.",
aiPrompt: "Review these gratuitous ARP frames. Do they indicate an active ARP cache poisoning attack (Man-in-the-Middle)? Provide recommendations on enabling Dynamic ARP Inspection (DAI) and tracing the attacker's switchport."},
{cat:"Capstone",title:"Microservices Cascade Failure",desc:"One slow service causes 504 → 503 propagation. Finding the root cause service.",pills:["advanced","http"],
filters:["http","http.response.code>=400","http.time > 1"],
look:"Add http.time column, sort descending IMMEDIATELY. The service call with 4-5 second http.time is the root cause. All other services are fast (50ms). Follow the timeline: A→B fast → B→C slow → B returns 504 to A → A returns 503 upstream.",
causes:["Service C has slow database query, external API call, or resource exhaustion","Load balancer timeout shorter than C's response time","C's upstream dependency is down (cascade started deeper)"],
fix:"The Service C team owns the problem. Options: (1) Fix C to respond < 1s (root cause fix), (2) Increase B's outbound timeout (band-aid), (3) Add circuit breaker to B for failing fast when C is slow.",
aiPrompt: "This trace captures internal API traffic across several microservices. Map out the latency (http.time) of the dependencies. Identify 'Service C' which took 4 seconds to respond, causing the upstream Gateway to return a 504 Gateway Timeout to the client."},
{cat:"VoIP & Unified Communications",title:"One-Way Audio (SIP/RTP)",desc:"The call connects, but one person can't hear the other. SIP negotiates successfully, but RTP traffic only flows in one direction.",pills:["voip","nat","firewall"],
filters:["sip","rtp","rtp.ssrc","udp.port >= 10000 and udp.port <= 20000"],
look:"Check Telephony → VoIP Calls → Flow Sequence. You will see SIP 200 OK. Filter by RTP and look at the source and destination IPs. If RTP is only flowing A → B but not B → A, the return path is blocked.",
causes:["NAT firewall blocking incoming UDP RTP ports (often 10000-20000)","SIP ALG (Application Layer Gateway) modifying IP payload incorrectly","Routing issue back to the SBC/Phone"],
fix:"Open the required UDP port ranges on the firewall. Disable SIP ALG on the edge router. Ensure SBC has correctly negotiated media IPs.",
aiPrompt: "I am analyzing a SIP/RTP PCAP for a one-way audio issue. I see the SIP INVITE and 200 OK, but RTP packets only flow from IP A to IP B, with nothing returning. Could you explain how NAT/Firewalls typically cause this and what port ranges are usually involved?"},
{cat:"VoIP & Unified Communications",title:"Robotic Audio (Excessive Jitter)",desc:"Voice is garbled, robotic, or choppy. Indicates network congestion or bufferbloat disrupting the steady flow of RTP packets.",pills:["voip","performance","jitter"],
filters:["rtp","rtp.marker == 1","rtpevent"],
look:"Go to Telephony → RTP → RTP Streams. Select the stream and click 'Analyze'. Look for Max Delta and Max Jitter. Deltas consistently > 50ms or packet loss > 1% will cause audible drops.",
causes:["Bufferbloat on the WAN router","Lack of QoS/DSCP prioritization for voice traffic","Wi-Fi interference or half-duplex links causing micro-stutters"],
fix:"Implement QoS/Priority Queuing (e.g., DSCP EF 46) on routers and switches. Enable Smart Queue Management (SQM/Cake) to prevent bufferbloat. Hardwire phones.",
aiPrompt: "Analyzing this RTP stream in Wireshark, the Max Jitter is over 45ms and there are irregular packet Deltas. Explain how to use DSCP markings (like EF 46) to prioritize this UDP traffic over TCP bulk transfers on a congested WAN link."},
{cat:"Enterprise Network Disasters",title:"Asymmetric Routing Firewall Drops",desc:"TCP SYN goes out via Router A, but SYN-ACK returns via Router B. Firewall drops subsequent packets as state violations.",pills:["routing","firewall","critical"],
filters:["tcp.analysis.ack_lost_segment","tcp.analysis.retransmission","tcp.flags.syn==1"],
look:"Wireshark shows 'TCP ACKed unseen segment'. You see the SYN leaving, but no SYN-ACK coming back in the trace (because it took another path), then the client sends an ACK which the local firewall drops.",
causes:["Two outbound internet connections (Dual WAN) without proper connection tracking","HSRP/VRRP routing loops","Misconfigured BGP weights causing inbound/outbound path mismatch"],
fix:"Ensure inbound and outbound traffic for a session cross the same stateful firewall. Fix routing metrics (OSPF/BGP) to prefer symmetrical paths. Use Policy Based Routing (PBR) if necessary.",
aiPrompt: "This PCAP shows a client sending a TCP SYN, receiving nothing, but then sending a TCP ACK for an 'unseen segment'. Write a network engineer's explanation on how asymmetric routing causes stateful firewalls to drop these out-of-state packets."},
{cat:"Enterprise Network Disasters",title:"Broadcast Storms (Spanning Tree Loops)",desc:"Entire network grinds to a halt. Massive flood of broadcast packets overwhelming switch CPUs.",pills:["layer2","stp","critical"],
filters:["eth.dst == ff:ff:ff:ff:ff:ff","arp or dhcp","stp"],
look:"Go to Statistics → I/O Graphs and look at packet rate. If you see hundreds of thousands of ARP or broadcast packets per second, and duplicate identical packets arriving microseconds apart, it's a loop.",
causes:["Physical loop created by plugging a switch into itself","Spanning Tree Protocol (STP) disabled or misconfigured","Failed BPDU filtering on an edge port"],
fix:"Physically unplug the looped cable. Enable BPDU Guard and PortFast (or Edge Port) on all user-facing switch ports. Ensure RSTP (Rapid Spanning Tree) is configured globally.",
aiPrompt: "I am seeing over 50,000 broadcast packets (eth.dst == ff:ff:ff:ff:ff:ff) per second in this capture. Explain to a junior admin how a Layer 2 Spanning Tree loop creates this storm and exactly which switch features (like BPDU Guard) prevent it."},
{cat:"Complex Application Protocols",title:"SMB / File Sharing Slowness (Chatty Protocols)",desc:"File server across a VPN is unusable despite high bandwidth. High-latency links destroy 'chatty' protocols.",pills:["smb","performance","vpn"],
filters:["smb2","smb","tcp.analysis.ack_rtt > 0.05"],
look:"Look at the sheer volume of 'Read Request' and 'Read Response' packets. SMB requires an ACK for almost every block. If RTT is 50ms, a 10MB file takes thousands of round trips, severely capping throughput.",
causes:["Using SMB over a high-latency WAN or VPN link","Legacy SMBv1 in use","Application requesting tiny read sizes (e.g., 4KB instead of 1MB)"],
fix:"Upgrade to SMBv3 which supports multichannel and directory leasing. For high latency WANs, use WAN optimization, a local cache server, or switch to HTTPS/WebDAV transfers.",
aiPrompt: "This capture shows thousands of 4KB SMB Read Requests crossing a 60ms latency VPN link. Calculate the theoretical maximum throughput of this chatty protocol given the latency, and explain why bandwidth isn't the bottleneck here."},
{cat:"Complex Application Protocols",title:"Active FTP Firewall Drops",desc:"User connects to FTP, but 'ls' or download hangs. Client NAT blocks the server's incoming data connection.",pills:["ftp","firewall","nat"],
filters:["ftp","ftp-data","tcp.port==20 or tcp.port==21"],
look:"Client sends 'PORT' command giving its IP and a random port. The server tries to connect from port 20 to that client port. You'll see the server send a SYN, and the client's firewall either drops it or sends a RST.",
causes:["Client is behind a strict NAT/firewall that blocks inbound SYNs","FTP Application Layer Gateway (ALG) is disabled or failing to modify the PORT command payload for NAT translation"],
fix:"Switch the FTP client to Passive Mode (PASV), which forces the client to initiate the data connection instead of the server.",
aiPrompt: "I have an FTP capture where the control channel works, but the 'PORT' command is followed by a dropped TCP SYN from the server to the client. Draft an explanation for the user on why Active FTP breaks through NAT and how switching to Passive (PASV) mode fixes it."},
{cat:"Modern Web & Cloud",title:"WebSocket Silent Drops",desc:"Real-time dashboard stops updating after 60s of inactivity. Cloud load balancer drops connection via idle timeout without app knowing.",pills:["websocket","timeout","cloud"],
filters:["websocket","tcp.flags.reset==1","tcp.flags.fin==1"],
look:"Look for a long period of silence (e.g., 60 seconds exactly), followed by an abrupt TCP RST or FIN from the load balancer IP. The websocket connection dies without receiving a close frame.",
causes:["AWS ALB, Nginx, or HAProxy idle timeout reached (often default 60s)","Application failed to send WebSocket Ping/Pong frames to keep the session active","TCP Keepalives disabled on the OS"],
fix:"Implement application-level WebSocket Ping/Pong every 30 seconds. Increase the idle timeout on the cloud Load Balancer. Enable TCP Keepalives on the socket.",
aiPrompt: "Review this WebSocket connection that terminates with a sudden TCP RST from the ALB after exactly 60 seconds of idle time. Explain how cloud load balancer idle timeouts work and provide the code strategy (Ping/Pong frames) to keep these long-lived connections alive."}
];

export const LEARN_TOPICS = [
{icon:"🌐",title:"OSI Model for Packet Analysts",summary:"7 layers — what Wireshark sees at each one.",id:"osi"},
{icon:"🤝",title:"TCP State Machine",summary:"11 states from LISTEN to CLOSED. How handshake and teardown work.",id:"tcp"},
{icon:"📡",title:"DNS Packet Anatomy",summary:"Query/response structure, record types, response codes.",id:"dns"},
{icon:"🔐",title:"TLS Handshake Deep Dive",summary:"TLS 1.2 vs 1.3, alert codes, cipher suite negotiation.",id:"tls"},
{icon:"📊",title:"TCP Stream Graphs",summary:"Time-Sequence, Throughput, RTT, and Window Scaling graphs.",id:"graphs"},
{icon:"🔎",title:"Expert Information Panel",summary:"Error/Warning/Note/Chat — your first stop on every capture.",id:"expert"},
{icon:"⚡",title:"Wireshark Filter Syntax",summary:"Display vs capture filters. BPF, operators, slice notation.",id:"syntax"},
{icon:"📋",title:"Golden Troubleshooting Sequence",summary:"DNS → TCP → TLS → HTTP → Performance. Always in order.",id:"sequence"},
];

export const LEARN_CONTENT: Record<string, string> = {
osi:`<h3>OSI Model for Packet Analysts</h3>
<div class="overflow-x-auto w-full mb-4">
<table class="w-full text-left text-sm whitespace-nowrap">
<thead><tr class="bg-slate-800/50 uppercase text-xs tracking-wider text-slate-400">
<th class="p-2 border border-slate-700/50">Layer</th><th class="p-2 border border-slate-700/50">Name</th><th class="p-2 border border-slate-700/50">What Wireshark shows</th><th class="p-2 border border-slate-700/50">Protocols</th></tr></thead>
<tbody>
<tr><td class="p-2 border border-slate-700/50">7</td><td class="p-2 border border-slate-700/50">Application</td><td class="p-2 border border-slate-700/50">HTTP headers, DNS queries, FTP</td><td class="p-2 border border-slate-700/50">HTTP, HTTPS, DNS, FTP, SMTP</td></tr>
<tr><td class="p-2 border border-slate-700/50">6</td><td class="p-2 border border-slate-700/50">Presentation</td><td class="p-2 border border-slate-700/50">TLS record types, ciphers</td><td class="p-2 border border-slate-700/50">TLS/SSL, encoding</td></tr>
<tr><td class="p-2 border border-slate-700/50">5</td><td class="p-2 border border-slate-700/50">Session</td><td class="p-2 border border-slate-700/50">TLS session IDs, NetBIOS</td><td class="p-2 border border-slate-700/50">RPC, NetBIOS</td></tr>
<tr><td class="p-2 border border-slate-700/50">4</td><td class="p-2 border border-slate-700/50">Transport</td><td class="p-2 border border-slate-700/50">TCP flags, seq/ACK, window size</td><td class="p-2 border border-slate-700/50">TCP, UDP</td></tr>
<tr><td class="p-2 border border-slate-700/50">3</td><td class="p-2 border border-slate-700/50">Network</td><td class="p-2 border border-slate-700/50">IP src/dst, TTL, protocol flags</td><td class="p-2 border border-slate-700/50">IP, ICMP, IGMP</td></tr>
<tr><td class="p-2 border border-slate-700/50">2</td><td class="p-2 border border-slate-700/50">Data Link</td><td class="p-2 border border-slate-700/50">Ethernet MAC, VLAN tags</td><td class="p-2 border border-slate-700/50">Ethernet, Wi-Fi, ARP</td></tr>
<tr><td class="p-2 border border-slate-700/50">1</td><td class="p-2 border border-slate-700/50">Physical</td><td class="p-2 border border-slate-700/50">Not visible in Wireshark</td><td class="p-2 border border-slate-700/50">Cables, radio</td></tr>
</tbody></table></div>
<p class="text-xs text-slate-400"><strong>TTL OS Fingerprinting:</strong> Initial TTL 64 = Linux/macOS. TTL 128 = Windows. TTL 255 = Cisco IOS.</p>`,
tcp:`<h3>TCP State Machine</h3>
<pre class="bg-slate-900 p-4 rounded-md border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto whitespace-pre mb-4">
Client              Server
  │                   │
  │───SYN────────────▶│  SYN_SENT → SYN_RECEIVED
  │◀──SYN-ACK─────────│  LISTEN → SYN_RECEIVED
  │───ACK────────────▶│  → ESTABLISHED
  │                   │
  │═══data exchange═══│  ESTABLISHED
  │                   │
  │───FIN────────────▶│  FIN_WAIT_1
  │◀──ACK─────────────│  → FIN_WAIT_2
  │◀──FIN─────────────│  → TIME_WAIT
  │───ACK────────────▶│  → CLOSED
</pre>
<h4 class="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 mt-4">TCP Expert Info Flags</h4>
<div class="overflow-x-auto w-full">
<table class="w-full text-left text-sm whitespace-nowrap">
<thead><tr class="bg-slate-800/50"><th class="p-2 border border-slate-700/50 text-cyan-400">Flag</th><th class="p-2 border border-slate-700/50">Filter</th><th class="p-2 border border-slate-700/50">Meaning</th></tr></thead>
<tbody class="text-slate-300">
<tr><td class="p-2 border border-slate-700/50">[TCP Retransmission]</td><td class="p-2 border border-slate-700/50 font-mono text-xs">tcp.analysis.retransmission</td><td class="p-2 border border-slate-700/50">Same seq# sent again</td></tr>
<tr><td class="p-2 border border-slate-700/50">[TCP Fast Retransmission]</td><td class="p-2 border border-slate-700/50 font-mono text-xs">tcp.analysis.fast_retransmission</td><td class="p-2 border border-slate-700/50">3 dup ACKs received</td></tr>
<tr><td class="p-2 border border-slate-700/50">[Duplicate ACK]</td><td class="p-2 border border-slate-700/50 font-mono text-xs">tcp.analysis.duplicate_ack</td><td class="p-2 border border-slate-700/50">Missing packet detected</td></tr>
<tr><td class="p-2 border border-slate-700/50">[TCP Zero Window]</td><td class="p-2 border border-slate-700/50 font-mono text-xs">tcp.analysis.zero_window</td><td class="p-2 border border-slate-700/50">Receiver buffer full</td></tr>
<tr><td class="p-2 border border-slate-700/50">[Connection reset]</td><td class="p-2 border border-slate-700/50 font-mono text-xs">tcp.flags.reset==1</td><td class="p-2 border border-slate-700/50">RST received</td></tr>
</tbody>
</table></div>`,
dns:`<h3>DNS Packet Anatomy</h3>
<div class="overflow-x-auto w-full mb-4">
<table class="w-full text-left text-sm whitespace-nowrap">
<thead><tr class="bg-slate-800/50"><th class="p-2 border border-slate-700/50 text-cyan-400">Field</th><th class="p-2 border border-slate-700/50">Value</th><th class="p-2 border border-slate-700/50">Meaning</th></tr></thead>
<tbody class="text-slate-300">
<tr><td class="p-2 border border-slate-700/50">Transaction ID</td><td class="p-2 border border-slate-700/50 font-mono text-xs">0x1234</td><td class="p-2 border border-slate-700/50">Matches query to response</td></tr>
<tr><td class="p-2 border border-slate-700/50">QR bit</td><td class="p-2 border border-slate-700/50 font-mono text-xs">0=query, 1=resp</td><td class="p-2 border border-slate-700/50">Is it Q or A?</td></tr>
<tr><td class="p-2 border border-slate-700/50">Response Code</td><td class="p-2 border border-slate-700/50 font-mono text-xs">0=OK, 3=NXDOMAIN</td><td class="p-2 border border-slate-700/50">Did it succeed?</td></tr>
</tbody>
</table></div>
<h4 class="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 mt-4">DNS Response Codes</h4>
<div class="overflow-x-auto w-full">
<table class="w-full text-left text-sm whitespace-nowrap">
<thead><tr class="bg-slate-800/50"><th class="p-2 border border-slate-700/50">Code</th><th class="p-2 border border-slate-700/50 text-cyan-400">Name</th><th class="p-2 border border-slate-700/50">Meaning</th><th class="p-2 border border-slate-700/50">Filter</th></tr></thead>
<tbody class="text-slate-300">
<tr><td class="p-2 border border-slate-700/50">0</td><td class="p-2 border border-slate-700/50 font-mono text-xs">NOERROR</td><td class="p-2 border border-slate-700/50">Success</td><td class="p-2 border border-slate-700/50 font-mono text-xs">dns.flags.rcode==0</td></tr>
<tr><td class="p-2 border border-slate-700/50">2</td><td class="p-2 border border-slate-700/50 font-mono text-xs">SERVFAIL</td><td class="p-2 border border-slate-700/50">Resolver failed</td><td class="p-2 border border-slate-700/50 font-mono text-xs">dns.flags.rcode==2</td></tr>
<tr><td class="p-2 border border-slate-700/50">3</td><td class="p-2 border border-slate-700/50 font-mono text-xs">NXDOMAIN</td><td class="p-2 border border-slate-700/50">Domain not found</td><td class="p-2 border border-slate-700/50 font-mono text-xs">dns.flags.rcode==3</td></tr>
</tbody>
</table></div>`,
tls:`<h3>TLS Handshake Deep Dive</h3>
<div class="overflow-x-auto w-full mb-4">
<table class="w-full text-left text-sm whitespace-nowrap">
<thead><tr class="bg-slate-800/50"><th class="p-2 border border-slate-700/50">Code</th><th class="p-2 border border-slate-700/50 text-cyan-400">Name</th><th class="p-2 border border-slate-700/50">ProxySG / Real-world meaning</th></tr></thead>
<tbody class="text-slate-300">
<tr><td class="p-2 border border-slate-700/50">40</td><td class="p-2 border border-slate-700/50 font-mono text-xs">handshake_failure</td><td class="p-2 border border-slate-700/50">No common cipher suite or version mismatch</td></tr>
<tr><td class="p-2 border border-slate-700/50">46</td><td class="p-2 border border-slate-700/50 font-mono text-xs">certificate_unknown</td><td class="p-2 border border-slate-700/50">CA not in trust store</td></tr>
<tr><td class="p-2 border border-slate-700/50">70</td><td class="p-2 border border-slate-700/50 font-mono text-xs">protocol_version</td><td class="p-2 border border-slate-700/50">TLS version mismatch</td></tr>
</tbody>
</table></div>`,
graphs:`<h3>TCP Stream Graphs Guide</h3>
<div class="overflow-x-auto w-full mb-4">
<table class="w-full text-left text-sm whitespace-nowrap">
<thead><tr class="bg-slate-800/50"><th class="p-2 border border-slate-700/50 text-cyan-400">Graph</th><th class="p-2 border border-slate-700/50">What to look for</th></tr></thead>
<tbody class="text-slate-300">
<tr><td class="p-2 border border-slate-700/50 font-medium">Time-Sequence</td><td class="p-2 border border-slate-700/50">Vertical drops (retransmits), flat lines (stalls)</td></tr>
<tr><td class="p-2 border border-slate-700/50 font-medium">Throughput</td><td class="p-2 border border-slate-700/50">Sawtooth pattern = loss+AIMD</td></tr>
<tr><td class="p-2 border border-slate-700/50 font-medium">Window Scaling</td><td class="p-2 border border-slate-700/50">Zero regions = stall events</td></tr>
</tbody>
</table></div>`,
expert:`<h3>Expert Information Panel</h3>
<div class="overflow-x-auto w-full mb-4">
<table class="w-full text-left text-sm whitespace-nowrap">
<thead><tr class="bg-slate-800/50"><th class="p-2 border border-slate-700/50">Severity</th><th class="p-2 border border-slate-700/50 text-cyan-400">Meaning</th></tr></thead>
<tbody class="text-slate-300">
<tr><td class="p-2 font-bold text-red-500 border border-slate-700/50">Error (Red)</td><td class="p-2 border border-slate-700/50">Protocol errors, malformed packets</td></tr>
<tr><td class="p-2 font-bold text-amber-500 border border-slate-700/50">Warning (Yellow)</td><td class="p-2 border border-slate-700/50">TCP retransmissions, RSTs</td></tr>
<tr><td class="p-2 font-bold text-cyan-500 border border-slate-700/50">Note (Cyan)</td><td class="p-2 border border-slate-700/50">Duplicate ACKs, window updates</td></tr>
</tbody>
</table></div>`,
syntax:`<h3>Wireshark Filter Syntax</h3>
<div class="overflow-x-auto w-full mb-4">
<table class="w-full text-left text-sm whitespace-nowrap">
<thead><tr class="bg-slate-800/50"><th class="p-2 border border-slate-700/50">Operator</th><th class="p-2 border border-slate-700/50 text-cyan-400">Example</th></tr></thead>
<tbody class="text-slate-300 font-mono text-xs">
<tr><td class="p-2 border border-slate-700/50">==</td><td class="p-2 border border-slate-700/50">ip.src == 192.168.1.5</td></tr>
<tr><td class="p-2 border border-slate-700/50">matches</td><td class="p-2 border border-slate-700/50">dns.qry.name matches r"^api"</td></tr>
<tr><td class="p-2 border border-slate-700/50">Subnet</td><td class="p-2 border border-slate-700/50">ip.addr == 10.0.0.0/8</td></tr>
<tr><td class="p-2 border border-slate-700/50">Bitwise</td><td class="p-2 border border-slate-700/50">tcp.flags & 0x02 == 0x02</td></tr>
</tbody>
</table></div>`,
sequence:`<h3>Golden Troubleshooting Sequence</h3>
<div class="overflow-x-auto w-full mb-4">
<table class="w-full text-left text-sm whitespace-nowrap border-collapse">
<tbody class="text-slate-300">
<tr><td class="p-2 font-bold text-purple-400 border border-slate-700/50">1. DNS</td><td class="p-2 border border-slate-700/50">Did name resolve? Correct IP?</td></tr>
<tr><td class="p-2 font-bold text-cyan-400 border border-slate-700/50">2. TCP</td><td class="p-2 border border-slate-700/50">Did 3-way handshake complete?</td></tr>
<tr><td class="p-2 font-bold text-amber-400 border border-slate-700/50">3. TLS</td><td class="p-2 border border-slate-700/50">Did encryption negotiate?</td></tr>
<tr><td class="p-2 font-bold text-emerald-400 border border-slate-700/50">4. HTTP</td><td class="p-2 border border-slate-700/50">Did application data exchange happen?</td></tr>
<tr><td class="p-2 font-bold text-red-400 border border-slate-700/50">5. Perf</td><td class="p-2 border border-slate-700/50">Was the data exchange efficient?</td></tr>
</tbody>
</table></div>`,
};

export const PROXY_TABS_DATA = [
{id:"explicit",label:"Explicit Proxy",groups:[
{cls:"fg-blue",head:"Identify Explicit Proxy Traffic (port 8080/3128)",rows:[
["tcp.port == 8080","All traffic to/from ProxySG port 8080"],
["http.request.method == \"CONNECT\"","HTTP CONNECT tunneling"],
]},
{cls:"fg-amber",head:"407 Proxy Authentication",rows:[
["http.response.code == 407","407 Proxy Auth Required"],
["http.proxy_authorization","Proxy-Authorization header"],
]},
{cls:"fg-red",head:"Explicit Proxy Failures",rows:[
["tcp.flags.reset == 1 and tcp.dstport == 8080","RST on proxy port — proxy refusing or crashed"],
["http.response.code == 503 and tcp.dstport == 8080","503 from proxy — can't reach origin"],
]},
]},
{id:"ssl",label:"SSL Inspection",groups:[
{cls:"fg-blue",head:"Identify SSL Inspection (MITM)",rows:[
["tls.handshake.type == 11","Certificate — check if Issuer is ProxySG CA"],
]},
{cls:"fg-red",head:"SSL Inspection Failures",rows:[
["tls.alert_message","Any TLS Alert"],
]},
]},
{id:"auth",label:"Authentication",groups:[
{cls:"fg-blue",head:"NTLM Authentication (3-step)",rows:[
["ntlmssp","NTLM Security Support Provider packets"],
]},
]},
{id:"icap",label:"ICAP",groups:[
{cls:"fg-blue",head:"ICAP Content Inspection",rows:[
["icap","All ICAP traffic"],
["tcp.port == 1344","ICAP default port"],
]},
]},
];

export const PROFILE_DATA = {
colors:[
{chip:"#ff4444",lbl:"TCP RST (Connection Reset)",f:"tcp.flags.reset==1"},
{chip:"#cc2200",lbl:"SYN Retransmit",f:"tcp.analysis.retransmission and tcp.flags.syn==1"},
{chip:"#990000",lbl:"TLS Alert (Failure)",f:"tls.alert_message"},
{chip:"#ff8800",lbl:"TCP Zero Window (Stall)",f:"tcp.analysis.zero_window"},
{chip:"#ffaa00",lbl:"TCP Retransmission",f:"tcp.analysis.retransmission"},
{chip:"#ff6699",lbl:"DNS Error (NXDOMAIN/SERVFAIL)",f:"dns.flags.rcode != 0"},
{chip:"#ccffcc",lbl:"TLS Handshake (normal)",f:"tls.handshake"},
{chip:"#cce0ff",lbl:"TCP Handshake (SYN/SYN-ACK)",f:"tcp.flags.syn==1"},
{chip:"#e6ffe6",lbl:"DNS Response OK",f:"dns.flags.response==1 and rcode==0"},
{chip:"#f5e6ff",lbl:"DHCP Traffic",f:"dhcp"},
],
columns:[
{n:"Time",f:"%t",why:"Relative time, 3ms precision"},
{n:"Source",f:"%s",why:"Source IP address"},
{n:"Destination",f:"%d",why:"Destination IP address"},
{n:"TCP RTT ★",f:"tcp.analysis.ack_rtt",why:"Sort desc = find slowest connections"},
{n:"DNS Time ★",f:"dns.time",why:"Sort desc = find slowest resolvers"},
{n:"HTTP Time ★",f:"http.time",why:"Sort desc = find slowest TTFB"},
{n:"TCP Win ★",f:"tcp.window_size",why:"=0 means zero window stall"},
{n:"Info",f:"%i",why:"Protocol info / description"},
],
workflow:[
{n:"1",t:"Open Expert Information first",d:"Analyze → Expert Information"},
{n:"2",t:"Apply composite problem filter",d:"Filter: tcp.analysis.flags or dns.flags.rcode!=0 or http.response.code>=400 or tls.alert_message"},
{n:"3",t:"Sort by power columns",d:"Sort TCP RTT desc, HTTP Time desc"},
{n:"4",t:"Follow stream on worst packet",d:"Right-click → Follow → TCP/TLS Stream"},
]
};
