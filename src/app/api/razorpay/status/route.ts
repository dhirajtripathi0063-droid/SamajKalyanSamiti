import { NextResponse } from 'next/server';
import { getRazorpayCredentials } from '@/lib/razorpayServer';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { keyId, isConfigured } = getRazorpayCredentials();
  const mode = !isConfigured
    ? 'unconfigured'
    : keyId.startsWith('rzp_live_')
    ? 'live'
    : 'test';

  return NextResponse.json({
    success: true,
    configured: isConfigured,
    mode,
    keyIdPrefix: keyId ? `${keyId.slice(0, 12)}...` : null,
  });
}
