import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function AiIntegration() {
  const [activeTab, setActiveTab] = useState('dataprep');
  const [copiedKeys, setCopiedKeys] = useState<{ [key: string]: boolean }>({});

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeys((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCopiedKeys((prev) => ({ ...prev, [id]: false }));
    }, 1500);
  };

  const tabs = [
    { id: 'dataprep', label: 'PCAP to AI (Data Prep)' },
    { id: 'pyshark_llm', label: 'PyShark + LLM Workflows' },
  ];

  return (
    <div className="w-full">
      <div className="pt-[72px] pb-12 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#00d4ff]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            Wireshark + <span className="text-[#00d4ff]">AI</span>
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[800px] mx-auto">
            Architect automated packet analysis and feed network data into LLMs.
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

        {/* Data Prep */}
        {activeTab === 'dataprep' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4 tracking-tight">PCAP to AI: The Data Prep Workflow</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                Large Language Models (LLMs) cannot read binary <code>.pcap</code> files directly. You must convert packet data into structured text (JSON or CSV) before feeding it to an AI.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 border border-[#00d4ff]/30 rounded-lg bg-[#00d4ff]/[0.05]">
                  <h4 className="text-[16px] font-bold text-[#00d4ff] mb-2 flex items-center gap-2">🔄 TShark to JSON / ES</h4>
                  <p className="text-[13px] text-[#e2eaf8] mb-4 leading-[1.6]">
                    Use <code>tshark</code> to export structured formats. LLMs easily comprehend JSON.
                  </p>
                  <div className="space-y-3">
                    <div>
                      <div className="text-[11px] text-[#8fa3c0] mb-1">Standard JSON (Verbose)</div>
                      <div className="relative group/cmd">
                        <pre className="bg-[#111a2e] p-2 rounded font-mono text-[11px] text-[#e2eaf8] border border-white/5 break-all whitespace-pre-wrap">tshark -r trace.pcap -T json &gt; output.json</pre>
                        <button onClick={() => copyToClipboard('tshark -r trace.pcap -T json > output.json', 'json1')} className={`absolute right-2 top-2 px-2 py-0.5 rounded border text-[10px] opacity-0 group-hover/cmd:opacity-100 ${copiedKeys['json1'] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/[0.08]' : 'border-white/10 text-[#4d6278] bg-[#0d1320]'}`}>{copiedKeys['json1'] ? 'copied' : 'copy'}</button>
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#8fa3c0] mb-1">Elasticsearch Bulk JSON (Often cleaner for LLMs)</div>
                      <div className="relative group/cmd">
                        <pre className="bg-[#111a2e] p-2 rounded font-mono text-[11px] text-[#e2eaf8] border border-white/5 break-all whitespace-pre-wrap">tshark -r trace.pcap -T ek &gt; output_ek.json</pre>
                        <button onClick={() => copyToClipboard('tshark -r trace.pcap -T ek > output_ek.json', 'json2')} className={`absolute right-2 top-2 px-2 py-0.5 rounded border text-[10px] opacity-0 group-hover/cmd:opacity-100 ${copiedKeys['json2'] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/[0.08]' : 'border-white/10 text-[#4d6278] bg-[#0d1320]'}`}>{copiedKeys['json2'] ? 'copied' : 'copy'}</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 border border-[#ff4f5e]/30 rounded-lg bg-[#ff4f5e]/[0.05]">
                  <h4 className="text-[16px] font-bold text-[#ff4f5e] mb-2 flex items-center gap-2">⚠️ Best Practices: Stripping Noise & PII</h4>
                  <p className="text-[13px] text-[#e2eaf8] mb-4 leading-[1.6]">
                    Warning: Sending full payloads to an LLM will quickly blow past the token context limit and may expose sensitive data (passwords, auth tokens, proprietary info).
                  </p>
                  
                  <ul className="list-disc pl-5 space-y-2 text-[12px] text-[#8fa3c0] mb-4">
                    <li><strong>Strip Payloads:</strong> Use <code>editcap -s 96</code> to save only headers before converting to JSON.</li>
                    <li><strong>Filter Aggressively:</strong> Don't send entire PCAPs. Pre-filter for the specific conversation (e.g., <code>tshark -Y "tcp.stream eq 4"</code>).</li>
                    <li><strong>Sanitize MAC/IPs:</strong> If giving AI access to a customer's packet data, anonymize IP addresses using python/sed scripts.</li>
                    <li><strong>Use Fields Export:</strong> Instead of full JSON, export exactly what you need as CSV to maximize context efficiency:</li>
                  </ul>
                  
                  <div className="relative group/cmd">
                    <pre className="bg-[#111a2e] p-2 rounded font-mono text-[11px] text-[#e2eaf8] border border-white/5 break-all whitespace-pre-wrap">tshark -r trace.pcap -T fields -e frame.time -e ip.src -e ip.dst -e tcp.flags -E header=y &gt; summary.csv</pre>
                    <button onClick={() => copyToClipboard('tshark -r trace.pcap -T fields -e frame.time -e ip.src -e ip.dst -e tcp.flags -E header=y > summary.csv', 'json3')} className={`absolute right-2 top-2 px-2 py-0.5 rounded border text-[10px] opacity-0 group-hover/cmd:opacity-100 ${copiedKeys['json3'] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/[0.08]' : 'border-white/10 text-[#4d6278] bg-[#0d1320]'}`}>{copiedKeys['json3'] ? 'copied' : 'copy'}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PyShark + LLM */}
        {activeTab === 'pyshark_llm' && (
          <div className="space-y-6">
            <div className="bg-[#0d1320] rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-3 tracking-tight">Architecting "PyShark + LLM" Workflows</h3>
              <p className="text-[#8fa3c0] text-[13px] mb-6 leading-[1.6]">
                Automate packet analysis by looping a folder of PCAPs, extracting metadata with PyShark, and passing the structured data into an LLM via API (OpenAI/Gemini).
              </p>

              <div className="space-y-6">
                <div className="border border-white/10 rounded-md bg-[#080c14] overflow-hidden">
                  <div className="bg-[#111a2e] px-4 py-2 text-[12px] font-bold text-[#b57aff] border-b border-white/10">
                    Use Case: Explain Packets (Why was this connection reset?)
                  </div>
                  <div className="p-4 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-start">
                    <div className="space-y-3 w-full overflow-x-auto">
                      <p className="text-[12px] text-[#8fa3c0]">Extracts TCP Reset packets and asks the LLM to hypothesize the root cause based on the flags and ports.</p>
                      <pre className="bg-[#111a2e] p-3 rounded border border-white/5 font-mono text-[11px] text-[#00ff9d]">
{`import pyshark
from openai import OpenAI

client = OpenAI(api_key="YOUR_API_KEY")

def explain_tcp_reset(pcap_file):
    cap = pyshark.FileCapture(pcap_file, display_filter='tcp.flags.reset == 1')
    
    for pkt in cap:
        prompt = (
            f"Analyze this TCP Reset packet:\\n"
            f"Source Port: {pkt.tcp.srcport}\\n"
            f"Dst Port: {pkt.tcp.dstport}\\n"
            f"Flags: {pkt.tcp.flags}\\n"
            f"Window: {pkt.tcp.window_size}\\n"
            f"Seq: {pkt.tcp.seq}\\n\\n"
            f"What are the typical network reasons for a connection reset with these parameters?"
        )
        
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}]
        )
        print("Analysis:", response.choices[0].message.content)
        break # Just analyze the first RST for this example

explain_tcp_reset('trace.pcap')`}
                      </pre>
                    </div>
                    <button onClick={() => copyToClipboard(`import pyshark...`, 'pyshark_llm_1')} className={`mt-1 md:mt-0 px-3 py-1.5 rounded border font-mono text-[10px] transition-colors whitespace-nowrap self-start ${copiedKeys['pyshark_llm_1'] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/[0.08]' : 'border-white/10 text-[#4d6278] bg-transparent hover:border-[#00d4ff] hover:text-[#00d4ff]'}`}>{copiedKeys['pyshark_llm_1'] ? 'copied!' : 'copy'}</button>
                  </div>
                </div>

                <div className="border border-white/10 rounded-md bg-[#080c14] overflow-hidden">
                  <div className="bg-[#111a2e] px-4 py-2 text-[12px] font-bold text-[#00d4ff] border-b border-white/10">
                    Use Case: Automated Incident Triage
                  </div>
                  <div className="p-4 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-start">
                    <div className="space-y-3 w-full overflow-x-auto">
                      <p className="text-[12px] text-[#8fa3c0]">Extract HTTP/DNS summaries and generate a human-readable incident report.</p>
                      <pre className="bg-[#111a2e] p-3 rounded border border-white/5 font-mono text-[11px] text-[#00d4ff]">
{`import pyshark
import google.genai as genai

client = genai.Client(api_key="GEMINI_API_KEY")

def summarize_incident(pcap_file):
    # Grab basic DNS/HTTP transactions to build a timeline
    cap = pyshark.FileCapture(pcap_file, display_filter='http.request or dns.flags.response==0')
    
    events = []
    for pkt in cap:
        if 'HTTP' in pkt:
            events.append(f"HTTP GET {pkt.http.host}{pkt.http.request_uri} from {pkt.ip.src}")
        elif 'DNS' in pkt:
            events.append(f"DNS Query {pkt.dns.qry_name} from {pkt.ip.src}")
            
    if not events: return
            
    summary_text = "\\n".join(events[:50]) # Limit to 50 to avoid huge context
    
    prompt = f"Here is a timeline of network events extracted from a PCAP:\\n{summary_text}\\n\\nWrite a brief SOC triage summary identifying any suspicious domains or patterns."
    
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )
    
    print("SOC Triage Report:\\n", response.text)

summarize_incident('malware_traffic.pcap')`}
                      </pre>
                    </div>
                    <button onClick={() => copyToClipboard(`import pyshark...`, 'pyshark_llm_2')} className={`mt-1 md:mt-0 px-3 py-1.5 rounded border font-mono text-[10px] transition-colors whitespace-nowrap self-start ${copiedKeys['pyshark_llm_2'] ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/[0.08]' : 'border-white/10 text-[#4d6278] bg-transparent hover:border-[#00d4ff] hover:text-[#00d4ff]'}`}>{copiedKeys['pyshark_llm_2'] ? 'copied!' : 'copy'}</button>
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
