import { NextResponse } from 'next/server';
import { createRazorpayClient, getRazorpayCredentials } from '@/lib/razorpayServer';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const { keyId, isConfigured, isModeMismatch } = getRazorpayCredentials();
  const mode = !isConfigured
    ? 'unconfigured'
    : keyId.startsWith('rzp_live_')
    ? 'live'
    : 'test';

  const { searchParams } = new URL(req.url);
  const shouldVerify = searchParams.get('verify') === 'true';

  let authenticated: boolean | null = null;
  let verifyError: string | null = null;

  if (shouldVerify && isConfigured) {
    try {
      const razorpay = createRazorpayClient();
      await razorpay.orders.all({ count: 1 });
      authenticated = true;
    } catch (err: any) {
      authenticated = false;
      verifyError =
        err?.error?.description || err?.message || 'Razorpay authentication failed';
    }
  }

  return NextResponse.json({
    success: true,
    configured: isConfigured,
    isModeMismatch,
    mode,
    keyIdPrefix: keyId ? `${keyId.slice(0, 12)}...` : null,
    authenticated,
    verifyError,
  });
}
