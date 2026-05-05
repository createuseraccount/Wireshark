import { useState } from 'react';
import { Copy, Plus, Trash2, Check } from 'lucide-react';

const PROTOCOLS = {
  ip: {
    label: 'IPv4',
    fields: [
      { id: 'addr', label: 'Any Address (ip.addr)' },
      { id: 'src', label: 'Source Address (ip.src)' },
      { id: 'dst', label: 'Dest Address (ip.dst)' },
      { id: 'ttl', label: 'TTL (ip.ttl)' },
    ]
  },
  tcp: {
    label: 'TCP',
    fields: [
      { id: 'port', label: 'Any Port (tcp.port)' },
      { id: 'srcport', label: 'Source Port (tcp.srcport)' },
      { id: 'dstport', label: 'Dest Port (tcp.dstport)' },
      { id: 'flags.syn', label: 'SYN Flag (tcp.flags.syn)' },
      { id: 'flags.reset', label: 'RST Flag (tcp.flags.reset)' },
      { id: 'stream', label: 'Stream Index (tcp.stream)' },
    ]
  },
  udp: {
    label: 'UDP',
    fields: [
      { id: 'port', label: 'Any Port (udp.port)' },
      { id: 'srcport', label: 'Source Port (udp.srcport)' },
      { id: 'dstport', label: 'Dest Port (udp.dstport)' },
    ]
  },
  http: {
    label: 'HTTP',
    fields: [
      { id: 'request.method', label: 'Method (http.request.method)' },
      { id: 'response.code', label: 'Status Code (http.response.code)' },
      { id: 'host', label: 'Host Header (http.host)' },
      { id: 'cookie', label: 'Cookie (http.cookie)' },
    ]
  },
  dns: {
    label: 'DNS',
    fields: [
      { id: 'qry.name', label: 'Query Name (dns.qry.name)' },
      { id: 'flags.response', label: 'Is Response (dns.flags.response)' },
    ]
  },
  mac: {
    label: 'Ethernet (MAC)',
    fields: [
      { id: 'addr', label: 'Any MAC (eth.addr)' },
      { id: 'src', label: 'Source MAC (eth.src)' },
      { id: 'dst', label: 'Dest MAC (eth.dst)' },
    ]
  }
};

const OPERATORS = [
  { id: '==', label: '==' },
  { id: '!=', label: '!=' },
  { id: '>', label: '>' },
  { id: '<', label: '<' },
  { id: '>=', label: '>=' },
  { id: '<=', label: '<=' },
  { id: 'contains', label: 'contains' },
  { id: 'matches', label: 'matches (Regex)' },
];

interface Rule {
  id: string;
  protocol: keyof typeof PROTOCOLS;
  field: string;
  operator: string;
  value: string;
  conjunction: 'and' | 'or';
}

export default function FilterBuilder() {
  const [rules, setRules] = useState<Rule[]>([
    { id: 'id-1', protocol: 'ip', field: 'addr', operator: '==', value: '192.168.1.1', conjunction: 'and' }
  ]);
  const [copied, setCopied] = useState(false);

  const addRule = () => {
    setRules([...rules, { 
      id: Math.random().toString(36).substr(2, 9),
      protocol: 'tcp', 
      field: 'port', 
      operator: '==', 
      value: '443', 
      conjunction: 'and' 
    }]);
  };

  const updateRule = (id: string, key: keyof Rule, value: string) => {
    setRules(rules.map(rule => {
      if (rule.id === id) {
        const updated = { ...rule, [key]: value };
        // Reset field if protocol changes
        if (key === 'protocol') {
          updated.field = PROTOCOLS[value as keyof typeof PROTOCOLS].fields[0].id;
        }
        return updated;
      }
      return rule;
    }));
  };

  const removeRule = (id: string) => {
    setRules(rules.filter(rule => rule.id !== id));
  };

  const generateFilterString = () => {
    if (rules.length === 0) return '';
    return rules.map((rule, index) => {
      const isStringValue = rule.operator === 'contains' || rule.operator === 'matches' || rule.protocol === 'http' || rule.protocol === 'dns';
      
      // Some fields are purely numeric or booleans, some are strings. We do best-effort quoting.
      // If the user already provided quotes, don't add more.
      let formattedValue = rule.value.trim();
      const needsQuotes = isStringValue && !formattedValue.startsWith('"') && !formattedValue.startsWith("'");
      
      // Exceptions for things like dns.flags.response which is usually 0 or 1
      const isNumericException = rule.field === 'flags.response' || rule.field === 'response.code';

      if (needsQuotes && !isNumericException && formattedValue !== '') {
        formattedValue = `"${formattedValue}"`;
      }

      const expression = `${rule.protocol}.${rule.field} ${rule.operator} ${formattedValue}`;
      return index === 0 ? expression : ` ${rule.conjunction} ${expression}`;
    }).join('');
  };

  const filterString = generateFilterString();

  const handleCopy = () => {
    navigator.clipboard.writeText(filterString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full">
      <div className="pt-[72px] pb-12 px-6 text-center border-b border-white/10 bg-gradient-to-b from-[#00d4ff]/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-1px] mb-2.5">
            Filter <span className="text-[#00d4ff]">Builder</span>
          </h2>
          <p className="text-[#8fa3c0] text-[15px] max-w-[800px] mx-auto">
            Design complex Wireshark display filters visually without memorizing the syntax.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Output Box */}
        <div className="bg-[#080c14] border border-[#00d4ff]/30 rounded-xl p-5 mb-8 sticky top-24 z-20 shadow-[0_10px_30px_rgba(0,212,255,0.05)]">
          <h3 className="text-[12px] font-bold text-[#00d4ff] uppercase tracking-wider mb-3">Generated Display Filter</h3>
          <div className="flex gap-3 items-stretch">
            <div className="flex-1 bg-[#111a2e] border border-white/10 rounded-lg p-3 overflow-x-auto">
              <code className="text-[#00ff9d] font-mono text-[14px] whitespace-nowrap">
                {filterString || "No rules defined"}
              </code>
            </div>
            <button 
              onClick={handleCopy}
              disabled={!filterString}
              className={`flex items-center justify-center gap-2 px-5 rounded-lg border transition-all font-bold text-[13px] ${
                copied 
                  ? 'bg-[#00ff9d]/20 border-[#00ff9d] text-[#00ff9d]' 
                  : 'bg-[#00d4ff]/10 border-[#00d4ff]/30 text-[#00d4ff] hover:bg-[#00d4ff]/20 disabled:opacity-50 disabled:cursor-not-allowed'
              }`}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Builder UI */}
        <div className="bg-[#0d1320] border border-white/10 rounded-xl p-6">
          <div className="space-y-4">
            {rules.map((rule, index) => (
              <div key={rule.id} className="flex flex-col md:flex-row gap-3 items-center group relative p-4 bg-[#111a2e] border border-white/5 rounded-lg hover:border-white/10 transition-colors">
                
                {/* Conjunction (hidden for first item) */}
                <div className="w-full md:w-24 shrink-0 flex items-center h-10">
                  {index > 0 ? (
                    <select
                      value={rule.conjunction}
                      onChange={(e) => updateRule(rule.id, 'conjunction', e.target.value)}
                      className="w-full bg-[#080c14] border border-white/20 rounded px-2 py-1.5 text-[12px] text-white focus:outline-none focus:border-[#00d4ff]"
                    >
                      <option value="and">AND</option>
                      <option value="or">OR</option>
                    </select>
                  ) : (
                    <span className="text-[12px] font-bold text-[#8fa3c0] uppercase tracking-widest pl-2">Rule {index + 1}</span>
                  )}
                </div>

                <div className="flex-1 grid grid-cols-1 sm:grid-cols-4 gap-3 w-full">
                  {/* Protocol */}
                  <select
                    value={rule.protocol}
                    onChange={(e) => updateRule(rule.id, 'protocol', e.target.value)}
                    className="w-full bg-[#080c14] border border-white/20 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-[#00d4ff]"
                  >
                    {Object.entries(PROTOCOLS).map(([key, data]) => (
                      <option key={key} value={key}>{data.label} ({key})</option>
                    ))}
                  </select>

                  {/* Field */}
                  <select
                    value={rule.field}
                    onChange={(e) => updateRule(rule.id, 'field', e.target.value)}
                    className="w-full bg-[#080c14] border border-white/20 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-[#00d4ff]"
                  >
                    {PROTOCOLS[rule.protocol]?.fields.map((field) => (
                      <option key={field.id} value={field.id}>{field.label}</option>
                    ))}
                  </select>

                  {/* Operator */}
                  <select
                    value={rule.operator}
                    onChange={(e) => updateRule(rule.id, 'operator', e.target.value)}
                    className="w-full bg-[#080c14] border border-white/20 rounded px-3 py-2 text-[13px] text-[#ffb020] font-mono focus:outline-none focus:border-[#00d4ff]"
                  >
                    {OPERATORS.map((op) => (
                      <option key={op.id} value={op.id}>{op.label}</option>
                    ))}
                  </select>

                  {/* Value */}
                  <input
                    type="text"
                    value={rule.value}
                    onChange={(e) => updateRule(rule.id, 'value', e.target.value)}
                    placeholder="Value..."
                    className="w-full bg-[#080c14] border border-white/20 rounded px-3 py-2 text-[13px] text-white font-mono placeholder:font-sans placeholder:text-white/30 focus:outline-none focus:border-[#00d4ff]"
                  />
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeRule(rule.id)}
                  className="w-full md:w-10 h-10 flex items-center justify-center shrink-0 rounded text-[#4d6278] hover:bg-red-500/10 hover:text-red-500 transition-colors mt-2 md:mt-0 opacity-100 md:opacity-50 md:group-hover:opacity-100"
                  title="Remove Rule"
                >
                  <Trash2 size={16} />
                </button>

              </div>
            ))}
          </div>

          <button
            onClick={addRule}
            className="mt-4 flex items-center gap-2 px-4 py-2 border border-white/10 rounded-lg text-[13px] font-bold text-[#8fa3c0] hover:bg-white/5 hover:text-white transition-colors"
          >
            <Plus size={16} />
            Add Filter Rule
          </button>
        </div>

        <div className="mt-8 border border-white/10 bg-[#0d1320] p-5 rounded-xl">
          <h3 className="text-[14px] font-bold text-white mb-2">Common Value Examples</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-[12px]">
            <div>
              <span className="block text-[#00d4ff] font-mono mb-1">ip.addr == 10.0.0.1</span>
              <span className="text-[#8fa3c0]">Standard IPv4 syntax</span>
            </div>
            <div>
              <span className="block text-[#00d4ff] font-mono mb-1">tcp.port == 443</span>
              <span className="text-[#8fa3c0]">Numeric port matching</span>
            </div>
            <div>
              <span className="block text-[#00d4ff] font-mono mb-1">http.host contains "api"</span>
              <span className="text-[#8fa3c0]">Substring matching</span>
            </div>
            <div>
              <span className="block text-[#00d4ff] font-mono mb-1">tcp.flags.syn == 1</span>
              <span className="text-[#8fa3c0]">Check if flag is set (1)</span>
            </div>
            <div>
              <span className="block text-[#00d4ff] font-mono mb-1">ip.src == 192.168.1.0/24</span>
              <span className="text-[#8fa3c0]">CIDR Subnet matching</span>
            </div>
            <div>
              <span className="block text-[#00d4ff] font-mono mb-1">http.request.method == "POST"</span>
              <span className="text-[#8fa3c0]">String matching</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
