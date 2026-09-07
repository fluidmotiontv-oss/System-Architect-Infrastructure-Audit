import React, { useState, useMemo } from 'react';
import { 
  CONFIG_TEMPLATES, 
  NETWORK_BLUEPRINTS, 
  VULNERABILITY_MITIGATIONS, 
  PORT_CONFLICT_MATRIX, 
  BOTTLENECK_OPTIMIZATIONS, 
  STEP_BY_STEP_RUNBOOK 
} from '../data/auditData';
import { 
  Server, 
  ShieldCheck, 
  Copy, 
  Check, 
  Network, 
  Lock, 
  Globe, 
  Terminal, 
  FileText, 
  AlertTriangle,
  ArrowRight,
  Radio,
  Sliders,
  Zap,
  Cpu,
  Download,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ShieldAlert,
  Gauge,
  Layers,
  Flame
} from 'lucide-react';

export const DeploymentBlueprint: React.FC = () => {
  // Main view sections
  const [activeSection, setActiveSection] = useState<'architecture' | 'generator' | 'runbook' | 'vulnerabilities' | 'conflicts' | 'bottlenecks'>('architecture');
  const [activeConfigTab, setActiveConfigTab] = useState<'caddy' | 'nginx' | 'dockerCompose' | 'systemd' | 'cloudflareTunnel' | 'bashBootstrap'>('caddy');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Customizer generator state
  const [customDomain, setCustomDomain] = useState('app.yourdomain.com');
  const [customLanIp, setCustomLanIp] = useState('192.168.1.150');
  const [customNodePort, setCustomNodePort] = useState('3000');
  const [customSslEmail, setCustomSslEmail] = useState('admin@yourdomain.com');
  const [expandedSteps, setExpandedSteps] = useState<number[]>([1, 2]);

  const toggleStep = (stepNumber: number) => {
    if (expandedSteps.includes(stepNumber)) {
      setExpandedSteps(expandedSteps.filter(s => s !== stepNumber));
    } else {
      setExpandedSteps([...expandedSteps, stepNumber]);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Dynamically generated configurations based on customizer inputs
  const dynamicConfigs = useMemo(() => {
    const caddyConfig = `# /etc/caddy/Caddyfile - Auto-Generated for ${customDomain}
${customDomain}, app.local {
    # Automatic Let's Encrypt / ZeroSSL TLS Certificate
    tls ${customSslEmail}

    # Security Headers
    header {
        Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
        X-Content-Type-Options "nosniff"
        X-Frame-Options "SAMEORIGIN"
        Referrer-Policy "strict-origin-when-cross-origin"
        Permissions-Policy "camera=(), microphone=(), geolocation=()"
    }

    # API Gateway Reverse Proxy
    handle /api/* {
        reverse_proxy 127.0.0.1:${customNodePort} {
            header_up X-Real-IP {remote_host}
            header_up X-Forwarded-Proto {scheme}
        }
    }

    # WebSocket Upgrade Stream
    handle /ws* {
        reverse_proxy 127.0.0.1:${customNodePort}
    }

    # Master SPA Frontend
    handle {
        reverse_proxy 127.0.0.1:${customNodePort}
    }

    # High-Performance Compression
    encode zstd gzip
    
    # Access Logging
    log {
        output file /var/log/caddy/access.log {
            roll_size 10MB
            roll_keep 10
        }
    }
}`;

    const nginxConfig = `# /etc/nginx/sites-available/master-app.conf - Generated for ${customDomain}
upstream master_backend {
    server 127.0.0.1:${customNodePort};
    keepalive 64;
}

server {
    listen 80;
    server_name ${customDomain} app.local;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name ${customDomain} app.local;

    ssl_certificate /etc/letsencrypt/live/${customDomain}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/${customDomain}/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Rate Limiting Zone
    limit_req_zone $binary_remote_addr zone=api_limit:10m rate=20r/s;

    location /api/ {
        limit_req zone=api_limit burst=40 nodelay;
        proxy_pass http://master_backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /ws {
        proxy_pass http://master_backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }

    location / {
        proxy_pass http://master_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}`;

    const systemdConfig = `# /etc/systemd/system/master-app.service
[Unit]
Description=Master Unified Node.js Application Gateway
After=network.target

[Service]
Type=simple
User=nodeapp
WorkingDirectory=/opt/master-app
ExecStart=/usr/bin/node dist/server.cjs
Restart=always
RestartSec=5
Environment=NODE_ENV=production
Environment=PORT=${customNodePort}
EnvironmentFile=/opt/master-app/.env

# Security Sandbox Directives
ProtectSystem=full
ProtectHome=true
NoNewPrivileges=true
PrivateTmp=true

# Logging
StandardOutput=journal
StandardError=journal
SyslogIdentifier=master-app

[Install]
WantedBy=multi-user.target`;

    const cloudflareConfig = `# ~/.cloudflared/config.yml - Zero Trust Ingress for ${customDomain}
tunnel: master-app-tunnel
credentials-file: /etc/cloudflared/cert.json

ingress:
  # Route public hostname directly to local reverse proxy
  - hostname: ${customDomain}
    service: https://127.0.0.1:443
    originRequest:
      noTLSVerify: true
  
  # Catch-all rule (required)
  - service: http_status:404`;

    const dockerComposeConfig = `# docker-compose.yml - Master App & Local Infrastructure
version: '3.8'

services:
  master-app:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: master_application
    restart: unless-stopped
    environment:
      - NODE_ENV=production
      - PORT=${customNodePort}
      - GEMINI_API_KEY=\${GEMINI_API_KEY}
    networks:
      - app-network
    expose:
      - "${customNodePort}"

  caddy-proxy:
    image: caddy:2-alpine
    container_name: master_caddy_proxy
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy_data:/data
      - caddy_config:/config
    networks:
      - app-network
    depends_on:
      - master-app

  cloudflared:
    image: cloudflare/cloudflared:latest
    container_name: master_cloudflare_tunnel
    restart: unless-stopped
    command: tunnel run --token \${CLOUDFLARE_TUNNEL_TOKEN}
    networks:
      - app-network
    depends_on:
      - caddy-proxy

networks:
  app-network:
    driver: bridge

volumes:
  caddy_data:
  caddy_config:`;

    const bashBootstrap = `#!/usr/bin/env bash
# ==============================================================================
# Master Application - Automated Linux Server Deployment Script
# Target Host: Ubuntu 22.04/24.04 LTS / Debian 12
# Configured Domain: ${customDomain} (LAN IP: ${customLanIp})
# ==============================================================================

set -euo pipefail

echo "==> [1/6] Updating system packages & installing prerequisites..."
sudo apt-get update -y && sudo apt-get upgrade -y
sudo apt-get install -y curl wget git ufw build-essential jq

echo "==> [2/6] Configuring isolated service user (nodeapp)..."
if ! id "nodeapp" &>/dev/null; then
    sudo useradd -r -s /usr/sbin/nologin -d /opt/master-app nodeapp
fi

echo "==> [3/6] Hardening UFW Firewall..."
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw limit 22/tcp comment 'SSH'
sudo ufw allow 80/tcp comment 'HTTP Web'
sudo ufw allow 443/tcp comment 'HTTPS Web'
sudo ufw --force enable

echo "==> [4/6] Installing Caddy Reverse Proxy..."
sudo apt install -y debian-keyring debian-archive-keyring apt-transport-https
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg --yes
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt-get update -y && sudo apt-get install -y caddy

echo "==> [5/6] Deploying Caddyfile configuration..."
sudo tee /etc/caddy/Caddyfile << 'EOF'
${caddyConfig}
EOF
sudo systemctl reload caddy

echo "==> [6/6] Setting up Systemd Service..."
sudo tee /etc/systemd/system/master-app.service << 'EOF'
${systemdConfig}
EOF
sudo systemctl daemon-reload

echo "=============================================================================="
echo "✔ Deployment bootstrap complete! Application is secured on port ${customNodePort} (127.0.0.1)."
echo "  LAN Access: https://${customLanIp} or https://${customDomain}"
echo "=============================================================================="
`;

    return {
      caddy: caddyConfig,
      nginx: nginxConfig,
      systemd: systemdConfig,
      cloudflareTunnel: cloudflareConfig,
      dockerCompose: dockerComposeConfig,
      bashBootstrap: bashBootstrap
    };
  }, [customDomain, customLanIp, customNodePort, customSslEmail]);

  const activeConfigContent = dynamicConfigs[activeConfigTab] || CONFIG_TEMPLATES.caddy;

  const downloadFile = (filename: string, text: string) => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Blueprint Sub-navigation Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto text-xs">
        <button
          onClick={() => setActiveSection('architecture')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            activeSection === 'architecture'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Network className="w-3.5 h-3.5" /> Network Topology
        </button>
        <button
          onClick={() => setActiveSection('generator')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            activeSection === 'generator'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" /> Config Customizer
        </button>
        <button
          onClick={() => setActiveSection('runbook')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            activeSection === 'runbook'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Terminal className="w-3.5 h-3.5" /> 6-Step Runbook
        </button>
        <button
          onClick={() => setActiveSection('vulnerabilities')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            activeSection === 'vulnerabilities'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" /> Security Mitigations
        </button>
        <button
          onClick={() => setActiveSection('conflicts')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            activeSection === 'conflicts'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Flame className="w-3.5 h-3.5" /> Port Conflict Matrix
        </button>
        <button
          onClick={() => setActiveSection('bottlenecks')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            activeSection === 'bottlenecks'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Gauge className="w-3.5 h-3.5" /> ISP & Bottlenecks
        </button>
      </div>

      {/* 1. TOPOLOGY & INGRESS ARCHITECTURE */}
      {activeSection === 'architecture' && (
        <div className="space-y-6">
          {/* Network Topology Visual Banner */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Network className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Local Server & ISP Architecture Topology
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 text-xs font-mono font-semibold border border-emerald-500/20">
                Zero-Trust Hybrid Ingress
              </span>
            </div>

            {/* Visual Pipeline Diagram */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs">
              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-1 relative">
                <div className="text-amber-400 font-bold flex items-center gap-1.5 text-[11px] uppercase">
                  <Globe className="w-3.5 h-3.5" /> 1. Client / WAN Ingress
                </div>
                <div className="text-white font-semibold">{customDomain}</div>
                <p className="text-[11px] text-slate-400">Arrives via Cloudflare DNS / Edge Network</p>
                <div className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 text-slate-600">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>

              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-1 relative">
                <div className="text-indigo-400 font-bold flex items-center gap-1.5 text-[11px] uppercase">
                  <Radio className="w-3.5 h-3.5" /> 2. ISP & CGNAT Traversal
                </div>
                <div className="text-white font-semibold">Cloudflare Tunnel Daemon</div>
                <p className="text-[11px] text-slate-400">Outbound encrypted tunnel (No open WAN ports)</p>
                <div className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 text-slate-600">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>

              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-1 relative">
                <div className="text-emerald-400 font-bold flex items-center gap-1.5 text-[11px] uppercase">
                  <ShieldCheck className="w-3.5 h-3.5" /> 3. Local Reverse Proxy
                </div>
                <div className="text-white font-semibold">Caddy / Nginx (Port 443)</div>
                <p className="text-[11px] text-slate-400">Auto TLS, HSTS, Rate limiting & Brotli</p>
                <div className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 text-slate-600">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>

              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-1">
                <div className="text-emerald-300 font-bold flex items-center gap-1.5 text-[11px] uppercase">
                  <Server className="w-3.5 h-3.5" /> 4. Master App Runtime
                </div>
                <div className="text-white font-semibold">Node 22 / Express ({customNodePort})</div>
                <p className="text-[11px] text-slate-400">Bound strictly to 127.0.0.1 (Loopback)</p>
              </div>
            </div>
          </div>

          {/* Interactive Network Ports & Routing Matrix */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-400" />
                Port Binding & Ingress Security Matrix
              </h3>
              <p className="text-xs text-slate-400">
                Enforces loopback isolation to prevent unauthorized local subnet or external scanning.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-800/80 text-[11px] text-slate-400 uppercase font-semibold border-b border-slate-700">
                  <tr>
                    <th className="py-3 px-4">Service</th>
                    <th className="py-3 px-4">Internal Binding</th>
                    <th className="py-3 px-4">External Ingress</th>
                    <th className="py-3 px-4">Protocol</th>
                    <th className="py-3 px-4">Proxy Target</th>
                    <th className="py-3 px-4">Security Policy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {NETWORK_BLUEPRINTS.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                      <td className="py-3 px-4 font-semibold text-white">
                        {item.serviceName}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-emerald-400">
                        127.0.0.1:{item.internalPort}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-200">
                        Port {item.externalPort} ({item.routePath})
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px] border border-slate-700">
                          {item.protocol}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-indigo-300">
                        {item.reverseProxyTarget}
                      </td>
                      <td className="py-3 px-4 text-[11px] text-slate-400">
                        {item.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. DYNAMIC CONFIG GENERATOR */}
      {activeSection === 'generator' && (
        <div className="space-y-6">
          {/* Customizer Controls Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Deployment Parameter Customizer
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                Updates all templates in real time
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-400 font-medium">Domain / Hostname</label>
                <input
                  type="text"
                  value={customDomain}
                  onChange={(e) => setCustomDomain(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-emerald-500"
                  placeholder="app.yourdomain.com"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 font-medium">Local Server LAN IP</label>
                <input
                  type="text"
                  value={customLanIp}
                  onChange={(e) => setCustomLanIp(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-emerald-500"
                  placeholder="192.168.1.150"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 font-medium">Node Backend Port</label>
                <input
                  type="text"
                  value={customNodePort}
                  onChange={(e) => setCustomNodePort(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-emerald-500"
                  placeholder="3000"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 font-medium">TLS / Let's Encrypt Email</label>
                <input
                  type="email"
                  value={customSslEmail}
                  onChange={(e) => setCustomSslEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-emerald-500"
                  placeholder="admin@yourdomain.com"
                />
              </div>
            </div>
          </div>

          {/* Configuration Templates View */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  Live Generated Configuration Templates
                </h3>
                <p className="text-xs text-slate-400">
                  Ready-to-use drop-in configuration files customized for <code className="text-emerald-400 font-mono">{customDomain}</code>.
                </p>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  onClick={() => setActiveConfigTab('caddy')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    activeConfigTab === 'caddy'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Caddyfile
                </button>
                <button
                  onClick={() => setActiveConfigTab('nginx')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    activeConfigTab === 'nginx'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Nginx Conf
                </button>
                <button
                  onClick={() => setActiveConfigTab('systemd')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    activeConfigTab === 'systemd'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Systemd Service
                </button>
                <button
                  onClick={() => setActiveConfigTab('cloudflareTunnel')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    activeConfigTab === 'cloudflareTunnel'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Cloudflare Tunnel
                </button>
                <button
                  onClick={() => setActiveConfigTab('dockerCompose')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    activeConfigTab === 'dockerCompose'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Docker Compose
                </button>
                <button
                  onClick={() => setActiveConfigTab('bashBootstrap')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    activeConfigTab === 'bashBootstrap'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-800 text-amber-400 hover:text-amber-200'
                  }`}
                >
                  ⚡ Setup Script (Bash)
                </button>
              </div>
            </div>

            {/* Code View with Copy and Download Buttons */}
            <div className="relative p-4 bg-slate-950">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-xs text-slate-400">
                <span className="font-mono">
                  {activeConfigTab === 'caddy' && '/etc/caddy/Caddyfile'}
                  {activeConfigTab === 'nginx' && '/etc/nginx/sites-available/master-app.conf'}
                  {activeConfigTab === 'systemd' && '/etc/systemd/system/master-app.service'}
                  {activeConfigTab === 'cloudflareTunnel' && '~/.cloudflared/config.yml'}
                  {activeConfigTab === 'dockerCompose' && 'docker-compose.yml'}
                  {activeConfigTab === 'bashBootstrap' && 'setup-master-server.sh'}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => downloadFile(
                      activeConfigTab === 'caddy' ? 'Caddyfile' :
                      activeConfigTab === 'nginx' ? 'master-app.conf' :
                      activeConfigTab === 'systemd' ? 'master-app.service' :
                      activeConfigTab === 'cloudflareTunnel' ? 'config.yml' :
                      activeConfigTab === 'dockerCompose' ? 'docker-compose.yml' : 'setup-server.sh',
                      activeConfigContent
                    )}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-400" /> Download File
                  </button>
                  <button
                    onClick={() => handleCopy(activeConfigContent, activeConfigTab)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-medium cursor-pointer transition-colors"
                  >
                    {copiedKey === activeConfigTab ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-200" /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy Config
                      </>
                    )}
                  </button>
                </div>
              </div>

              <pre className="text-xs font-mono text-slate-300 overflow-x-auto p-2 leading-relaxed max-h-96">
                {activeConfigContent}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* 3. STEP-BY-STEP RUNBOOK */}
      {activeSection === 'runbook' && (
        <div className="space-y-4">
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              End-to-End Server Deployment Runbook
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Step-by-step verified execution checklist from bare-metal OS configuration to live SSL edge verification.
            </p>
          </div>

          <div className="space-y-3">
            {STEP_BY_STEP_RUNBOOK.map((step) => {
              const isExpanded = expandedSteps.includes(step.stepNumber);
              return (
                <div
                  key={step.stepNumber}
                  className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm"
                >
                  <div
                    onClick={() => toggleStep(step.stepNumber)}
                    className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs border border-emerald-500/20">
                        {step.stepNumber}
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-white">{step.title}</h4>
                        <p className="text-xs text-slate-400">{step.summary}</p>
                      </div>
                    </div>
                    <div className="text-slate-400">
                      {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="p-4 border-t border-slate-800 bg-slate-950 space-y-3 text-xs">
                      <div className="space-y-1.5">
                        <strong className="text-slate-300 uppercase tracking-wider text-[11px]">Tasks & Details:</strong>
                        <ul className="space-y-1 text-slate-400 list-disc list-inside">
                          {step.details.map((detail, dIdx) => (
                            <li key={dIdx}>{detail}</li>
                          ))}
                        </ul>
                      </div>

                      {step.codeSnippet && (
                        <div className="space-y-1 pt-2">
                          <div className="flex items-center justify-between text-slate-400 text-[11px]">
                            <span className="font-mono">Command / Configuration Snippet</span>
                            <button
                              onClick={() => handleCopy(step.codeSnippet!, `step-${step.stepNumber}`)}
                              className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer"
                            >
                              {copiedKey === `step-${step.stepNumber}` ? (
                                <><Check className="w-3 h-3" /> Copied</>
                              ) : (
                                <><Copy className="w-3 h-3" /> Copy Snippet</>
                              )}
                            </button>
                          </div>
                          <pre className="p-3 bg-slate-900 rounded-lg border border-slate-800 font-mono text-[11px] text-emerald-300 overflow-x-auto">
                            {step.codeSnippet}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. VULNERABILITY MITIGATION MATRIX */}
      {activeSection === 'vulnerabilities' && (
        <div className="space-y-4">
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              Security Vulnerability Identification & Mitigation Matrix
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Active audit of local host threats, impact analysis, and definitive hardening remediations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {VULNERABILITY_MITIGATIONS.map((vuln) => (
              <div
                key={vuln.id}
                className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700">
                      {vuln.category}
                    </span>
                    <h4 className="text-sm font-semibold text-white">{vuln.risk}</h4>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-xs font-bold w-fit ${
                    vuln.severity === 'Critical' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                    vuln.severity === 'High' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    'bg-sky-500/10 text-sky-400 border border-sky-500/20'
                  }`}>
                    {vuln.severity} Risk
                  </span>
                </div>

                <div className="text-xs space-y-2">
                  <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-slate-400">
                    <strong className="text-rose-300">Exploit Impact: </strong>
                    {vuln.consequence}
                  </div>
                  <div className="p-2.5 bg-emerald-950/30 rounded-lg border border-emerald-900/30 text-emerald-300">
                    <strong className="text-white">Mitigation Strategy: </strong>
                    {vuln.mitigation}
                  </div>
                </div>

                <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-lg border border-slate-800 font-mono text-[11px] text-slate-300">
                  <span className="truncate pr-2">{vuln.command}</span>
                  <button
                    onClick={() => handleCopy(vuln.command, vuln.id)}
                    className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer flex-shrink-0"
                  >
                    {copiedKey === vuln.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. PORT CONFLICT RESOLUTION */}
      {activeSection === 'conflicts' && (
        <div className="space-y-4">
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400" />
              Port Conflict Identification & Resolution Matrix
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Common collision vectors on local server environments and exact troubleshooting runbooks.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-800/80 text-[11px] text-slate-400 uppercase font-semibold border-b border-slate-700">
                <tr>
                  <th className="py-3 px-4 w-24">Port</th>
                  <th className="py-3 px-4 w-44">Target Service</th>
                  <th className="py-3 px-4 w-52">Common Competing Services</th>
                  <th className="py-3 px-4">Diagnostic & Resolution Command</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {PORT_CONFLICT_MATRIX.map((conflict, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-amber-400">
                      :{conflict.port}
                    </td>
                    <td className="py-3 px-4 font-semibold text-white">
                      {conflict.serviceName}
                    </td>
                    <td className="py-3 px-4 text-slate-400">
                      <div className="flex flex-wrap gap-1">
                        {conflict.commonConflicts.map((c, cIdx) => (
                          <span key={cIdx} className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300 border border-slate-700">
                            {c}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-emerald-300">
                      {conflict.resolutionStep}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 6. ISP & BOTTLENECK OPTIMIZATION */}
      {activeSection === 'bottlenecks' && (
        <div className="space-y-4">
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Gauge className="w-4 h-4 text-sky-400" />
              Network Bottleneck Analysis & ISP Optimization
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Mitigating residential bandwidth limits, bufferbloat, TCP handshakes, and asset latency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BOTTLENECK_OPTIMIZATIONS.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3 shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <h4 className="text-sm font-semibold text-white">{item.area}</h4>
                  </div>
                  <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-xs text-slate-400">
                    <strong className="text-rose-400">Bottleneck: </strong>
                    {item.bottleneck}
                  </div>
                  <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-xs text-slate-300">
                    <strong className="text-emerald-400">Optimization: </strong>
                    {item.optimization}
                  </div>
                </div>

                <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20 text-emerald-300 text-[11px] font-semibold">
                  📈 Expected Performance Gain: {item.metric}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
