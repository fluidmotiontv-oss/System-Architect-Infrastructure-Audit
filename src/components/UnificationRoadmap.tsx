import React, { useState } from 'react';
import { FEATURE_MAPPINGS } from '../data/auditData';
import { FeatureMapping } from '../types';
import { 
  FolderTree, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Search, 
  Code2, 
  FileCode, 
  Server,
  GitMerge,
  Cpu
} from 'lucide-react';

export const UnificationRoadmap: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'matrix' | 'tree' | 'gateway'>('matrix');

  const filteredMappings = FEATURE_MAPPINGS.filter(
    (m) =>
      m.featureName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.originalApp.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.targetModule.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: FeatureMapping['status']) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-3 h-3 mr-1" /> Consolidated
          </span>
        );
      case 'in-progress':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Clock className="w-3 h-3 mr-1" /> Migrating
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-500/10 text-slate-400 border border-slate-500/20">
            <AlertCircle className="w-3 h-3 mr-1" /> Planned
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-xl">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('matrix')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'matrix'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Consolidation Matrix
          </button>
          <button
            onClick={() => setActiveTab('tree')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'tree'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <FolderTree className="w-3.5 h-3.5" />
            Unified Workspace Layout
          </button>
          <button
            onClick={() => setActiveTab('gateway')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'gateway'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Server className="w-3.5 h-3.5" />
            Gateway Routing Strategy
          </button>
        </div>

        {activeTab === 'matrix' && (
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search features, modules..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>
        )}
      </div>

      {/* View 1: Feature Matrix */}
      {activeTab === 'matrix' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <GitMerge className="w-4 h-4 text-emerald-400" />
                Feature-to-Module Unification Matrix
              </h3>
              <p className="text-xs text-slate-400">
                Detailed transition plan from legacy standalone apps into the Master Application architecture.
              </p>
            </div>
            <div className="text-xs text-slate-400">
              Showing <strong className="text-white">{filteredMappings.length}</strong> modules
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-800/80 text-[11px] text-slate-400 uppercase font-semibold border-b border-slate-700">
                <tr>
                  <th className="py-3 px-4">Feature / Capability</th>
                  <th className="py-3 px-4">Source Location</th>
                  <th className="py-3 px-4">Target Module & Path</th>
                  <th className="py-3 px-4">Shared Deps</th>
                  <th className="py-3 px-4">Refactor</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredMappings.map((mapping) => (
                  <tr key={mapping.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-white">{mapping.featureName}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{mapping.notes}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700 text-slate-300 font-mono text-[11px]">
                        {mapping.originalApp}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px]">
                      <div className="text-emerald-400 font-semibold">{mapping.targetModule}</div>
                      <div className="text-slate-400 flex items-center gap-1 mt-0.5">
                        <ArrowRight className="w-3 h-3 text-slate-500" />
                        <span>{mapping.targetPath}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1">
                        {mapping.sharedDependencies.map((dep, i) => (
                          <span key={i} className="px-1.5 py-0.5 bg-slate-800 text-slate-300 rounded text-[10px] font-mono border border-slate-700">
                            {dep}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        mapping.refactorEffort === 'Low'
                          ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                          : mapping.refactorEffort === 'Medium'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}>
                        {mapping.refactorEffort} Effort
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {getStatusBadge(mapping.status)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View 2: Unified Workspace Tree */}
      {activeTab === 'tree' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <FolderTree className="w-5 h-5 text-emerald-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Proposed Master Monorepo Layout</h3>
            </div>
            <p className="text-xs text-slate-400">
              Clean modular structure separating core backend services, unified web frontend, and shared schemas.
            </p>

            <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-emerald-300/90 overflow-x-auto leading-relaxed">
{`master-application/
├── .env.example              # Centralized environment variable contract
├── package.json              # Unified root workspace manifest
├── tsconfig.json             # Shared TypeScript configuration
├── vite.config.ts            # High-performance client bundler
├── server.ts                 # Master Express API Gateway & static host
│
├── src/                      # Master Web Dashboard (React 19 + Tailwind v4)
│   ├── main.tsx              # Application entry point
│   ├── App.tsx               # Master App Shell & Router
│   ├── index.css             # Global Tailwind v4 styles
│   ├── types.ts              # Global TypeScript interfaces
│   ├── components/           # Reusable UI component library
│   │   ├── Header.tsx        # Unified navigation & health bar
│   │   ├── common/           # Buttons, Modals, Badges, Tables
│   │   └── modules/          # Integrated sub-application views
│   └── services/             # Client API client & WebSocket sync
│
├── server/                   # Backend Micro-Services & Gateways
│   ├── routes/               # Express route dispatchers
│   │   ├── ai.routes.ts      # Gemini AI streaming & prompt engine
│   │   ├── auth.routes.ts    # Centralized JWT authentication
│   │   ├── system.routes.ts  # System & port telemetry
│   │   └── data.routes.ts    # Transactional data store routes
│   ├── middleware/           # CORS, Rate Limiting, Error Handlers
│   └── db/                   # Unified persistent database schema
│
└── deploy/                   # Local Server & ISP Deployment Assets
    ├── Caddyfile             # Zero-config TLS reverse proxy
    ├── nginx.conf            # Production Nginx reverse proxy
    ├── docker-compose.yml    # Multi-container orchestration
    └── master-app.service    # Systemd watchdog unit file`}
            </pre>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-indigo-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Key Architectural Decisions</h3>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="p-3 bg-slate-800/60 rounded-lg border border-slate-700/60">
                <strong className="text-white block font-semibold mb-1">1. Modular Monolith over Microservices</strong>
                <p className="text-slate-400">
                  For a local server environment, running 5 separate microservice Node runtimes consumes ~1.2GB RAM and introduces fragile internal HTTP latency. Consolidating into one Express master process with internal TypeScript service modules uses &lt;180MB RAM and yields 0ms IPC latency.
                </p>
              </div>

              <div className="p-3 bg-slate-800/60 rounded-lg border border-slate-700/60">
                <strong className="text-white block font-semibold mb-1">2. Single Port 3000 Loopback Ingress</strong>
                <p className="text-slate-400">
                  All HTTP routes (`/` for React SPA, `/api/v1/*` for REST APIs, `/ws` for WebSockets) run under one port bound to `127.0.0.1:3000`. Caddy/Nginx terminates public SSL on port 443 and passes traffic cleanly.
                </p>
              </div>

              <div className="p-3 bg-slate-800/60 rounded-lg border border-slate-700/60">
                <strong className="text-white block font-semibold mb-1">3. Shared Type Contract & Schema Validation</strong>
                <p className="text-slate-400">
                  Both client React forms and backend Express handlers import identical TypeScript types from `src/types.ts`, guaranteeing compile-time safety and zero payload mismatch regressions.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View 3: Gateway Routing Strategy */}
      {activeTab === 'gateway' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-400" />
                Standardized API & Routing Architecture
              </h3>
              <p className="text-xs text-slate-400">
                Centralized routing table connecting all legacy app endpoints into the Master Application Gateway.
              </p>
            </div>
            <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 text-xs font-mono font-semibold border border-emerald-500/20">
              Gateway Prefix: /api/v1/*
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 space-y-3 text-xs">
              <h4 className="font-bold text-white uppercase tracking-wider text-[11px] text-emerald-400">Core REST Endpoints</h4>
              <ul className="space-y-2 font-mono text-[11px]">
                <li className="p-2 bg-slate-900 rounded border border-slate-800 flex items-center justify-between">
                  <span className="text-amber-400 font-bold">POST</span>
                  <span className="text-slate-200">/api/v1/ai/generate</span>
                  <span className="text-slate-400 font-sans text-[10px]">Gemini 2.5 Flash Prompting</span>
                </li>
                <li className="p-2 bg-slate-900 rounded border border-slate-800 flex items-center justify-between">
                  <span className="text-blue-400 font-bold">GET</span>
                  <span className="text-slate-200">/api/v1/system/telemetry</span>
                  <span className="text-slate-400 font-sans text-[10px]">CPU/RAM/Port Stats</span>
                </li>
                <li className="p-2 bg-slate-900 rounded border border-slate-800 flex items-center justify-between">
                  <span className="text-emerald-400 font-bold">POST</span>
                  <span className="text-slate-200">/api/v1/auth/login</span>
                  <span className="text-slate-400 font-sans text-[10px]">HttpOnly JWT Cookie</span>
                </li>
                <li className="p-2 bg-slate-900 rounded border border-slate-800 flex items-center justify-between">
                  <span className="text-purple-400 font-bold">GET</span>
                  <span className="text-slate-200">/api/v1/data/records</span>
                  <span className="text-slate-400 font-sans text-[10px]">Master Database Query</span>
                </li>
              </ul>
            </div>

            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 space-y-3 text-xs">
              <h4 className="font-bold text-white uppercase tracking-wider text-[11px] text-indigo-400">Real-time & SPA Route Strategy</h4>
              <ul className="space-y-2 font-mono text-[11px]">
                <li className="p-2 bg-slate-900 rounded border border-slate-800 flex items-center justify-between">
                  <span className="text-cyan-400 font-bold">WS</span>
                  <span className="text-slate-200">/ws/telemetry</span>
                  <span className="text-slate-400 font-sans text-[10px]">Real-time Port Monitor</span>
                </li>
                <li className="p-2 bg-slate-900 rounded border border-slate-800 flex items-center justify-between">
                  <span className="text-blue-400 font-bold">GET</span>
                  <span className="text-slate-200">/dashboard/*</span>
                  <span className="text-slate-400 font-sans text-[10px]">Vite SPA Client Fallback</span>
                </li>
                <li className="p-2 bg-slate-900 rounded border border-slate-800 flex items-center justify-between">
                  <span className="text-emerald-400 font-bold">GET</span>
                  <span className="text-slate-200">/healthz</span>
                  <span className="text-slate-400 font-sans text-[10px]">Docker & Proxy Liveness Check</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
