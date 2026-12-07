import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    platform: 'Nish Technologies Inc (NTI) - Next.js + Node.js Platform',
    nodeVersion: process.version,
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    features: {
      skyBlueTheme: true,
      scrollAnimations: true,
      interactivePopups: true,
      domainsCount: 25,
      qualifierExam: true,
      gattuMasterAI: true,
    },
  });
}
