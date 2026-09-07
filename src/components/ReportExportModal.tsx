import React, { useState } from 'react';
import { AUDIT_FINDINGS, FEATURE_MAPPINGS, ACTION_PLAN_STEPS, CONFIG_TEMPLATES, SECURITY_HARDENING_CHECKLIST } from '../data/auditData';
import { 
  X, 
  Copy, 
  Check, 
  Download, 
  FileText, 
  FileJson,
  CheckCircle2
} from 'lucide-react';

interface ReportExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReportExportModal: React.FC<ReportExportModalProps> = ({
  isOpen,
  onClose
}) => {
  const [exportFormat, setExportFormat] = useState<'markdown' | 'json'>('markdown');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const generateMarkdownReport = () => {
    return `# Technical Audit & Master App Consolidation Report
**Generated:** ${new Date().toISOString()}
**Role:** Principal Systems Architect & Lead Full-Stack Engineer

---

## 1. System Audit Summary

### Key Findings & Strengths
- **Modern Frontend Stack:** React 19, Tailwind CSS v4, and Vite allow deterministic client builds with low bundle footprint.
- **Server-Side API Isolation:** Gemini SDK and third-party credentials encapsulated server-side, preventing client token leaks.
- **Unified Express Runtime:** Eliminates fragmented background node processes.

### Identified Redundancies & Risks
- **Scattered Package & Config Silos:** Disparate \`package.json\` and \`tsconfig.json\` files cause version skew.
- **Direct 0.0.0.0 Port Surface:** Services exposed without reverse proxy rate limiting.
- **ISP CGNAT & Dynamic IP Bottleneck:** Standard ISP routing breaks external webhooks unless bypassed with Cloudflare Tunnels.

---

## 2. Master App Unification Roadmap

| Feature / Capability | Original App | Target Unified Path | Refactor Effort | Status |
|---|---|---|---|---|
${FEATURE_MAPPINGS.map(m => `| ${m.featureName} | ${m.originalApp} | \`${m.targetModule}\` (${m.targetPath}) | ${m.refactorEffort} | ${m.status} |`).join('\n')}

---

## 3. Local Server Deployment Blueprint

### Caddy Reverse Proxy Configuration (\`/etc/caddy/Caddyfile\`)
\`\`\`caddy
${CONFIG_TEMPLATES.caddy}
\`\`\`

### Systemd Service Daemon (\`/etc/systemd/system/master-app.service\`)
\`\`\`ini
${CONFIG_TEMPLATES.systemd}
\`\`\`

### ISP CGNAT Bypass (Cloudflare Tunnel)
\`\`\`yaml
${CONFIG_TEMPLATES.cloudflareTunnel}
\`\`\`

---

## 4. Local Environment Security Hardening Checklist

| Control ID | Category | Risk Level | Title | Verification Command |
|---|---|---|---|---|
${SECURITY_HARDENING_CHECKLIST.map(s => `| \`${s.id}\` | ${s.category} | **${s.riskLevel}** | ${s.title} | \`${s.verificationCommand}\` |`).join('\n')}

---

## 5. Action Plan & Phased Roadmap
${ACTION_PLAN_STEPS.map(s => `### ${s.phaseTitle}: ${s.title}
- **Description:** ${s.description}
- **Estimated Effort:** ${s.estimatedHours} Hours (Risk: ${s.riskLevel})
- **Deliverables:**
${s.deliverables.map(d => `  - ${d}`).join('\n')}
${s.commands ? `- **Commands:**\n\`\`\`bash\n${s.commands.join('\n')}\n\`\`\`` : ''}
`).join('\n')}
`;
  };

  const generateJsonReport = () => {
    return JSON.stringify({
      reportTitle: "Technical Audit & Master App Consolidation",
      timestamp: new Date().toISOString(),
      auditFindings: AUDIT_FINDINGS,
      featureMappings: FEATURE_MAPPINGS,
      securityHardeningChecklist: SECURITY_HARDENING_CHECKLIST,
      actionPlanSteps: ACTION_PLAN_STEPS,
      configTemplates: CONFIG_TEMPLATES
    }, null, 2);
  };

  const reportContent = exportFormat === 'markdown' ? generateMarkdownReport() : generateJsonReport();

  const handleCopy = () => {
    navigator.clipboard.writeText(reportContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([reportContent], { type: exportFormat === 'markdown' ? 'text/markdown' : 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `technical_audit_blueprint_${Date.now()}.${exportFormat === 'markdown' ? 'md' : 'json'}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white">Export Complete Architecture Audit Report</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Controls Bar */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setExportFormat('markdown')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                exportFormat === 'markdown'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> Markdown (.md)
            </button>
            <button
              onClick={() => setExportFormat('json')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                exportFormat === 'json'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <FileJson className="w-3.5 h-3.5" /> JSON Data (.json)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" /> Copy to Clipboard
                </>
              )}
            </button>

            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" /> Download File
            </button>
          </div>
        </div>

        {/* Content Viewer */}
        <div className="flex-1 overflow-y-auto p-4 bg-slate-950/80">
          <pre className="text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
            {reportContent}
          </pre>
        </div>
      </div>
    </div>
  );
};
