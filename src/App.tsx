import React, { useState, useEffect } from 'react';
import { TabType, ActionPlanStep } from './types';
import { ACTION_PLAN_STEPS } from './data/auditData';
import { Header } from './components/Header';
import { AuditSummary } from './components/AuditSummary';
import { UnificationRoadmap } from './components/UnificationRoadmap';
import { DeploymentBlueprint } from './components/DeploymentBlueprint';
import { ActionPlanTracker } from './components/ActionPlanTracker';
import { NetworkPortSimulator } from './components/NetworkPortSimulator';
import { ReportExportModal } from './components/ReportExportModal';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('audit');
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [steps, setSteps] = useState<ActionPlanStep[]>(() => {
    const saved = localStorage.getItem('master_app_action_steps');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return ACTION_PLAN_STEPS;
      }
    }
    return ACTION_PLAN_STEPS;
  });

  useEffect(() => {
    localStorage.setItem('master_app_action_steps', JSON.stringify(steps));
  }, [steps]);

  const handleToggleStep = (id: string) => {
    setSteps((prev) =>
      prev.map((step) =>
        step.id === id ? { ...step, completed: !step.completed } : step
      )
    );
  };

  const handleResetSteps = () => {
    setSteps(ACTION_PLAN_STEPS);
  };

  const completedCount = steps.filter((s) => s.completed).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenExport={() => setIsExportOpen(true)}
        completedTasksCount={completedCount}
        totalTasksCount={steps.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {activeTab === 'audit' && <AuditSummary />}
            {activeTab === 'roadmap' && <UnificationRoadmap />}
            {activeTab === 'deployment' && <DeploymentBlueprint />}
            {activeTab === 'actionplan' && (
              <ActionPlanTracker
                steps={steps}
                onToggleStep={handleToggleStep}
                onResetSteps={handleResetSteps}
              />
            )}
            {activeTab === 'simulator' && <NetworkPortSimulator />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            Principal Systems Architect Technical Audit • Unified Master Application Monolith
          </span>
          <span className="text-slate-400">
            Node.js 22 • Express API Gateway • React 19 • Caddy TLS Reverse Proxy
          </span>
        </div>
      </footer>

      {/* Export Report Modal */}
      <ReportExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
      />
    </div>
  );
}
