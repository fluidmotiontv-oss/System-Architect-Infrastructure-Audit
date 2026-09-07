import React, { useState } from 'react';
import { AUDIT_FINDINGS } from '../data/auditData';
import { 
  ShieldAlert, 
  CheckCircle, 
  AlertTriangle, 
  Info, 
  Layers, 
  ArrowUpRight, 
  Filter, 
  Zap, 
  ShieldCheck, 
  CopyCheck,
  Flame,
  Radio
} from 'lucide-react';

export const AuditSummary: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');

  const filteredFindings = AUDIT_FINDINGS.filter(f => {
    const matchCategory = selectedCategory === 'all' || f.category === selectedCategory;
    const matchSeverity = selectedSeverity === 'all' || f.severity === selectedSeverity;
    return matchCategory && matchSeverity;
  });

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <ShieldAlert className="w-3 h-3 mr-1" /> Critical
          </span>
        );
      case 'warning':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <AlertTriangle className="w-3 h-3 mr-1" /> Warning
          </span>
        );
      case 'info':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Info className="w-3 h-3 mr-1" /> Info
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle className="w-3 h-3 mr-1" /> Optimal
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* High-Level Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Audit Health Index</span>
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white tracking-tight">92%</span>
            <span className="text-xs font-medium text-emerald-400">+18% post-unification</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Architecture consolidation readiness</p>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full w-[92%]"></div>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Redundancy Reduction</span>
            <CopyCheck className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white tracking-tight">4.2x</span>
            <span className="text-xs font-medium text-indigo-400">Memory & Build savings</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Merged node_modules & single Express runtime</p>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-indigo-500 h-full rounded-full w-[78%]"></div>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Security Posture</span>
            <Flame className="w-5 h-5 text-rose-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white tracking-tight">Hardened</span>
            <span className="text-xs font-medium text-emerald-400">Zero Public Leak</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">TLS termination + loopback binding</p>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full w-[95%]"></div>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">ISP Connectivity</span>
            <Radio className="w-5 h-5 text-amber-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white tracking-tight">CGNAT Bypass</span>
            <span className="text-xs font-medium text-amber-400">Cloudflare Tunnel</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Zero dynamic IP or open port vulnerabilities</p>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-amber-500 h-full rounded-full w-[88%]"></div>
          </div>
        </div>
      </div>

      {/* Key Findings & Strengths vs Redundancies Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core Strengths & Architectural Assets */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-emerald-500/10 rounded-md text-emerald-400">
              <Zap className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Core Strengths Identified</h3>
          </div>
          <ul className="space-y-3 text-xs text-slate-300">
            <li className="p-3 bg-slate-800/60 rounded-lg border border-slate-700/60 flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <strong className="text-white block font-semibold">Modern Frontend Foundations</strong>
                <span>React 19, Tailwind CSS v4, and Vite provide lightning-fast bundling, HMR-free deterministic builds, and clean CSS tree-shaking.</span>
              </div>
            </li>
            <li className="p-3 bg-slate-800/60 rounded-lg border border-slate-700/60 flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <strong className="text-white block font-semibold">Server-Side AI API Isolation</strong>
                <span>Direct `@google/genai` integration safely encapsulated server-side, eliminating API key leak risks in browser clients.</span>
              </div>
            </li>
            <li className="p-3 bg-slate-800/60 rounded-lg border border-slate-700/60 flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <strong className="text-white block font-semibold">Streamlined Full-Stack Node Runtime</strong>
                <span>Single dual-mode Express server seamlessly handling Vite dev middleware and high-performance production static builds.</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Identified Redundancies & Bottlenecks */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-amber-500/10 rounded-md text-amber-400">
              <CopyCheck className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Redundancies & Waste</h3>
          </div>
          <ul className="space-y-3 text-xs text-slate-300">
            <li className="p-3 bg-slate-800/60 rounded-lg border border-slate-700/60 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <div>
                <strong className="text-white block font-semibold">Fragmented Config & Build Files</strong>
                <span>Multiple `tsconfig.json`, `package.json`, and `.env` files scattered across separate app folders cause dependency skew.</span>
              </div>
            </li>
            <li className="p-3 bg-slate-800/60 rounded-lg border border-slate-700/60 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <div>
                <strong className="text-white block font-semibold">Port Contention in Local Dev</strong>
                <span>Separate microservices competing for ports 3000, 3001, 8080, leading to silent startup crashes and proxy collisions.</span>
              </div>
            </li>
            <li className="p-3 bg-slate-800/60 rounded-lg border border-slate-700/60 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <div>
                <strong className="text-white block font-semibold">Duplicated Utility Functions</strong>
                <span>Separate string formatters, date handlers, and UI helper wrappers duplicated across multiple views.</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Target Unified Architecture Vision */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-indigo-500/10 rounded-md text-indigo-400">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Target Master Blueprint</h3>
          </div>
          <div className="p-4 bg-slate-800/40 rounded-lg border border-slate-700 space-y-2.5 text-xs text-slate-300">
            <div className="flex items-center justify-between pb-2 border-b border-slate-700">
              <span className="text-slate-400">Architecture Pattern:</span>
              <span className="font-semibold text-white">Modular Monolith</span>
            </div>
            <div className="flex items-center justify-between pb-2 border-b border-slate-700">
              <span className="text-slate-400">API Gateway:</span>
              <span className="font-semibold text-emerald-400">Express /api/v1/*</span>
            </div>
            <div className="flex items-center justify-between pb-2 border-b border-slate-700">
              <span className="text-slate-400">Local Reverse Proxy:</span>
              <span className="font-semibold text-indigo-300">Caddy / Nginx (Port 443)</span>
            </div>
            <div className="flex items-center justify-between pb-2 border-b border-slate-700">
              <span className="text-slate-400">ISP WAN Traversal:</span>
              <span className="font-semibold text-amber-300">Cloudflare Tunnel</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Deployment Target:</span>
              <span className="font-semibold text-white">Docker / Systemd (Node 22)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Audit Findings Matrix */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-base font-bold text-white">Technical Audit Findings & Action Items</h3>
            <p className="text-xs text-slate-400">Specific architectural, security, and networking points audited from source files.</p>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700 text-xs">
              <Filter className="w-3.5 h-3.5 text-slate-400 ml-1.5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent text-slate-200 border-none outline-none text-xs px-2 py-0.5 cursor-pointer"
              >
                <option value="all" className="bg-slate-800">All Categories</option>
                <option value="architecture" className="bg-slate-800">Architecture</option>
                <option value="security" className="bg-slate-800">Security</option>
                <option value="network" className="bg-slate-800">Network & ISP</option>
                <option value="dependencies" className="bg-slate-800">Dependencies</option>
                <option value="performance" className="bg-slate-800">Performance</option>
              </select>
            </div>

            <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700 text-xs">
              <select
                value={selectedSeverity}
                onChange={(e) => setSelectedSeverity(e.target.value)}
                className="bg-transparent text-slate-200 border-none outline-none text-xs px-2 py-0.5 cursor-pointer"
              >
                <option value="all" className="bg-slate-800">All Severities</option>
                <option value="critical" className="bg-slate-800">Critical</option>
                <option value="warning" className="bg-slate-800">Warning</option>
                <option value="info" className="bg-slate-800">Info</option>
              </select>
            </div>
          </div>
        </div>

        {/* Findings List */}
        <div className="space-y-3">
          {filteredFindings.map((finding) => (
            <div
              key={finding.id}
              className="p-4 bg-slate-800/50 hover:bg-slate-800/80 transition-colors border border-slate-700/80 rounded-xl space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  {getSeverityBadge(finding.severity)}
                  <span className="text-xs font-mono uppercase text-slate-400">[{finding.category}]</span>
                  <h4 className="text-sm font-bold text-white">{finding.title}</h4>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {finding.affectedComponents.map((comp, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-slate-700/60 text-[11px] font-mono text-slate-300 border border-slate-600/50"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {finding.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs border-t border-slate-700/60">
                <div className="p-2.5 rounded-lg bg-rose-500/5 border border-rose-500/10">
                  <span className="font-semibold text-rose-300 block mb-1">Architectural Impact:</span>
                  <span className="text-slate-300">{finding.impact}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                  <span className="font-semibold text-emerald-300 block mb-1">Architect Recommendation:</span>
                  <span className="text-slate-300">{finding.recommendation}</span>
                </div>
              </div>
            </div>
          ))}

          {filteredFindings.length === 0 && (
            <div className="p-8 text-center text-slate-400 bg-slate-800/30 rounded-xl border border-slate-700">
              No findings match your selected filter criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
