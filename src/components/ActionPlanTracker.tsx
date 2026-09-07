import React, { useState } from 'react';
import { ActionPlanStep } from '../types';
import { SecurityHardening } from './SecurityHardening';
import { 
  CheckCircle2, 
  Circle, 
  Terminal, 
  Clock, 
  AlertTriangle, 
  ArrowRight, 
  Sparkles,
  RotateCcw,
  Copy,
  Check,
  ShieldCheck,
  ListTodo
} from 'lucide-react';

interface ActionPlanTrackerProps {
  steps: ActionPlanStep[];
  onToggleStep: (id: string) => void;
  onResetSteps: () => void;
}

export const ActionPlanTracker: React.FC<ActionPlanTrackerProps> = ({
  steps,
  onToggleStep,
  onResetSteps
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'migration' | 'security'>('security');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const completedCount = steps.filter(s => s.completed).length;
  const totalCount = steps.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);
  const totalHours = steps.reduce((acc, curr) => acc + curr.estimatedHours, 0);

  const copyCommands = (commands: string[], id: string) => {
    navigator.clipboard.writeText(commands.join('\n'));
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getRiskBadge = (risk: ActionPlanStep['riskLevel']) => {
    switch (risk) {
      case 'High':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
            High Risk
          </span>
        );
      case 'Medium':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            Medium Risk
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Low Risk
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-view Navigation Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-2 rounded-xl">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveSubTab('security')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all ${
              activeSubTab === 'security'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Security Hardening Checklist</span>
            <span className="px-1.5 py-0.2 rounded text-[10px] bg-slate-950/60 border border-slate-700">
              Firewall, SSH & Secrets
            </span>
          </button>

          <button
            onClick={() => setActiveSubTab('migration')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all ${
              activeSubTab === 'migration'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <ListTodo className="w-4 h-4" />
            <span>Migration & Rollout Phases</span>
            <span className="px-1.5 py-0.2 rounded text-[10px] bg-slate-950/60 border border-slate-700">
              {completedCount}/{totalCount}
            </span>
          </button>
        </div>

        <div className="text-right text-[11px] text-slate-400 px-3 hidden md:block">
          {activeSubTab === 'security' ? 'Host & Secret Guardrails' : 'Phase Execution Sequence'}
        </div>
      </div>

      {/* Render Selected View */}
      {activeSubTab === 'security' ? (
        <SecurityHardening />
      ) : (
        <div className="space-y-6">
          {/* Progress Metric Banner */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Consolidation & Migration Roadmap Execution
                  </h3>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Prioritized, non-breaking execution sequence to merge legacy codebases into the Master Application.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={onResetSteps}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
                <div className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
                  {progressPercent}% Completed ({completedCount}/{totalCount} Phases)
                </div>
              </div>
            </div>

            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs text-slate-400 border-t border-slate-800">
              <div>Total Estimated Duration: <strong className="text-white">{totalHours} Engineering Hours</strong></div>
              <div>Architecture Strategy: <strong className="text-emerald-400">Zero-Downtime Cutover</strong></div>
              <div>Core Rollback Strategy: <strong className="text-indigo-300">Git Tag Isolation</strong></div>
              <div>Testing Milestone: <strong className="text-amber-300">Automated Linter + Build</strong></div>
            </div>
          </div>

          {/* Phased Steps List */}
          <div className="space-y-4">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`border rounded-xl p-5 transition-all ${
                  step.completed
                    ? 'bg-slate-900/90 border-emerald-500/30'
                    : 'bg-slate-900 border-slate-800'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-slate-800">
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => onToggleStep(step.id)}
                      className="mt-0.5 text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors"
                    >
                      {step.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-500" />
                      )}
                    </button>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider">
                          {step.phaseTitle}
                        </span>
                        {getRiskBadge(step.riskLevel)}
                        <span className="inline-flex items-center text-[11px] text-slate-400">
                          <Clock className="w-3 h-3 mr-1" /> ~{step.estimatedHours}h
                        </span>
                      </div>
                      <h4 className={`text-sm font-bold mt-1 ${step.completed ? 'text-emerald-200 line-through' : 'text-white'}`}>
                        {step.title}
                      </h4>
                    </div>
                  </div>

                  <button
                    onClick={() => onToggleStep(step.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      step.completed
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    {step.completed ? 'Mark Incomplete' : 'Mark as Complete'}
                  </button>
                </div>

                <p className="text-xs text-slate-300 my-3 leading-relaxed">
                  {step.description}
                </p>

                <div className="space-y-2 mt-3 pt-3 border-t border-slate-800">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Deliverables & Verification Criteria:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                    {step.deliverables.map((del, i) => (
                      <li key={i} className="flex items-start gap-2 bg-slate-800/40 p-2 rounded-lg border border-slate-800">
                        <ArrowRight className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {step.commands && step.commands.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-800">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5 text-emerald-400" /> CLI Execution Commands:
                      </span>
                      <button
                        onClick={() => copyCommands(step.commands!, step.id)}
                        className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white cursor-pointer"
                      >
                        {copiedId === step.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" /> Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copy Commands
                          </>
                        )}
                      </button>
                    </div>
                    <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 font-mono text-[11px] text-emerald-400 space-y-1">
                      {step.commands.map((cmd, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="text-slate-600 select-none">$</span>
                          <span>{cmd}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
