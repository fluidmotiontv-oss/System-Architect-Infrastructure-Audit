export type TabType = 'audit' | 'roadmap' | 'deployment' | 'actionplan' | 'simulator';

export interface AuditFinding {
  id: string;
  category: 'architecture' | 'security' | 'network' | 'dependencies' | 'performance';
  severity: 'critical' | 'warning' | 'info' | 'success';
  title: string;
  description: string;
  impact: string;
  recommendation: string;
  affectedComponents: string[];
}

export interface FeatureMapping {
  id: string;
  featureName: string;
  originalApp: string;
  targetModule: string;
  targetPath: string;
  sharedDependencies: string[];
  refactorEffort: 'Low' | 'Medium' | 'High';
  status: 'pending' | 'in-progress' | 'completed';
  notes: string;
}

export interface NetworkConfigBlueprint {
  serviceName: string;
  internalPort: number;
  externalPort: number;
  protocol: 'HTTP' | 'HTTPS' | 'TCP' | 'WSS';
  routePath: string;
  authRequired: boolean;
  reverseProxyTarget: string;
  notes: string;
}

export interface ActionPlanStep {
  id: string;
  phase: number;
  phaseTitle: string;
  title: string;
  description: string;
  deliverables: string[];
  commands?: string[];
  riskLevel: 'Low' | 'Medium' | 'High';
  estimatedHours: number;
  completed: boolean;
}

export interface SecurityHardeningItem {
  id: string;
  category: 'firewall' | 'ssh' | 'secrets' | 'system';
  title: string;
  description: string;
  riskLevel: 'Critical' | 'High' | 'Medium';
  whyItMatters: string;
  verificationCommand: string;
  remediationCommand: string;
  configSnippet?: string;
  configPath?: string;
  completed?: boolean;
}
