import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Play, Copy, Check, Zap, RefreshCw, ChevronDown, Terminal } from 'lucide-react';

const EXAMPLES = [
  'Show all employees in Engineering with salary > 60000',
  'Find top 10 customers by total revenue last 30 days',
  'Count documents grouped by status in orders collection',
  'Get products with stock less than 10, sorted by price',
  'Aggregate daily signups for the past 2 weeks',
];

const GENERATED_QUERIES = {
  default: `db.employees.find({\n  dept: "Engineering",\n  salary: { $gt: 60000 }\n}).sort({ salary: -1 })`,
  customers: `db.orders.aggregate([\n  { $match: { createdAt: { $gte: last30days } } },\n  { $group: { _id: "$userId", revenue: { $sum: "$amount" } } },\n  { $sort: { revenue: -1 } },\n  { $limit: 10 }\n])`,
  count: `db.orders.aggregate([\n  { $group: {\n    _id: "$status",\n    count: { $sum: 1 }\n  }}\n])`,
  products: `db.products.find({\n  stock: { $lt: 10 }\n}).sort({ price: 1 })`,
  signups: `db.users.aggregate([\n  { $match: { createdAt: { $gte: last14days } } },\n  { $group: {\n    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },\n    count: { $sum: 1 }\n  }},\n  { $sort: { "_id": 1 } }\n])`,
};

function tokenize(code) {
  if (!code) return [];
  const tokens = [];
  const parts = code.split(/(\{|\}|\[|\]|\(|\)|"[^"]*"|\$\w+|:\s|\.\w+|\b(?:db|find|aggregate|match|group|sort|limit|sum|gt|lt|gte|lte|in)\b)/g);
  parts.forEach((part, i) => {
    if (!part) return;
    let cls = 'text-slate-300';
    if (/^"/.test(part)) cls = 'text-green-400';
    else if (/^\$/.test(part)) cls = 'text-cyan-glow';
    else if (/^[{}[\]()]$/.test(part)) cls = 'text-yellow-400';
    else if (/^(db|find|aggregate|match|group|sort|limit|sum|gt|lt|gte|lte|in)$/.test(part)) cls = 'text-blue-neon';
    else if (/^\.\w+/.test(part)) cls = 'text-purple-400';
    else if (/^:\s/.test(part)) cls = 'text-slate-500';
    tokens.push({ text: part, cls });
  });
  return tokens;
}

export default function QueryGenerator() {
  const [input, setInput] = useState('Show all employees in Engineering with salary > 60000');
  const [query, setQuery] = useState(GENERATED_QUERIES.default);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confidence, setConfidence] = useState(97.8);
  const [executed, setExecuted] = useState(false);
  const [execResult, setExecResult] = useState(null);
  const [aiStep, setAiStep] = useState(0);
  const textareaRef = useRef(null);

  const AI_STEPS = ['Parsing intent…', 'Mapping schema…', 'Generating pipeline…', 'Optimizing query…', 'Done ✓'];

  const generate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setExecuted(false);
    setExecResult(null);
    setAiStep(0);

    for (let i = 0; i <= AI_STEPS.length - 1; i++) {
      await new Promise(r => setTimeout(r, 300));
      setAiStep(i);
    }

    // Pick a query based on input keywords
    let q = GENERATED_QUERIES.default;
    if (input.toLowerCase().includes('customer') || input.toLowerCase().includes('revenue')) q = GENERATED_QUERIES.customers;
    else if (input.toLowerCase().includes('count') || input.toLowerCase().includes('status')) q = GENERATED_QUERIES.count;
    else if (input.toLowerCase().includes('product') || input.toLowerCase().includes('stock')) q = GENERATED_QUERIES.products;
    else if (input.toLowerCase().includes('signup') || input.toLowerCase().includes('daily')) q = GENERATED_QUERIES.signups;

    setQuery(q);
    setConfidence(parseFloat((94 + Math.random() * 5).toFixed(1)));
    setLoading(false);
    setAiStep(4);
  };

  const execute = async () => {
    setExecuted(false);
    await new Promise(r => setTimeout(r, 600));
    setExecResult({
      docs: Math.floor(Math.random() * 50 + 5),
      time: Math.floor(Math.random() * 60 + 20),
    });
    setExecuted(true);
  };

  const copy = () => {
    navigator.clipboard.writeText(query);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tokens = tokenize(query);

  return (
    <div className="dash-card rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-white/5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-electric to-cyan-glow/80 flex items-center justify-center">
          <Sparkles size={15} className="text-white" />
        </div>
        <div>
          <h2 className="font-display font-bold text-base text-white">AI Query Generator</h2>
          <p className="font-mono text-[10px] text-slate-600">Natural language → MongoDB</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg badge-info text-[10px] font-mono">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-glow animate-pulse" />
            AI Ready
          </div>
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Examples */}
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.slice(0, 3).map((ex, i) => (
            <button key={i} onClick={() => setInput(ex)}
              className="font-mono text-[10px] text-slate-500 hover:text-cyan-glow bg-white/3 hover:bg-cyan-glow/5 border border-white/5 hover:border-cyan-glow/20 px-3 py-1.5 rounded-lg transition-all truncate max-w-[200px]">
              {ex}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) generate(); }}
            rows={3}
            placeholder="Describe your query in plain English…"
            className="dash-input w-full px-4 py-3 rounded-xl text-sm resize-none"
          />
          <div className="absolute bottom-3 right-3 font-mono text-[10px] text-slate-600">⌘↵ to generate</div>
        </div>

        {/* Generate button */}
        <motion.button onClick={generate} disabled={loading}
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          className={`btn-primary w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 ${loading ? 'ai-processing' : ''}`}>
          {loading ? (
            <>
              <RefreshCw size={15} className="animate-spin" />
              {AI_STEPS[Math.min(aiStep, AI_STEPS.length - 1)]}
            </>
          ) : (
            <>
              <Zap size={15} />
              Generate MongoDB Query
            </>
          )}
        </motion.button>

        {/* AI Progress */}
        <AnimatePresence>
          {loading && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              <div className="flex gap-1">
                {AI_STEPS.slice(0, -1).map((_, i) => (
                  <div key={i} className="h-1 flex-1 rounded-full overflow-hidden bg-white/5">
                    <motion.div
                      animate={{ width: i <= aiStep ? '100%' : '0%' }}
                      transition={{ duration: 0.3 }}
                      className="h-full bg-gradient-to-r from-blue-electric to-cyan-glow"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Output */}
        <AnimatePresence>
          {query && !loading && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="code-output rounded-xl overflow-hidden">
                {/* Code header */}
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-white/2">
                  <div className="flex items-center gap-2">
                    <Terminal size={12} className="text-cyan-glow" />
                    <span className="font-mono text-[10px] text-slate-500">Generated Query</span>
                    <span className="badge-info px-2 py-0.5 rounded-md font-mono text-[10px]">
                      {confidence}% confidence
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={copy}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[10px] text-slate-500 hover:text-cyan-glow hover:bg-cyan-glow/5 transition-all border border-transparent hover:border-cyan-glow/20">
                      {copied ? <><Check size={11} className="text-green-400" /> Copied!</> : <><Copy size={11} /> Copy</>}
                    </button>
                    <button onClick={execute}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-green-500/10 border border-green-500/20 font-mono text-[10px] text-green-400 hover:bg-green-500/20 transition-all">
                      <Play size={11} /> Execute
                    </button>
                  </div>
                </div>

                {/* Syntax-highlighted code */}
                <div className="p-4 overflow-x-auto">
                  <pre className="font-mono text-sm leading-7 whitespace-pre">
                    {tokens.map((tok, i) => (
                      <span key={i} className={tok.cls}>{tok.text}</span>
                    ))}
                  </pre>
                </div>
              </div>

              {/* Execution result */}
              <AnimatePresence>
                {executed && execResult && (
                  <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                    className="mt-3 flex items-center gap-3 px-4 py-3 rounded-xl badge-success text-xs font-mono">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Query executed · {execResult.docs} documents returned · {execResult.time}ms
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
