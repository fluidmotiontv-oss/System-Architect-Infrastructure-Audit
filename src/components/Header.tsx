import React from 'react';
import { TabType } from '../types';
import { 
  Server, 
  ShieldCheck, 
  Layers, 
  Terminal, 
  Network, 
  FileDown, 
  Cpu, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onOpenExport: () => void;
  completedTasksCount: number;
  totalTasksCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenExport,
  completedTasksCount,
  totalTasksCount
}) => {
  const tabs = [
    { id: 'audit' as TabType, label: '1. System Audit', icon: ShieldCheck, badge: '5 Findings' },
    { id: 'roadmap' as TabType, label: '2. Unification Roadmap', icon: Layers, badge: '6 Modules' },
    { id: 'deployment' as TabType, label: '3. Local & ISP Blueprint', icon: Server, badge: 'TLS & Proxy' },
    { id: 'actionplan' as TabType, label: '4. Action Plan', icon: Terminal, badge: `${completedTasksCount}/${totalTasksCount}` },
    { id: 'simulator' as TabType, label: 'Port & Network Tool', icon: Network, badge: 'Live Test' }
  ];

  return (
    <header className="bg-slate-900 text-slate-100 border-b border-slate-800 sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white">
                  Systems Architect & Infrastructure Audit
                </h1>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CheckCircle2 className="w-3 h-3 mr-1" /> Ready for Consolidation
                </span>
              </div>
              <p className="text-xs text-slate-400">
                End-to-end Technical Audit • Master App Monolith Architecture • Local Server & ISP Hardening
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Health Score: <strong className="text-emerald-400">92/100</strong></span>
              <span className="text-slate-500">|</span>
              <span>ISP Security: <strong className="text-amber-300">Zero-Trust Ready</strong></span>
            </div>

            <button
              id="export-report-btn"
              onClick={onOpenExport}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition-colors shadow-sm cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              Export Full Report
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 overflow-x-auto scrollbar-none border-t border-slate-800 pt-2 pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-emerald-500/30 text-emerald-200' : 'bg-slate-800 text-slate-400'
                }`}>
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
