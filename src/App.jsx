/**
 * ============================================================
 *  App.jsx — Main Application Layout
 * ============================================================
 *  Orchestrates all components via useInternshipEngine hook.
 *  Responsive: stacked on mobile, 3+1 grid on desktop.
 * ============================================================
 */
import { motion, AnimatePresence } from 'framer-motion';
import { useInternshipEngine } from './hooks/useInternshipEngine.js';
import SkillInput from './components/SkillInput.jsx';
import InternshipCard from './components/InternshipCard.jsx';
import MetricsPanel from './components/MetricsPanel.jsx';
import { Telescope } from 'lucide-react';

export default function App() {
  const { studentSkills, addSkill, removeSkill, rawQuery, setRawQuery, rankedResults, metrics } = useInternshipEngine();

  return (
    <div className="min-h-screen text-white relative overflow-x-hidden">
      {/* Ambient orbs */}
      <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-700 blur-[130px] opacity-20 pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-purple-800 blur-[120px] opacity-20 pointer-events-none" />
      <div className="fixed top-[45%] left-[48%] w-[400px] h-[400px] rounded-full bg-blue-900 blur-[140px] opacity-10 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── HERO ── */}
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Skill Coverage Scoring · Binary Search · O(N log N) Ranking
          </div>

          <h1 className="text-5xl sm:text-6xl font-black mb-4 leading-tight tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Intern
            </span>
            <span className="text-white">IQ</span>
          </h1>

          <p className="text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
            Add your skills — internships are ranked in&nbsp;
            <span className="text-indigo-300 font-semibold">real-time</span> using
            <span className="text-purple-300 font-semibold"> Skill Coverage scoring</span> and
            <span className="text-sky-300 font-semibold"> Binary Search</span>.
          </p>
        </motion.div>

        {/* ── INPUT PANEL ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="rounded-2xl border border-slate-700/50 bg-slate-900/60 backdrop-blur-xl p-6 mb-8 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SkillInput skills={studentSkills} onAdd={addSkill} onRemove={removeSkill} />

            <div>
              <label className="block text-xs font-bold text-purple-400 uppercase tracking-widest mb-3">
                Search Companies / Roles
                <span className="ml-2 px-1.5 py-0.5 rounded bg-purple-500/10 border border-purple-500/30 text-purple-300 font-mono text-xs">O(log N)</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm">🔍</span>
                <input
                  type="text"
                  value={rawQuery}
                  onChange={e => setRawQuery(e.target.value)}
                  placeholder="Try 'Google', 'Backend', 'React'…"
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl pl-10 pr-10 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/60 transition-all duration-300"
                />
                {rawQuery && (
                  <button onClick={() => setRawQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-lg leading-none transition-colors">×</button>
                )}
              </div>
              <p className="mt-2 text-xs text-slate-600">Debounced 300ms · prefix-match via binary search on sorted array</p>
            </div>
          </div>
        </motion.div>

        {/* ── MAIN GRID ── */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">

          {/* Results (3/4) */}
          <div className="xl:col-span-3">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-white">
                Ranked Internships
                <span className="ml-2 text-sm text-slate-500 font-normal">({rankedResults.length} results)</span>
              </h2>
              <span className="text-xs text-slate-600 font-mono">sorted by Jaccard score ↓</span>
            </div>

            {/* Empty state */}
            {rankedResults.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-24 rounded-2xl border border-slate-800 bg-slate-900/30"
              >
                <Telescope className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <p className="text-slate-400 font-medium">No internships found</p>
                <p className="text-slate-600 text-sm mt-1">Try a different search or add more skills</p>
              </motion.div>
            )}

            <AnimatePresence mode="popLayout">
              <div className="space-y-3">
                {rankedResults.map((job, i) => (
                  <InternshipCard key={job.id} job={job} index={i} />
                ))}
              </div>
            </AnimatePresence>
          </div>

          {/* Metrics Sidebar (1/4) */}
          <div className="xl:col-span-1">
            <MetricsPanel metrics={metrics} skillCount={studentSkills.size} resultCount={rankedResults.length} />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-slate-800 text-center">
        <p className="text-xs text-slate-600">InternIQ — Student Skill Matching System · DSA Project</p>
          <p className="text-xs text-slate-700 font-mono mt-1">HashMap · Set · Binary Search · Skill Coverage · useMemo · Framer Motion</p>
        </div>
      </div>
    </div>
  );
}
