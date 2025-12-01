import type { NextConfig } from "next";

const mw = process.env.MIDDLEWARE_URL || 'http://localhost:3000'
const shield = process.env.SHIELD_URL || 'http://localhost:3001'
const orchestrator = process.env.ORCHESTRATOR_URL || 'http://localhost:3002'

const nextConfig: NextConfig = {
  turbopack: {
    root: "/Volumes/Exzlr T7/cursor Main/Cursor Projects/WebApp/carbongreen"
  },
  async rewrites() {
    return [
      // Middleware (auth, payments, billing)
      { source: '/api/mw/:path*', destination: `${mw}/:path*` },
      // Shield (encryption, audit, alerts, compliance)
      { source: '/api/shield/:path*', destination: `${shield}/api/:path*` },
      // Orchestrator (templates, deploy, logs, workflows)
      { source: '/api/n8n/:path*', destination: `${orchestrator}/api/:path*` },
    ]
  },
};

export default nextConfig;
