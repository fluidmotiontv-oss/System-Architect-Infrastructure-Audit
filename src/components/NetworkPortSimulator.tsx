import React, { useState } from 'react';
import { 
  Network, 
  CheckCircle, 
  AlertTriangle, 
  ShieldAlert, 
  HelpCircle, 
  Radio, 
  Play, 
  Activity,
  Server
} from 'lucide-react';

export const NetworkPortSimulator: React.FC = () => {
  const [selectedPort, setSelectedPort] = useState<number>(3000);
  const [ispMode, setIspMode] = useState<'cgnat' | 'public_dynamic' | 'static'>('cgnat');
  const [testDomain, setTestDomain] = useState<string>('app.homelab.local');
  const [simulationResult, setSimulationResult] = useState<any | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const runSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      let isPortBlocked = [80, 443, 25, 53].includes(selectedPort) && ispMode === 'cgnat';
      let requiresTunnel = ispMode === 'cgnat';
      let loopbackSafe = selectedPort === 3000;

      setSimulationResult({
        port: selectedPort,
        ispMode,
        domain: testDomain,
        isPortBlocked,
        requiresTunnel,
        loopbackSafe,
        recommendedProxy: 'Caddy Reverse Proxy (HTTPS 443 -> 127.0.0.1:3000)',
        securityGrade: requiresTunnel ? 'A+ (Zero Port Exposure via Cloudflare Tunnel)' : 'A- (Port Forwarded with UFW)',
        dnsStrategy: testDomain.endsWith('.local') ? 'mDNS / Split-Horizon Local DNS' : 'Cloudflare DNS Proxy + SSL'
      });
      setIsSimulating(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Local Server & ISP Network Port Simulator
            </h3>
          </div>
          <span className="px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-400 text-xs font-mono font-semibold border border-indigo-500/20">
            Interactive Diagnostics Engine
          </span>
        </div>
        <p className="text-xs text-slate-400">
          Simulate your ISP connectivity conditions, port bindings, and DNS resolution to ensure seamless local self-hosting.
        </p>

        {/* Input Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Target Service Port:
            </label>
            <select
              value={selectedPort}
              onChange={(e) => setSelectedPort(Number(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              <option value={3000}>Port 3000 (Master Node Application - Loopback)</option>
              <option value={80}>Port 80 (HTTP Default - Often blocked by ISPs)</option>
              <option value={443}>Port 443 (HTTPS Web Ingress)</option>
              <option value={8080}>Port 8080 (Secondary Proxy / Dev)</option>
              <option value={5432}>Port 5432 (Postgres / SQL Database)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              ISP Connection Type:
            </label>
            <select
              value={ispMode}
              onChange={(e) => setIspMode(e.target.value as any)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="cgnat">ISP CGNAT (Carrier-Grade NAT / Ephemeral IP)</option>
              <option value="public_dynamic">Dynamic Public IPv4 (Residential Standard)</option>
              <option value="static">Static Public IPv4 (Business Tier)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Local or Public Domain:
            </label>
            <input
              type="text"
              value={testDomain}
              onChange={(e) => setTestDomain(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              placeholder="e.g. app.yourdomain.com"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={runSimulation}
            disabled={isSimulating}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors cursor-pointer disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5" />
            {isSimulating ? 'Analyzing Topology...' : 'Run Infrastructure Test'}
          </button>
        </div>
      </div>

      {/* Simulation Results Card */}
      {simulationResult && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              Network Architecture Analysis Report
            </h4>
            <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              Grade: {simulationResult.securityGrade}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 bg-slate-800/60 rounded-xl border border-slate-700/60 space-y-2">
              <span className="text-slate-400 font-medium block">ISP & Ingress Diagnostics:</span>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">CGNAT Detected:</span>
                <span className={`font-semibold ${simulationResult.requiresTunnel ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {simulationResult.requiresTunnel ? 'Yes (Requires Cloudflare Tunnel)' : 'No (Direct Routing Feasible)'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Port Conflict Risk:</span>
                <span className="text-emerald-400 font-semibold">Zero Collision (Clean Loopback)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">DNS Resolution:</span>
                <span className="text-indigo-300 font-mono">{simulationResult.dnsStrategy}</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-800/60 rounded-xl border border-slate-700/60 space-y-2">
              <span className="text-slate-400 font-medium block">Architectural Recommendation:</span>
              <div className="text-slate-200 leading-relaxed">
                {simulationResult.requiresTunnel ? (
                  <p>
                    Because your ISP operates under <strong className="text-amber-400">CGNAT</strong>, router port forwarding will fail. Run <code className="text-emerald-400 font-mono">cloudflared tunnel</code> to proxy inbound HTTPS traffic directly to local Caddy reverse proxy at <code className="text-emerald-400 font-mono">127.0.0.1:3000</code>.
                  </p>
                ) : (
                  <p>
                    With direct public IP routing, forward external port <strong className="text-white">443</strong> to your local server IP and enforce UFW firewall rules on all other ports.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
