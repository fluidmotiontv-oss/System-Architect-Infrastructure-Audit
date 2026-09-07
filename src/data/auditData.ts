import { AuditFinding, FeatureMapping, NetworkConfigBlueprint, ActionPlanStep, SecurityHardeningItem } from '../types';

export const AUDIT_FINDINGS: AuditFinding[] = [
  {
    id: 'f-1',
    category: 'architecture',
    severity: 'critical',
    title: 'Dispersed App Silos & Redundant State Stores',
    description: 'Multiple standalone micro-applications operate separate frontend builds, divergent state containers, and inconsistent routing trees.',
    impact: 'Fragmented user experience, 4x memory overhead in local server environments, and multiplied deployment friction.',
    recommendation: 'Adopt a Modular Monolith with Turbo/Vite workspace packages and unified TypeScript schema validation.',
    affectedComponents: ['Frontend Apps', 'State Stores', 'Routing Engines']
  },
  {
    id: 'f-2',
    category: 'security',
    severity: 'critical',
    title: 'Exposed Plaintext Environment Secrets & Port Surface',
    description: 'Local services lack centralized secret vaults; ports 3000-8080 are bound directly to 0.0.0.0 without TLS termination or reverse proxy rate limiting.',
    impact: 'Direct port exposure to LAN/WAN with risks of CORS leaks, unauthenticated internal endpoints, and ISP packet sniffing.',
    recommendation: 'Implement Caddy/Nginx reverse proxy with automated Let\'s Encrypt TLS, HSTS headers, and loopback (127.0.0.1) internal bindings.',
    affectedComponents: ['Express API', 'Local Server Ports', '.env Configs']
  },
  {
    id: 'f-3',
    category: 'network',
    severity: 'warning',
    title: 'ISP CGNAT & Dynamic IP Routing Bottlenecks',
    description: 'Standard residential/small business ISPs utilize Carrier-Grade NAT (CGNAT) and ephemeral public IPs, breaking external webhooks and remote access.',
    impact: 'Inability to reliably self-host public endpoints or receive asynchronous webhook callbacks from external APIs.',
    recommendation: 'Deploy Cloudflare Zero Trust Tunnels (cloudflared) or WireGuard VPN relay, bypassing ISP port blocking and CGNAT cleanly.',
    affectedComponents: ['ISP Router', 'Port 80/443 Forwarding', 'DDNS Clients']
  },
  {
    id: 'f-4',
    category: 'dependencies',
    severity: 'warning',
    title: 'Divergent Package Versions & Duplicated Node Modules',
    description: 'Discrepancies in core libraries across apps (e.g., conflicting React 18/19, Tailwind v3/v4, divergent Express/Cors middleware).',
    impact: 'Bundle bloat, build collision errors during bundling, and cache invalidation thrashing.',
    recommendation: 'Standardize on React 19, Tailwind CSS v4, Lucide icons, and unified server runtime in a single package.json or pnpm workspace.',
    affectedComponents: ['package.json', 'node_modules', 'Build Pipeline']
  },
  {
    id: 'f-5',
    category: 'performance',
    severity: 'info',
    title: 'Uncached Asset Pipeline & Monolithic Bundle Sizes',
    description: 'Static assets and client JavaScript chunks lack gzip/brotli pre-compression and Cache-Control headers on the local server.',
    impact: 'High initial load latencies on LAN clients and mobile devices.',
    recommendation: 'Configure Vite build chunk splitting and reverse proxy static asset caching with 1-year immutable caching for hashed assets.',
    affectedComponents: ['Vite Build Config', 'Static Asset Middleware']
  }
];

export const FEATURE_MAPPINGS: FeatureMapping[] = [
  {
    id: 'fm-1',
    featureName: 'AI Intelligence & LLM Service Engine',
    originalApp: 'Standalone AI Playground',
    targetModule: 'packages/server/src/services/ai',
    targetPath: '/api/v1/ai/*',
    sharedDependencies: ['@google/genai', 'dotenv'],
    refactorEffort: 'Low',
    status: 'completed',
    notes: 'Secure server-side proxy keeping Gemini API keys hidden from client browsers.'
  },
  {
    id: 'fm-2',
    featureName: 'Centralized User Auth & Session Gateway',
    originalApp: 'Legacy Auth Microservice',
    targetModule: 'packages/server/src/middleware/auth',
    targetPath: '/api/v1/auth/*',
    sharedDependencies: ['jsonwebtoken', 'cookie-parser', 'bcryptjs'],
    refactorEffort: 'Medium',
    status: 'in-progress',
    notes: 'Unified JWT cookie-based session manager with role-based access control (RBAC).'
  },
  {
    id: 'fm-3',
    featureName: 'Interactive Analytics & Dashboard Hub',
    originalApp: 'Metrics App & Telemetry Viewer',
    targetModule: 'packages/client/src/modules/analytics',
    targetPath: '/dashboard/analytics',
    sharedDependencies: ['recharts', 'lucide-react', 'motion'],
    refactorEffort: 'Low',
    status: 'completed',
    notes: 'Consolidated into unified layout with responsive grid and dark/light contrast styling.'
  },
  {
    id: 'fm-4',
    featureName: 'System Health & Port Monitor',
    originalApp: 'DevOps Tooling Script',
    targetModule: 'packages/server/src/services/system',
    targetPath: '/api/v1/system/health',
    sharedDependencies: ['systeminformation', 'express'],
    refactorEffort: 'Low',
    status: 'completed',
    notes: 'Real-time CPU, RAM, disk, and local port binding telemetry with SSE/WebSocket updates.'
  },
  {
    id: 'fm-5',
    featureName: 'Shared UI Design System & Component Library',
    originalApp: 'Scattered UI Elements across 3 apps',
    targetModule: 'packages/ui/src/components',
    targetPath: '/src/components/common/*',
    sharedDependencies: ['lucide-react', 'tailwindcss'],
    refactorEffort: 'Medium',
    status: 'in-progress',
    notes: 'Standardized buttons, modals, input cards, tables, and notification badges.'
  },
  {
    id: 'fm-6',
    featureName: 'Durable Local Database & Cache Engine',
    originalApp: 'Independent SQLite & File Stores',
    targetModule: 'packages/server/src/db',
    targetPath: '/data/master.db',
    sharedDependencies: ['better-sqlite3', 'drizzle-orm'],
    refactorEffort: 'High',
    status: 'pending',
    notes: 'Consolidate file writes into a single ACID-compliant transactional local database.'
  }
];

export const NETWORK_BLUEPRINTS: NetworkConfigBlueprint[] = [
  {
    serviceName: 'Master Web Dashboard (SPA)',
    internalPort: 3000,
    externalPort: 443,
    protocol: 'HTTPS',
    routePath: '/',
    authRequired: false,
    reverseProxyTarget: 'http://127.0.0.1:3000',
    notes: 'Entry-point SPA served with SPA fallback and Brotli compression.'
  },
  {
    serviceName: 'Unified API Gateway',
    internalPort: 3000,
    externalPort: 443,
    protocol: 'HTTPS',
    routePath: '/api/v1/*',
    authRequired: true,
    reverseProxyTarget: 'http://127.0.0.1:3000/api/v1',
    notes: 'Rate-limited API gateway handling AI, Auth, System Metrics, and Data.'
  },
  {
    serviceName: 'Live WebSocket / Event Stream',
    internalPort: 3000,
    externalPort: 443,
    protocol: 'WSS',
    routePath: '/ws',
    authRequired: true,
    reverseProxyTarget: 'http://127.0.0.1:3000/ws',
    notes: 'Upgrade connection headers for real-time telemetry and task updates.'
  },
  {
    serviceName: 'Cloudflare Zero Trust Tunnel',
    internalPort: 8080,
    externalPort: 443,
    protocol: 'HTTPS',
    routePath: 'tunnel.yourdomain.com',
    authRequired: true,
    reverseProxyTarget: 'http://localhost:3000',
    notes: 'Bypasses ISP CGNAT without opening router ports to public internet.'
  },
  {
    serviceName: 'Local Database Management (Adminer/Studio)',
    internalPort: 8080,
    externalPort: 8443,
    protocol: 'HTTPS',
    routePath: '/db-admin',
    authRequired: true,
    reverseProxyTarget: 'http://127.0.0.1:8080',
    notes: 'Restricted strictly to LAN IP subnet (192.168.1.0/24).'
  }
];

export const ACTION_PLAN_STEPS: ActionPlanStep[] = [
  {
    id: 's-1',
    phase: 1,
    phaseTitle: 'Phase 1: Discovery, Audit & Monorepo Scaffold',
    title: 'Establish Unified Project Root & Dependency Lockfile',
    description: 'Unify package.json configurations into a consolidated project workspace, eliminating version drift and redundant build tools.',
    deliverables: [
      'Standardized package.json with unified React 19, Tailwind v4, Express 4/5, and tsx',
      'Clean tsconfig.json with module resolution and strict path aliases (@/*)',
      'Baseline .env.example with secret isolation schema'
    ],
    commands: [
      'npm install',
      'npm run lint'
    ],
    riskLevel: 'Low',
    estimatedHours: 4,
    completed: true
  },
  {
    id: 's-2',
    phase: 2,
    phaseTitle: 'Phase 2: Master Backend Gateway & Security Hardening',
    title: 'Build Single-Entry Express API Gateway with Service Modules',
    description: 'Implement server.ts combining Vite middleware in dev, static serving in prod, and modular route dispatchers under /api/v1.',
    deliverables: [
      'Multi-service API router (/api/v1/ai, /api/v1/health, /api/v1/system, /api/v1/data)',
      'Centralized CORS, rate limiting, and request logging middleware',
      'Secure server-side Gemini SDK initialization with fallback graceful handling'
    ],
    commands: [
      'npm run build',
      'node dist/server.cjs'
    ],
    riskLevel: 'Medium',
    estimatedHours: 8,
    completed: true
  },
  {
    id: 's-3',
    phase: 3,
    phaseTitle: 'Phase 3: Frontend Module Consolidation & Design System',
    title: 'Merge Disparate UI Screens into Unified Master Dashboard',
    description: 'Port individual app views into clean modular tabs/views sharing a cohesive Tailwind design system, global theme, and state engine.',
    deliverables: [
      'Master App Shell with responsive sidebar navigation and tab switching',
      'Consolidated common component library (buttons, badges, metric cards, modals)',
      'Unified client state store with persistent local synchronization'
    ],
    commands: [
      'npm run dev'
    ],
    riskLevel: 'Medium',
    estimatedHours: 12,
    completed: true
  },
  {
    id: 's-4',
    phase: 4,
    phaseTitle: 'Phase 4: Local Server & ISP Deployment Production Setup',
    title: 'Configure Reverse Proxy, Cloudflare Tunnel & Systemd Daemons',
    description: 'Deploy Caddy/Nginx reverse proxy, establish automatic TLS certificates, configure systemd watchdog services, and bypass ISP CGNAT.',
    deliverables: [
      'Production Caddyfile / Nginx configuration with TLS and security headers',
      'Systemd service unit (master-app.service) with automatic crash restart',
      'Cloudflare Tunnel config (cloudflared) for secure remote access without port forwarding',
      'UFW firewall rules restricting all internal ports to 127.0.0.1'
    ],
    commands: [
      'sudo ufw default deny incoming',
      'sudo ufw allow 22/tcp',
      'sudo ufw allow 80/tcp',
      'sudo ufw allow 443/tcp',
      'sudo systemctl enable --now master-app.service',
      'sudo caddy start --config ./Caddyfile'
    ],
    riskLevel: 'High',
    estimatedHours: 6,
    completed: false
  }
];

export const CONFIG_TEMPLATES = {
  caddy: `# /etc/caddy/Caddyfile - Production Reverse Proxy
yourdomain.com, app.local {
    # Automatic Let's Encrypt / ZeroSSL TLS Certificate
    tls admin@yourdomain.com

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
        reverse_proxy 127.0.0.1:3000 {
            header_up X-Real-IP {remote_host}
            header_up X-Forwarded-Proto {scheme}
        }
    }

    # WebSocket Upgrade
    handle /ws* {
        reverse_proxy 127.0.0.1:3000
    }

    # Master SPA Frontend
    handle {
        reverse_proxy 127.0.0.1:3000
    }

    # Gzip & Zstandard Compression
    encode zstd gzip
    
    # Access Logging
    log {
        output file /var/log/caddy/access.log {
            roll_size 10MB
            roll_keep 10
        }
    }
}`,

  nginx: `# /etc/nginx/sites-available/master-app.conf
upstream master_backend {
    server 127.0.0.1:3000;
    keepalive 32;
}

server {
    listen 80;
    server_name yourdomain.com app.local;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com app.local;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Strict-Transport-Security "max-age=31536000" always;

    # Rate Limiting Zone
    limit_req_zone $binary_remote_addr zone=api_limit:10m rate=15r/s;

    location /api/ {
        limit_req zone=api_limit burst=30 nodelay;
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
}`,

  dockerCompose: `# docker-compose.yml - Master App & Local Infrastructure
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
      - PORT=3000
      - GEMINI_API_KEY=\${GEMINI_API_KEY}
    networks:
      - app-network
    expose:
      - "3000"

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
  caddy_config:`,

  systemd: `# /etc/systemd/system/master-app.service
[Unit]
Description=Master Unified Node.js Application
After=network.target

[Service]
Type=simple
User=nodeapp
WorkingDirectory=/opt/master-app
ExecStart=/usr/bin/node dist/server.cjs
Restart=always
RestartSec=5
Environment=NODE_ENV=production
Environment=PORT=3000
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
WantedBy=multi-user.target`,

  cloudflareTunnel: `# ~/.cloudflared/config.yml
tunnel: your-tunnel-id-here
credentials-file: /etc/cloudflared/cert.json

ingress:
  # Route public domain securely to local Caddy reverse proxy
  - hostname: app.yourdomain.com
    service: https://127.0.0.1:443
    originRequest:
      noTLSVerify: true
  
  # Catch-all rule (required)
  - service: http_status:404`
};

export const VULNERABILITY_MITIGATIONS = [
  {
    id: 'vuln-1',
    category: 'Network Security',
    risk: 'Direct Public Port Exposure (0.0.0.0 Binding)',
    severity: 'High',
    consequence: 'Bypasses reverse proxy authentication, leaves unencrypted HTTP traffic open to LAN packet inspection, and exposes internal debug endpoints.',
    mitigation: 'Bind Node.js / Express strictly to 127.0.0.1 (loopback interface). Enforce UFW/Firewall rules dropping all inbound traffic except ports 22 (SSH) and 80/443 (Reverse Proxy).',
    command: 'sudo ufw default deny incoming && sudo ufw allow 22/tcp && sudo ufw allow 80,443/tcp && sudo ufw enable'
  },
  {
    id: 'vuln-2',
    category: 'Transport Layer Security',
    risk: 'Plaintext HTTP & Missing HSTS Headers',
    severity: 'High',
    consequence: 'Session cookies and API tokens transmitted in cleartext; vulnerable to Man-In-The-Middle (MITM) and SSL-stripping attacks on shared LAN/Wi-Fi.',
    mitigation: 'Terminate TLS v1.3 with automatic Let\'s Encrypt certificates via Caddy or Certbot. Inject Strict-Transport-Security (HSTS), X-Frame-Options, and X-Content-Type-Options headers.',
    command: 'header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"'
  },
  {
    id: 'vuln-3',
    category: 'Process Privilege',
    risk: 'Running Node Server as Root User (UID 0)',
    severity: 'Critical',
    consequence: 'An arbitrary code execution vulnerability or dependency zero-day grants the attacker full root access to the host operating system.',
    mitigation: 'Create a dedicated non-privileged system user (\`nodeapp\` with \`nologin\` shell). Utilize systemd sandbox directives (ProtectSystem=full, NoNewPrivileges=true).',
    command: 'sudo useradd -r -s /usr/sbin/nologin -d /opt/master-app nodeapp && sudo chown -R nodeapp:nodeapp /opt/master-app'
  },
  {
    id: 'vuln-4',
    category: 'ISP & DNS Ingress',
    risk: 'Carrier-Grade NAT (CGNAT) & Dynamic IP Failure',
    severity: 'Medium',
    consequence: 'ISPs sharing public IPs across thousands of customers block incoming connections on port 80/443, causing traditional port forwarding and DDNS to fail silently.',
    mitigation: 'Establish an outbound Cloudflare Zero Trust Tunnel (\`cloudflared\`). The local daemon initiates an encrypted egress connection to Cloudflare edge nodes, requiring zero open router ports.',
    command: 'cloudflared tunnel create master-app-tunnel && cloudflared tunnel route dns master-app-tunnel app.yourdomain.com'
  },
  {
    id: 'vuln-5',
    category: 'API Rate Limiting',
    risk: 'Unthrottled API Gateway & DoS Vulnerability',
    severity: 'Medium',
    consequence: 'Excessive requests exhaust Node.js event loop resources, spike memory usage, and drain LLM API quotas.',
    mitigation: 'Implement IP-based rate limiting in both reverse proxy (\`limit_req_zone\` in Nginx / \`rate_limit\` in Caddy) and Express middleware (\`express-rate-limit\`).',
    command: 'limit_req_zone $binary_remote_addr zone=api_limit:10m rate=20r/s;'
  }
];

export const PORT_CONFLICT_MATRIX = [
  {
    port: 80,
    serviceName: 'HTTP Web Ingress',
    commonConflicts: ['Apache (httpd)', 'Default Nginx', 'IIS', 'Pi-hole Web GUI', 'Lighttpd'],
    resolutionStep: 'Check running service with `sudo ss -tulpn | grep :80`. Reassign conflicting dashboard (e.g. Pi-hole to port 8085) or disable default Apache (`sudo systemctl disable --now apache2`).'
  },
  {
    port: 443,
    serviceName: 'HTTPS TLS Ingress',
    commonConflicts: ['VMware Workstation', 'Skype', 'Existing Nginx / HAProxy', 'Traefik'],
    resolutionStep: 'Verify with `sudo lsof -i :443`. Route all virtual hosts through a single master Caddy or Nginx reverse proxy instance rather than running multiple ingress servers.'
  },
  {
    port: 3000,
    serviceName: 'Master Node.js API Gateway',
    commonConflicts: ['Grafana', 'Gitea', 'AdGuard Home', 'Duplicate Node dev server'],
    resolutionStep: 'Execute `sudo fuser -k 3000/tcp` to kill orphan node processes, or update `PORT=3001` in `.env` and adjust the reverse proxy target accordingly.'
  },
  {
    port: 5432,
    serviceName: 'PostgreSQL Database',
    commonConflicts: ['Local PostgreSQL service', 'Docker PostgreSQL container', 'Supabase'],
    resolutionStep: 'Check `sudo ss -tulpn | grep :5432`. If local Postgres is running on host, map containerized Postgres to `127.0.0.1:5433`.'
  },
  {
    port: 8080,
    serviceName: 'Adminer / Dev Tools',
    commonConflicts: ['Tomcat', 'Jenkins', 'Proxy daemons', 'Unifi Controller'],
    resolutionStep: 'Bind Adminer / dev tools to loopback port `127.0.0.1:8088` and access via reverse proxy path `/db-admin` with basic authentication.'
  }
];

export const BOTTLENECK_OPTIMIZATIONS = [
  {
    area: 'Static Asset Delivery',
    bottleneck: 'Serving uncompressed JS/CSS directly from Express Node.js thread causes event-loop blockage and high latency.',
    optimization: 'Offload static file delivery to Caddy/Nginx with Brotli and Gzip compression, pre-compressing Vite dist/ assets with Cache-Control: public, max-age=31536000, immutable.',
    metric: 'Reduces bandwidth by ~72% and cuts TTFB by 85ms.'
  },
  {
    area: 'HTTP Connection Multiplexing',
    bottleneck: 'HTTP/1.1 head-of-line blocking limits concurrent browser requests to 6 TCP streams per domain.',
    optimization: 'Enable HTTP/2 and HTTP/3 (QUIC) in Caddy/Nginx for multiplexed bidirectional streaming over a single connection.',
    metric: 'Cuts multi-asset load time by ~50% on mobile and lossy Wi-Fi.'
  },
  {
    area: 'Local ISP Upload Saturation & Bufferbloat',
    bottleneck: 'Residential asymmetrical ISP upload caps (e.g. 10-20 Mbps) saturate during file uploads or concurrent streams.',
    optimization: 'Implement router-level SQM (Smart Queue Management via CAKE / FQ-CoDel on OpenWrt/pfSense) and proxy client payload limits (client_max_body_size 15M;).',
    metric: 'Eliminates latency spikes from 600ms+ down to <15ms under full upstream saturation.'
  },
  {
    area: 'Reverse Proxy Keep-Alive Connection Pooling',
    bottleneck: 'Opening a new TCP connection from Caddy/Nginx to Node.js on every incoming HTTP request.',
    optimization: 'Configure upstream keepalive 64; in Nginx or persistent proxy connections in Caddy to reuse established loopback sockets.',
    metric: 'Saves 2ms CPU handshake overhead per API transaction.'
  }
];

export const STEP_BY_STEP_RUNBOOK = [
  {
    stepNumber: 1,
    title: 'Host Operating System & Kernel Network Hardening',
    summary: 'Prepare host Linux environment, configure static IP, tune TCP buffer parameters, and create isolated service user.',
    details: [
      'Assign DHCP static reservation in router for server MAC address (e.g. 192.168.1.150).',
      'Create dedicated service user: sudo useradd -r -s /usr/sbin/nologin nodeapp',
      'Optimize sysctl kernel network parameters for high throughput and low TCP wait times.',
      'Configure local hosts resolution and mDNS (Avahi daemon) for app.local discovery.'
    ],
    codeSnippet: `# /etc/sysctl.d/99-server-tuning.conf
net.core.somaxconn = 65535
net.ipv4.tcp_max_syn_backlog = 8192
net.ipv4.ip_local_port_range = 1024 65535
net.ipv4.tcp_tw_reuse = 1
net.core.rmem_max = 16777216
net.core.wmem_max = 16777216

# Apply immediately
sudo sysctl --system`
  },
  {
    stepNumber: 2,
    title: 'Firewall & Network Binding Enforcement',
    summary: 'Configure UFW firewall to block direct access to internal application ports while permitting SSH and reverse proxy web traffic.',
    details: [
      'Set default incoming policy to DENY and outgoing to ALLOW.',
      'Allow incoming SSH (port 22) with optional rate limiting.',
      'Allow incoming HTTP (port 80) and HTTPS (port 443) for Caddy/Nginx.',
      'Verify internal port 3000 is NOT accessible from LAN devices (restricted to 127.0.0.1).'
    ],
    codeSnippet: `# Configure UFW Firewall
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw limit 22/tcp comment 'SSH Rate Limited'
sudo ufw allow 80/tcp comment 'HTTP Let\\'s Encrypt'
sudo ufw allow 443/tcp comment 'HTTPS TLS Traffic'
sudo ufw enable
sudo ufw status verbose`
  },
  {
    stepNumber: 3,
    title: 'Master Application Build & Systemd Watchdog Deployment',
    summary: 'Compile the unified TypeScript backend and React frontend, install production dependencies, and enable auto-healing systemd service.',
    details: [
      'Execute production build: npm run build (creates dist/ static files and dist/server.cjs).',
      'Copy project to /opt/master-app with owner nodeapp:nodeapp.',
      'Configure secure .env file permissions (chmod 600 .env).',
      'Install and enable master-app.service systemd unit with automatic crash restart.'
    ],
    codeSnippet: `# Build and deploy application
cd /opt/master-app
npm ci --omit=dev
npm run build
sudo chown -R nodeapp:nodeapp /opt/master-app
sudo chmod 600 /opt/master-app/.env

# Enable and start systemd daemon
sudo cp deploy/master-app.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now master-app.service
sudo systemctl status master-app.service`
  },
  {
    stepNumber: 4,
    title: 'Reverse Proxy (Caddy / Nginx) TLS Termination',
    summary: 'Install Caddy or Nginx, bind to port 80/443, configure automated TLS certificates, security headers, and reverse proxy to 127.0.0.1:3000.',
    details: [
      'Install Caddy: sudo apt install -y debian-keyring debian-archive-keyring apt-transport-https && sudo apt install caddy',
      'Deploy Caddyfile to /etc/caddy/Caddyfile with domain and HSTS headers.',
      'Test Caddy configuration: sudo caddy validate --config /etc/caddy/Caddyfile',
      'Reload reverse proxy: sudo systemctl reload caddy'
    ],
    codeSnippet: `# Deploy Caddy Reverse Proxy
sudo cp deploy/Caddyfile /etc/caddy/Caddyfile
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl enable --now caddy
sudo systemctl reload caddy`
  },
  {
    stepNumber: 5,
    title: 'ISP CGNAT Bypass via Cloudflare Zero Trust Tunnel',
    summary: 'Establish an encrypted outbound tunnel to bypass ISP Carrier-Grade NAT and residential port blocking without opening router ports.',
    details: [
      'Install cloudflared on Linux/macOS host.',
      'Authenticate cloudflared login and create tunnel: cloudflared tunnel create master-app-tunnel',
      'Configure ingress rules routing public hostname to local Caddy (https://127.0.0.1:443).',
      'Install and start cloudflared as a system service.'
    ],
    codeSnippet: `# Install and configure Cloudflare Tunnel
sudo cloudflared service install \${CLOUDFLARE_TUNNEL_TOKEN}
sudo systemctl enable --now cloudflared
sudo cloudflared tunnel info master-app-tunnel`
  },
  {
    stepNumber: 6,
    title: 'Verification, Telemetry & Disaster Recovery Testing',
    summary: 'Perform end-to-end smoke testing, test simulated service crashes, verify SSL cipher strength, and test backup restore scripts.',
    details: [
      'Verify HTTP to HTTPS redirect: curl -I http://app.yourdomain.com',
      'Verify loopback isolation: curl -I http://192.168.1.150:3000 (must be refused/timed out).',
      'Test crash auto-recovery: kill node process and check systemd auto-reboot.',
      'Check SSL Labs / Qualys grading: ensure TLS 1.3, HSTS 31536000, and Grade A+.'
    ],
    codeSnippet: `# Smoke Test Verification Commands
curl -Iv https://app.yourdomain.com/api/v1/system/health
curl -s https://app.yourdomain.com/healthz | jq .
sudo journalctl -u master-app -u caddy -f --lines=50`
  }
];

export const SECURITY_HARDENING_CHECKLIST: SecurityHardeningItem[] = [
  // 1. Firewall Configurations (UFW / iptables)
  {
    id: 'fw-1',
    category: 'firewall',
    title: 'UFW Default Drop Inbound Policy',
    description: 'Set UFW default policy to DENY all incoming traffic and ALLOW outgoing traffic to ensure no unexpected ports are exposed to the LAN/WAN.',
    riskLevel: 'Critical',
    whyItMatters: 'Any unmanaged service or testing daemon started on the machine is immediately shielded from outside connections by default.',
    verificationCommand: 'sudo ufw status verbose | grep "Default:"',
    remediationCommand: 'sudo ufw default deny incoming && sudo ufw default allow outgoing',
    configSnippet: `# UFW Default Policies
DEFAULT_INPUT_POLICY="DROP"
DEFAULT_OUTPUT_POLICY="ACCEPT"
DEFAULT_FORWARD_POLICY="DROP"`,
    configPath: '/etc/default/ufw'
  },
  {
    id: 'fw-2',
    category: 'firewall',
    title: 'Rate-Limited SSH Port Rule',
    description: 'Restrict SSH ingress to port 22 with stateful rate limiting (drops connections from an IP that attempts 6 or more connections in 30 seconds).',
    riskLevel: 'High',
    whyItMatters: 'Mitigates automated SSH dictionary attacks and port scanner resource exhaustion.',
    verificationCommand: 'sudo ufw status verbose | grep "22/tcp"',
    remediationCommand: 'sudo ufw limit 22/tcp comment "SSH Rate-Limited"',
    configSnippet: `# Add rate-limiting rule to UFW
sudo ufw limit 22/tcp comment 'SSH Rate-Limited'
sudo ufw reload`
  },
  {
    id: 'fw-3',
    category: 'firewall',
    title: 'Public Ingress Restricted Strictly to Ports 80 & 443',
    description: 'Allow only HTTP (port 80 for Let\'s Encrypt ACME challenges and 301 HTTPS upgrade) and HTTPS (port 443) on the public interface.',
    riskLevel: 'Critical',
    whyItMatters: 'Prevents external clients from bypassing the reverse proxy and accessing unencrypted or unauthenticated internal backends.',
    verificationCommand: 'sudo ufw status numbered | grep -E "80/tcp|443/tcp"',
    remediationCommand: 'sudo ufw allow 80/tcp comment "HTTP Web" && sudo ufw allow 443/tcp comment "HTTPS Web" && sudo ufw enable',
    configSnippet: `# Open web traffic for Caddy / Nginx
sudo ufw allow 80/tcp comment 'HTTP Web'
sudo ufw allow 443/tcp comment 'HTTPS Web'
sudo ufw enable`
  },
  {
    id: 'fw-4',
    category: 'firewall',
    title: 'Node.js (3000) & DB (5432) Loopback Isolation',
    description: 'Ensure backend service ports (Node.js API: 3000, PostgreSQL: 5432) are NEVER opened in the firewall and listen strictly on 127.0.0.1.',
    riskLevel: 'Critical',
    whyItMatters: 'Eliminates LAN sniffing, cross-subnet packet inspection, and direct unauthenticated database probing.',
    verificationCommand: 'sudo ss -tulpn | grep -E ":3000|:5432"',
    remediationCommand: 'sudo ufw delete allow 3000 2>/dev/null || true; sudo ufw delete allow 5432 2>/dev/null || true',
    configSnippet: `# Verify loopback socket binding (must show 127.0.0.1 not 0.0.0.0)
tcp LISTEN 0 511 127.0.0.1:3000 0.0.0.0:* users:(("node",pid=1234,fd=19))`
  },
  {
    id: 'fw-5',
    category: 'firewall',
    title: 'Stateful Connection Tracking & Invalid Packet Drop',
    description: 'Configure iptables / nftables kernel rules to maintain connection state tracking and immediately drop malformed/invalid packets.',
    riskLevel: 'Medium',
    whyItMatters: 'Protects the TCP stack against crafted SYN flood packets and state table exhaustion.',
    verificationCommand: 'sudo iptables -L INPUT -v -n | grep -i "state"',
    remediationCommand: 'sudo iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT && sudo iptables -A INPUT -m state --state INVALID -j DROP',
    configSnippet: `# iptables state tracking rules
-A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
-A INPUT -m conntrack --ctstate INVALID -j DROP`
  },

  // 2. SSH Key-Only Access & Daemon Hardening
  {
    id: 'ssh-1',
    category: 'ssh',
    title: 'Disable SSH Password Authentication',
    description: 'Enforce asymmetric public key authentication and completely disable password-based login across all SSH sessions.',
    riskLevel: 'Critical',
    whyItMatters: 'Completely eliminates vulnerability to password brute-force, dictionary attacks, and credential stuffing.',
    verificationCommand: 'sshd -T | grep -i "passwordauthentication"',
    remediationCommand: 'echo -e "PasswordAuthentication no\\nChallengeResponseAuthentication no\\nKbdInteractiveAuthentication no" | sudo tee /etc/ssh/sshd_config.d/50-disable-passwords.conf && sudo sshd -t && sudo systemctl reload sshd',
    configSnippet: `# /etc/ssh/sshd_config.d/50-disable-passwords.conf
PasswordAuthentication no
ChallengeResponseAuthentication no
KbdInteractiveAuthentication no
UsePAM yes`,
    configPath: '/etc/ssh/sshd_config.d/50-disable-passwords.conf'
  },
  {
    id: 'ssh-2',
    category: 'ssh',
    title: 'Disable Direct Root SSH Login (`PermitRootLogin no`)',
    description: 'Prevent direct SSH login to the `root` account; require engineers to authenticate with a named user and elevate via `sudo`.',
    riskLevel: 'Critical',
    whyItMatters: 'Prevents automated attacks from targeting the fixed UID 0 root account and enforces individual accountability in audit logs.',
    verificationCommand: 'sshd -T | grep -i "permitrootlogin"',
    remediationCommand: 'echo "PermitRootLogin no" | sudo tee /etc/ssh/sshd_config.d/50-disable-root.conf && sudo sshd -t && sudo systemctl reload sshd',
    configSnippet: `# /etc/ssh/sshd_config.d/50-disable-root.conf
PermitRootLogin no`,
    configPath: '/etc/ssh/sshd_config.d/50-disable-root.conf'
  },
  {
    id: 'ssh-3',
    category: 'ssh',
    title: 'Enforce Modern Ed25519 Cryptographic Public Keys',
    description: 'Require Ed25519 (Edwards-curve Digital Signature Algorithm) or RSA >= 4096-bit keys; audit and remove legacy DSA or ECDSA-256 keys.',
    riskLevel: 'High',
    whyItMatters: 'Ed25519 provides superior resistance to side-channel timing attacks and faster signature verification.',
    verificationCommand: 'cat ~/.ssh/authorized_keys | awk \'{print $1, $NF}\'',
    remediationCommand: 'ssh-keygen -t ed25519 -a 100 -C "operator@master-app" -f ~/.ssh/id_ed25519',
    configSnippet: `# Generate modern Ed25519 keypair with 100 KDF rounds
ssh-keygen -t ed25519 -a 100 -C "operator@master-app"
ssh-copy-id -i ~/.ssh/id_ed25519.pub user@server-ip`
  },
  {
    id: 'ssh-4',
    category: 'ssh',
    title: 'SSH Inactivity Timeout & Keepalive Limits',
    description: 'Configure server to send keepalive signals every 300 seconds and terminate inactive sessions after 2 unanswered probes (10 minutes total).',
    riskLevel: 'Medium',
    whyItMatters: 'Closes orphaned sessions left open on unattended workstations.',
    verificationCommand: 'sshd -T | grep -E "clientaliveinterval|clientalivecountmax"',
    remediationCommand: 'echo -e "ClientAliveInterval 300\\nClientAliveCountMax 2" | sudo tee /etc/ssh/sshd_config.d/50-timeout.conf && sudo systemctl reload sshd',
    configSnippet: `# /etc/ssh/sshd_config.d/50-timeout.conf
ClientAliveInterval 300
ClientAliveCountMax 2`,
    configPath: '/etc/ssh/sshd_config.d/50-timeout.conf'
  },
  {
    id: 'ssh-5',
    category: 'ssh',
    title: 'Disable Empty Passwords & GUI X11 Forwarding',
    description: 'Explicitly reject empty passwords and disable X11/Agent forwarding to minimize attack surface on headless servers.',
    riskLevel: 'High',
    whyItMatters: 'Prevents accidental access through uninitialized accounts and stops rogue X11 client socket hijacking.',
    verificationCommand: 'sshd -T | grep -E "permitemptypasswords|x11forwarding"',
    remediationCommand: 'echo -e "PermitEmptyPasswords no\\nX11Forwarding no\\nMaxAuthTries 3" | sudo tee /etc/ssh/sshd_config.d/50-hardening.conf && sudo systemctl reload sshd',
    configSnippet: `# /etc/ssh/sshd_config.d/50-hardening.conf
PermitEmptyPasswords no
X11Forwarding no
MaxAuthTries 3`,
    configPath: '/etc/ssh/sshd_config.d/50-hardening.conf'
  },

  // 3. Environment Variable & Secret Management
  {
    id: 'sec-1',
    category: 'secrets',
    title: 'Strict File Permissions on `.env` Files (`chmod 600`)',
    description: 'Set `.env` permissions to 600 (read/write only by owner) and assign ownership to the dedicated non-root `nodeapp` service user.',
    riskLevel: 'Critical',
    whyItMatters: 'Prevents other unprivileged local users or shared processes on the machine from reading database passwords and Gemini API keys.',
    verificationCommand: 'stat -c "%a %U:%G %n" /opt/master-app/.env',
    remediationCommand: 'sudo chown nodeapp:nodeapp /opt/master-app/.env && sudo chmod 600 /opt/master-app/.env',
    configSnippet: `# Secure .env permissions
sudo chown nodeapp:nodeapp /opt/master-app/.env
sudo chmod 600 /opt/master-app/.env
ls -la /opt/master-app/.env # Output: -rw------- 1 nodeapp nodeapp`
  },
  {
    id: 'sec-2',
    category: 'secrets',
    title: 'Prevent `.env` Leaks via `.gitignore` & Pre-commit Hooks',
    description: 'Ensure `.gitignore` matches all `.env`, `.env.*`, `*.pem`, `*.key`, and secret credential files; verify they are absent from git staging.',
    riskLevel: 'Critical',
    whyItMatters: 'Accidental git commits to public or shared repositories can compromise API keys and cloud credentials within seconds.',
    verificationCommand: 'git check-ignore -v .env .env.local .env.production 2>/dev/null || echo "Needs gitignore entry"',
    remediationCommand: 'printf "\\n# Environment & Secrets\\n.env\\n.env.local\\n.env.*.local\\n*.pem\\n*.key\\ncredentials.json\\n" >> .gitignore && git rm --cached .env 2>/dev/null || true',
    configSnippet: `# Add to .gitignore
.env
.env.local
.env.*.local
*.pem
*.key
*.cert
credentials.json`
  },
  {
    id: 'sec-3',
    category: 'secrets',
    title: 'Client vs Server Variable Separation (`GEMINI_API_KEY` vs `VITE_*`)',
    description: 'Verify that secret API keys (e.g. `GEMINI_API_KEY`, `DATABASE_URL`) are NEVER prefixed with `VITE_` and never imported in browser frontend bundles.',
    riskLevel: 'Critical',
    whyItMatters: 'Vite automatically bakes any `VITE_*` variable directly into public JavaScript bundles sent to all web visitors.',
    verificationCommand: 'grep -rn --include="*.ts*" -E "VITE_.*(KEY|SECRET|PASS|TOKEN)" src/ || echo "✔ Client bundle is clean"',
    remediationCommand: 'Ensure Gemini API and database calls are executed exclusively in Express backend routes (`server.ts`) using `process.env.GEMINI_API_KEY`.',
    configSnippet: `# Good Pattern (Server-side server.ts only)
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

# Bad Pattern (Client-side bundle leak)
// ❌ const key = import.meta.env.VITE_GEMINI_API_KEY;`
  },
  {
    id: 'sec-4',
    category: 'secrets',
    title: 'Systemd EnvironmentFile & Process Sandbox Directives',
    description: 'Pass runtime secrets via systemd `EnvironmentFile=/opt/master-app/.env` while isolating process temporary storage with `PrivateTmp=true`.',
    riskLevel: 'High',
    whyItMatters: 'Prevents secrets from leaking via process command-line arguments visible in `ps aux` or `/proc`.',
    verificationCommand: 'systemctl cat master-app.service | grep -E "EnvironmentFile|PrivateTmp|ProtectSystem"',
    remediationCommand: 'sudo sed -i "/\\[Service\\]/a EnvironmentFile=/opt/master-app/.env\\nPrivateTmp=true\\nProtectSystem=full\\nProtectHome=true\\nNoNewPrivileges=true" /etc/systemd/system/master-app.service && sudo systemctl daemon-reload',
    configSnippet: `# /etc/systemd/system/master-app.service [Service] section
EnvironmentFile=/opt/master-app/.env
PrivateTmp=true
ProtectSystem=full
ProtectHome=true
NoNewPrivileges=true`,
    configPath: '/etc/systemd/system/master-app.service'
  },
  {
    id: 'sec-5',
    category: 'secrets',
    title: 'Automated Local Secret Scanning with GitLeaks',
    description: 'Install and execute automated secret scanning tools before code commits to detect high-entropy strings and API key patterns.',
    riskLevel: 'Medium',
    whyItMatters: 'Provides an automated safety net catching developer oversights before they reach version control.',
    verificationCommand: 'gitleaks version || echo "GitLeaks not installed"',
    remediationCommand: 'curl -sSfL https://raw.githubusercontent.com/gitleaks/gitleaks/master/install.sh | sudo sh -s -- -b /usr/local/bin && gitleaks detect --source . -v',
    configSnippet: `# Run automated secret scan
gitleaks detect --source . --verbose --redact`
  },

  // 4. System & Process Sandboxing
  {
    id: 'sys-1',
    category: 'system',
    title: 'Dedicated Non-Privileged Service User (`nodeapp`)',
    description: 'Execute the master application process strictly under a system account without login shell (`/usr/sbin/nologin`).',
    riskLevel: 'Critical',
    whyItMatters: 'In the event of a remote code execution vulnerability or compromised npm package, the attacker cannot modify system files or escalate to root.',
    verificationCommand: 'ps aux | grep "dist/server.cjs" | grep -v "root"',
    remediationCommand: 'sudo id -u nodeapp &>/dev/null || sudo useradd -r -s /usr/sbin/nologin -d /opt/master-app nodeapp && sudo chown -R nodeapp:nodeapp /opt/master-app',
    configSnippet: `# Create dedicated system user
sudo useradd -r -s /usr/sbin/nologin -d /opt/master-app nodeapp
sudo chown -R nodeapp:nodeapp /opt/master-app`
  },
  {
    id: 'sys-2',
    category: 'system',
    title: 'Unattended Automatic OS Security Updates',
    description: 'Enable Debian/Ubuntu `unattended-upgrades` to automatically apply critical kernel and security package patches daily.',
    riskLevel: 'High',
    whyItMatters: 'Ensures zero-day vulnerabilities in OpenSSH, OpenSSL, and kernel network drivers are patched without manual intervention.',
    verificationCommand: 'systemctl is-active unattended-upgrades',
    remediationCommand: 'sudo apt-get install -y unattended-upgrades && sudo systemctl enable --now unattended-upgrades',
    configSnippet: `# Configure unattended-upgrades
sudo apt-get install -y unattended-upgrades
sudo dpkg-reconfigure -plow unattended-upgrades`
  }
];

