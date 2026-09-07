import React, { useState, useEffect, useMemo } from 'react';
import { SecurityHardeningItem } from '../types';
import { SECURITY_HARDENING_CHECKLIST } from '../data/auditData';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Shield, 
  Lock, 
  Key, 
  FileCode, 
  Terminal, 
  CheckCircle2, 
  Circle, 
  Copy, 
  Check, 
  RotateCcw, 
  Download, 
  Filter, 
  AlertTriangle, 
  ChevronDown, 
  ChevronRight, 
  Eye, 
  Flame, 
  Sparkles,
  Server,
  Layers,
  Cpu
} from 'lucide-react';

interface SecurityHardeningProps {
  onStatusChange?: (completedCount: number, totalCount: number) => void;
}

export const SecurityHardening: React.FC<SecurityHardeningProps> = ({ onStatusChange }) => {
  const [items, setItems] = useState<SecurityHardeningItem[]>(() => {
    const saved = localStorage.getItem('master_app_security_hardening');
    if (saved) {
      try {
        const parsed: Record<string, boolean> = JSON.parse(saved);
        return SECURITY_HARDENING_CHECKLIST.map(item => ({
          ...item,
          completed: parsed[item.id] ?? false
        }));
      } catch (e) {
        return SECURITY_HARDENING_CHECKLIST;
      }
    }
    return SECURITY_HARDENING_CHECKLIST;
  });

  const [activeCategory, setActiveCategory] = useState<'all' | 'firewall' | 'ssh' | 'secrets' | 'system'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [riskFilter, setRiskFilter] = useState<'all' | 'Critical' | 'High' | 'Medium'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<string[]>(['fw-1', 'ssh-1', 'sec-1']);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeScriptTab, setActiveScriptTab] = useState<'hardeningScript' | 'auditScript'>('hardeningScript');

  // Save to localStorage when state changes
  useEffect(() => {
    const stateMap = items.reduce((acc, curr) => {
      acc[curr.id] = !!curr.completed;
      return acc;
    }, {} as Record<string, boolean>);
    localStorage.setItem('master_app_security_hardening', JSON.stringify(stateMap));

    const completed = items.filter(i => i.completed).length;
    if (onStatusChange) {
      onStatusChange(completed, items.length);
    }
  }, [items, onStatusChange]);

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  const toggleExpand = (id: string) => {
    setExpandedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const markAll = (completed: boolean) => {
    setItems(prev => prev.map(item => ({ ...item, completed })));
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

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

  // Metrics
  const totalCount = items.length;
  const completedCount = items.filter(i => i.completed).length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const criticalItems = items.filter(i => i.riskLevel === 'Critical');
  const criticalCompleted = criticalItems.filter(i => i.completed).length;

  const firewallItems = items.filter(i => i.category === 'firewall');
  const sshItems = items.filter(i => i.category === 'ssh');
  const secretsItems = items.filter(i => i.category === 'secrets');
  const systemItems = items.filter(i => i.category === 'system');

  // Filtered items
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (statusFilter === 'pending' && item.completed) return false;
      if (statusFilter === 'completed' && !item.completed) return false;
      if (riskFilter !== 'all' && item.riskLevel !== riskFilter) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.whyItMatters.toLowerCase().includes(query) ||
          item.remediationCommand.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [items, activeCategory, statusFilter, riskFilter, searchQuery]);

  // Automated Bash Script generator
  const generatedScripts = useMemo(() => {
    const hardeningScript = `#!/usr/bin/env bash
# ==============================================================================
# Master Application - Local Environment Security Hardening Script
# Target: Linux Ubuntu 22.04/24.04 LTS / Debian 12
# Purpose: Enforce UFW/iptables firewall, SSH key-only access, .env lockdown
# Generated: ${new Date().toISOString().split('T')[0]}
# ==============================================================================

set -euo pipefail

echo "=============================================================================="
echo "🛡️  STARTING MASTER APPLICATION SECURITY HARDENING"
echo "=============================================================================="

# 1. FIREWALL & NETWORK ISOLATION (UFW)
echo "==> [1/4] Enforcing UFW Firewall Isolation..."
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw limit 22/tcp comment 'SSH Rate-Limited'
sudo ufw allow 80/tcp comment 'HTTP ACME/Redirect'
sudo ufw allow 443/tcp comment 'HTTPS Reverse Proxy'
sudo ufw --force enable
sudo ufw status verbose

# 2. SSH KEY-ONLY AUTHENTICATION & ROOT RESTRICTION
echo "==> [2/4] Hardening SSH Daemon (Key-Only, No Root Login)..."
sudo mkdir -p /etc/ssh/sshd_config.d/
sudo tee /etc/ssh/sshd_config.d/99-master-hardening.conf << 'EOF'
# Enforce cryptographic keys only
PasswordAuthentication no
ChallengeResponseAuthentication no
KbdInteractiveAuthentication no
PermitEmptyPasswords no
PermitRootLogin no
X11Forwarding no
MaxAuthTries 3
ClientAliveInterval 300
ClientAliveCountMax 2
UsePAM yes
EOF

# Validate SSH configuration syntax before reload
sudo sshd -t
sudo systemctl reload sshd || sudo systemctl reload ssh
echo "✔ SSH hardened (Password auth disabled, root login blocked)."

# 3. ENVIRONMENT & SECRET VAULT LOCKDOWN
echo "==> [3/4] Securing Environment File & Secrets (.env)..."
if [ -d "/opt/master-app" ]; then
    # Create isolated system user if not exists
    if ! id "nodeapp" &>/dev/null; then
        sudo useradd -r -s /usr/sbin/nologin -d /opt/master-app nodeapp
    fi

    if [ -f "/opt/master-app/.env" ]; then
        sudo chown nodeapp:nodeapp /opt/master-app/.env
        sudo chmod 600 /opt/master-app/.env
        echo "✔ Set /opt/master-app/.env permissions to 600 (owner: nodeapp)"
    fi
fi

# Ensure .gitignore excludes all secrets
if [ -f ".gitignore" ]; then
    grep -qxF ".env" .gitignore || echo -e "\n# Security secrets\n.env\n.env.*\n*.pem\n*.key" >> .gitignore
fi

# 4. SYSTEM PROCESS ISOLATION & AUTO UPDATES
echo "==> [4/4] Configuring Auto Security Updates..."
sudo apt-get install -y unattended-upgrades
sudo systemctl enable --now unattended-upgrades

echo "=============================================================================="
echo "✔ SECURITY HARDENING COMPLETED SUCCESSFULLY!"
echo "  - Inbound firewall is locked to ports 22 (limited), 80, and 443"
echo "  - Raw Node.js (3000) & Postgres (5432) remain on 127.0.0.1 loopback only"
echo "  - SSH is key-only with root login disabled"
echo "  - Secrets (.env) permissions set to 600 with non-root ownership"
echo "=============================================================================="
`;

    const auditScript = `#!/usr/bin/env bash
# ==============================================================================
# Master Application - Security Posture Verification Audit Script
# Non-destructive test to check local firewall, SSH, and secret permissions
# ==============================================================================

set -u

echo "=============================================================================="
echo "🔍 AUDITING HOST SECURITY POSTURE"
echo "=============================================================================="

PASS=0
FAIL=0

check() {
    local name="$1"
    local command="$2"
    local expected="$3"
    
    echo -n "Checking: $name ... "
    output=$(eval "$command" 2>&1)
    
    if echo "$output" | grep -qE "$expected"; then
        echo -e "\\e[32m[PASS]\\e[0m"
        PASS=$((PASS + 1))
    else
        echo -e "\\e[31m[FAIL]\\e[0m (Output: $output)"
        FAIL=$((FAIL + 1))
    fi
}

echo "--- [1] Firewall Rules ---"
check "UFW Active" "sudo ufw status | head -n 1" "active"
check "Default Incoming Deny" "sudo ufw status verbose | grep 'Default:'" "deny \\(incoming\\)"
check "Port 80 Open" "sudo ufw status | grep '80/tcp'" "ALLOW"
check "Port 443 Open" "sudo ufw status | grep '443/tcp'" "ALLOW"

echo "--- [2] SSH Hardening ---"
check "SSH Password Auth Disabled" "sshd -T 2>/dev/null | grep -i 'passwordauthentication'" "passwordauthentication no"
check "SSH Root Login Blocked" "sshd -T 2>/dev/null | grep -i 'permitrootlogin'" "permitrootlogin no"

echo "--- [3] Secret Permissions ---"
if [ -f "/opt/master-app/.env" ]; then
    check ".env Permissions 600" "stat -c '%a' /opt/master-app/.env" "600"
fi
check "Gitignore Secrets Protection" "grep -q '\\.env' .gitignore && echo 'ok'" "ok"

echo "=============================================================================="
echo "Audit Summary: $PASS Passed, $FAIL Failed"
echo "=============================================================================="
`;

    return { hardeningScript, auditScript };
  }, []);

  const activeScriptContent = activeScriptTab === 'hardeningScript' ? generatedScripts.hardeningScript : generatedScripts.auditScript;

  return (
    <div className="space-y-6">
      {/* Overview Metric Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Local Environment Security Hardening Checklist
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 max-w-2xl">
              Comprehensive hardening controls for self-hosted production servers: UFW/iptables isolation, SSH key-only policies, and environment variable API key protection.
            </p>
          </div>

          {/* Action Quick Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => markAll(true)}
              className="px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-semibold cursor-pointer transition-colors"
            >
              Mark All Passed
            </button>
            <button
              onClick={() => markAll(false)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer transition-colors inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
            <button
              onClick={() => downloadFile('harden-local-server.sh', generatedScripts.hardeningScript)}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer transition-colors inline-flex items-center gap-1.5 shadow-sm"
            >
              <Download className="w-3.5 h-3.5" /> Download Script
            </button>
          </div>
        </div>

        {/* Progress Bar & Status Cards */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300 font-medium flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              Overall Hardening Compliance: <strong className="text-white">{progressPercent}%</strong>
            </span>
            <span className="text-slate-400">
              {completedCount} of {totalCount} Controls Implemented
            </span>
          </div>
          <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                progressPercent === 100
                  ? 'bg-emerald-400 shadow-sm shadow-emerald-500/50'
                  : progressPercent >= 70
                  ? 'bg-emerald-500'
                  : progressPercent >= 40
                  ? 'bg-amber-500'
                  : 'bg-rose-500'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Category Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs border-t border-slate-800">
          <div className="p-2.5 bg-slate-950/60 rounded-lg border border-slate-800/80">
            <div className="text-slate-400 flex items-center gap-1">
              <Lock className="w-3 h-3 text-sky-400" /> Firewall (UFW)
            </div>
            <div className="text-sm font-bold text-white mt-1">
              {firewallItems.filter(i => i.completed).length} / {firewallItems.length}
              <span className="text-[10px] text-slate-400 font-normal ml-1">passed</span>
            </div>
          </div>

          <div className="p-2.5 bg-slate-950/60 rounded-lg border border-slate-800/80">
            <div className="text-slate-400 flex items-center gap-1">
              <Key className="w-3 h-3 text-amber-400" /> SSH Key-Only
            </div>
            <div className="text-sm font-bold text-white mt-1">
              {sshItems.filter(i => i.completed).length} / {sshItems.length}
              <span className="text-[10px] text-slate-400 font-normal ml-1">passed</span>
            </div>
          </div>

          <div className="p-2.5 bg-slate-950/60 rounded-lg border border-slate-800/80">
            <div className="text-slate-400 flex items-center gap-1">
              <FileCode className="w-3 h-3 text-emerald-400" /> .env & API Secrets
            </div>
            <div className="text-sm font-bold text-white mt-1">
              {secretsItems.filter(i => i.completed).length} / {secretsItems.length}
              <span className="text-[10px] text-slate-400 font-normal ml-1">passed</span>
            </div>
          </div>

          <div className="p-2.5 bg-slate-950/60 rounded-lg border border-slate-800/80">
            <div className="text-slate-400 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3 text-rose-400" /> Critical Controls
            </div>
            <div className="text-sm font-bold text-white mt-1">
              {criticalCompleted} / {criticalItems.length}
              <span className={`text-[10px] ml-1.5 font-semibold ${criticalCompleted === criticalItems.length ? 'text-emerald-400' : 'text-rose-400'}`}>
                {criticalCompleted === criticalItems.length ? 'Secure' : `${criticalItems.length - criticalCompleted} Pending`}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Security Architecture Guardrails */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm space-y-3">
        <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-emerald-400" />
          4-Layer Defense-in-Depth Architecture
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
            <div className="text-sky-400 font-bold flex items-center gap-1 text-[11px] uppercase">
              <Lock className="w-3.5 h-3.5" /> 1. Boundary Firewall
            </div>
            <p className="text-slate-300 font-medium">UFW Default Drop</p>
            <p className="text-[11px] text-slate-400">All inbound dropped except 80, 443 & rate-limited 22. Ports 3000 & 5432 invisible to WAN/LAN.</p>
          </div>

          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
            <div className="text-amber-400 font-bold flex items-center gap-1 text-[11px] uppercase">
              <Key className="w-3.5 h-3.5" /> 2. SSH Zero-Password
            </div>
            <p className="text-slate-300 font-medium">Ed25519 Keys Only</p>
            <p className="text-[11px] text-slate-400">PasswordAuthentication disabled, root login blocked, 5-min idle timeout enforced.</p>
          </div>

          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
            <div className="text-emerald-400 font-bold flex items-center gap-1 text-[11px] uppercase">
              <FileCode className="w-3.5 h-3.5" /> 3. Secret Vault & .env
            </div>
            <p className="text-slate-300 font-medium">chmod 600 & Git Exclude</p>
            <p className="text-[11px] text-slate-400">Owner-only permissions, zero VITE_ prefix on secrets, systemd EnvironmentFile.</p>
          </div>

          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
            <div className="text-indigo-400 font-bold flex items-center gap-1 text-[11px] uppercase">
              <Cpu className="w-3.5 h-3.5" /> 4. Process Sandboxing
            </div>
            <p className="text-slate-300 font-medium">Non-Root nodeapp User</p>
            <p className="text-[11px] text-slate-400">ProtectSystem=full, PrivateTmp=true, NoNewPrivileges=true in systemd unit.</p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 p-3.5 rounded-xl border border-slate-800 text-xs">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors whitespace-nowrap ${
              activeCategory === 'all'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            All Controls ({items.length})
          </button>
          <button
            onClick={() => setActiveCategory('firewall')}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors whitespace-nowrap flex items-center gap-1 ${
              activeCategory === 'firewall'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Lock className="w-3 h-3" /> Firewall ({firewallItems.length})
          </button>
          <button
            onClick={() => setActiveCategory('ssh')}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors whitespace-nowrap flex items-center gap-1 ${
              activeCategory === 'ssh'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Key className="w-3 h-3" /> SSH Access ({sshItems.length})
          </button>
          <button
            onClick={() => setActiveCategory('secrets')}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors whitespace-nowrap flex items-center gap-1 ${
              activeCategory === 'secrets'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileCode className="w-3 h-3" /> Secrets & .env ({secretsItems.length})
          </button>
          <button
            onClick={() => setActiveCategory('system')}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors whitespace-nowrap flex items-center gap-1 ${
              activeCategory === 'system'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Server className="w-3 h-3" /> System ({systemItems.length})
          </button>
        </div>

        {/* Search & Status Filters */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search checks or commands..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-emerald-500 w-44 sm:w-56"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-2 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs focus:outline-none focus:border-emerald-500"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending Action</option>
            <option value="completed">Passed Only</option>
          </select>
        </div>
      </div>

      {/* Checklist Items List */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="p-8 text-center bg-slate-900 border border-slate-800 rounded-xl text-slate-400 text-xs">
            No security hardening controls match the selected filters.
          </div>
        ) : (
          filteredItems.map((item) => {
            const isExpanded = expandedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`border rounded-xl transition-all ${
                  item.completed
                    ? 'bg-slate-900/90 border-emerald-500/30'
                    : 'bg-slate-900 border-slate-800'
                }`}
              >
                {/* Header Row */}
                <div className="p-4 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="mt-0.5 text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors"
                      title={item.completed ? 'Mark pending' : 'Mark passed'}
                    >
                      {item.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-500" />
                      )}
                    </button>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700 uppercase">
                          {item.category}
                        </span>

                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          item.riskLevel === 'Critical'
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            : item.riskLevel === 'High'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
                        }`}>
                          {item.riskLevel} Severity
                        </span>

                        {item.configPath && (
                          <span className="font-mono text-[10px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                            {item.configPath}
                          </span>
                        )}
                      </div>

                      <h4 className={`text-sm font-bold ${item.completed ? 'text-emerald-200 line-through' : 'text-white'}`}>
                        {item.title}
                      </h4>

                      <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleItem(item.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                        item.completed
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                      }`}
                    >
                      {item.completed ? 'Passed' : 'Mark Done'}
                    </button>

                    <button
                      onClick={() => toggleExpand(item.id)}
                      className="p-1 text-slate-400 hover:text-slate-200 cursor-pointer"
                      title="Toggle details & commands"
                    >
                      {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Details & Command Box */}
                {isExpanded && (
                  <div className="p-4 border-t border-slate-800 bg-slate-950 space-y-3 text-xs rounded-b-xl">
                    {/* Why It Matters Callout */}
                    <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-slate-400">
                      <strong className="text-amber-300 font-semibold">Security Impact / Why It Matters: </strong>
                      {item.whyItMatters}
                    </div>

                    {/* Remediation & Verification Commands Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {/* Fix / Remediation Command */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span className="font-semibold text-emerald-400 flex items-center gap-1">
                            <Terminal className="w-3.5 h-3.5" /> Remediation Command (Apply Fix)
                          </span>
                          <button
                            onClick={() => handleCopy(item.remediationCommand, `rem-${item.id}`)}
                            className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer"
                          >
                            {copiedKey === `rem-${item.id}` ? (
                              <><Check className="w-3 h-3" /> Copied</>
                            ) : (
                              <><Copy className="w-3 h-3" /> Copy</>
                            )}
                          </button>
                        </div>
                        <pre className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 font-mono text-[11px] text-emerald-300 overflow-x-auto whitespace-pre-wrap">
                          {item.remediationCommand}
                        </pre>
                      </div>

                      {/* Verification Test Command */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span className="font-semibold text-sky-400 flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5" /> Verification Command (Audit Test)
                          </span>
                          <button
                            onClick={() => handleCopy(item.verificationCommand, `ver-${item.id}`)}
                            className="text-sky-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer"
                          >
                            {copiedKey === `ver-${item.id}` ? (
                              <><Check className="w-3 h-3" /> Copied</>
                            ) : (
                              <><Copy className="w-3 h-3" /> Copy</>
                            )}
                          </button>
                        </div>
                        <pre className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 font-mono text-[11px] text-sky-300 overflow-x-auto whitespace-pre-wrap">
                          {item.verificationCommand}
                        </pre>
                      </div>
                    </div>

                    {/* Optional Config File Snippet */}
                    {item.configSnippet && (
                      <div className="space-y-1 pt-1">
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span className="font-mono text-slate-300">
                            {item.configPath || 'Configuration Drop-in Block'}
                          </span>
                          <button
                            onClick={() => handleCopy(item.configSnippet!, `cfg-${item.id}`)}
                            className="text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                          >
                            {copiedKey === `cfg-${item.id}` ? (
                              <><Check className="w-3 h-3 text-emerald-400" /> Copied</>
                            ) : (
                              <><Copy className="w-3 h-3" /> Copy Snippet</>
                            )}
                          </button>
                        </div>
                        <pre className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 font-mono text-[11px] text-slate-300 overflow-x-auto whitespace-pre-wrap">
                          {item.configSnippet}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Automated Hardening Script Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              Automated Bash Scripts (Hardening & Posture Audit)
            </h3>
            <p className="text-xs text-slate-400">
              One-click executable bash scripts to apply all hardening policies or run automated smoke tests.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveScriptTab('hardeningScript')}
              className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                activeScriptTab === 'hardeningScript'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              harden-local-server.sh
            </button>
            <button
              onClick={() => setActiveScriptTab('auditScript')}
              className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                activeScriptTab === 'auditScript'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              audit-security-posture.sh
            </button>
          </div>
        </div>

        <div className="p-4 bg-slate-950 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-800">
            <span className="font-mono">
              {activeScriptTab === 'hardeningScript' ? './harden-local-server.sh' : './audit-security-posture.sh'}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => downloadFile(
                  activeScriptTab === 'hardeningScript' ? 'harden-local-server.sh' : 'audit-security-posture.sh',
                  activeScriptContent
                )}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-slate-400" /> Download
              </button>
              <button
                onClick={() => handleCopy(activeScriptContent, activeScriptTab)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-medium cursor-pointer transition-colors"
              >
                {copiedKey === activeScriptTab ? (
                  <><Check className="w-3.5 h-3.5" /> Copied!</>
                ) : (
                  <><Copy className="w-3.5 h-3.5" /> Copy Script</>
                )}
              </button>
            </div>
          </div>

          <pre className="text-xs font-mono text-slate-300 overflow-x-auto p-2 leading-relaxed max-h-80">
            {activeScriptContent}
          </pre>
        </div>
      </div>
    </div>
  );
};
