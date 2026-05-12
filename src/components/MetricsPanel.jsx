/**
 * ============================================================
 *  MetricsPanel.jsx — Real-Time Algorithm Performance Sidebar
 * ============================================================
 *  Shows live Big-O complexity for every DSA operation.
 * ============================================================
 */
import { motion } from 'framer-motion';
import { Cpu, Database, Search, Layers, ArrowUpDown } from 'lucide-react';

const METRICS = [
  { op: 'Skill Lookup',   complexity: 'O(1)',       icon: Cpu,       color: 'text-blue-400',    dot: 'bg-blue-500',    detail: 'Hash Set membership' },
  { op: 'Index Build',    complexity: 'O(N×M)',     icon: Database,  color: 'text-violet-400',  dot: 'bg-violet-500',  detail: 'Inverted HashMap' },
  { op: 'Binary Search',  complexity: 'O(log N)',   icon: Search,    color: 'text-sky-400',     dot: 'bg-sky-500',     detail: 'Sorted array lookup' },
  { op: 'Coverage Match', complexity: 'O(N×K)',     icon: Layers,    color: 'text-emerald-400', dot: 'bg-emerald-500', detail: '∩(student, job) / |job|' },
  { op: 'Ranking Sort',   complexity: 'O(N log N)', icon: ArrowUpDown,color:'text-amber-400',   dot: 'bg-amber-500',   detail: 'Score-based sort' },
];

export default function MetricsPanel({ metrics, skillCount, resultCount }) {
  return (
    <div className="rounded-2xl border border-slate-700/50 bg-slate-900/60 backdrop-blur-xl p-5 sticky top-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />
        <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">System Metrics</span>
      </div>

      {/* Live counters */}
      <div className="grid grid-cols-2 gap-2.5 mb-5">
        {[
          { label: 'Your Skills', value: skillCount,    color: 'text-indigo-400' },
          { label: 'Matches',     value: resultCount,   color: 'text-purple-400' },
          { label: 'Index Keys',  value: metrics.indexSize, color: 'text-sky-400' },
          { label: 'Search ms',   value: `${metrics.lastSearchTime}`, color: 'text-amber-400' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-slate-800/60 rounded-xl p-3 text-center border border-slate-700/40">
            <div className={`text-xl font-black ${color}`}>{value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Complexity Rows */}
      <div className="space-y-2">
        {METRICS.map(({ op, complexity, icon: Icon, color, dot, detail }) => (
          <motion.div
            key={op}
            layout
            className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/40 border border-slate-700/30 hover:border-slate-600/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot}`} />
              <div>
                <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  <Icon size={11} className={color} />
                  {op}
                </div>
                <div className="text-xs text-slate-600">{detail}</div>
              </div>
            </div>
            <span className={`text-xs font-black font-mono ${color} bg-slate-900/60 px-2 py-0.5 rounded-lg border border-slate-700/40`}>
              {complexity}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Data structures legend */}
      <div className="mt-5 pt-4 border-t border-slate-800">
        <p className="text-xs text-slate-600 font-bold uppercase tracking-widest mb-3">Data Structures Used</p>
        {[
          { name: 'HashMap',       dot: 'bg-blue-500',    note: 'Inverted Index' },
          { name: 'Set',           dot: 'bg-purple-500',  note: 'O(1) skill ops' },
          { name: 'Sorted Array',  dot: 'bg-sky-500',     note: 'Binary Search' },
        ].map(({ name, dot, note }) => (
          <div key={name} className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
            <span className="font-medium">{name}</span>
            <span className="text-slate-600">— {note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
