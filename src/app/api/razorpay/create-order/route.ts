import { NextResponse } from 'next/server';
import { createRazorpayClient, getRazorpayCredentials } from '@/lib/razorpayServer';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, donorName, email, phone, causeId, causeTitle, panNumber, frequency } = body;

    if (!donorName || !email || !phone || !amount || !causeId) {
      return NextResponse.json(
        { error: 'Donor Name, Email, Phone, Amount, and Cause are required' },
        { status: 400 }
      );
    }

    const numAmount = Number(amount);
    if (isNaN(numAmount) || numAmount < 10) {
      return NextResponse.json({ error: 'Minimum donation amount is ₹10' }, { status: 400 });
    }

    const { keyId, isConfigured, isModeMismatch } = getRazorpayCredentials();
    if (!isConfigured) {
      return NextResponse.json(
        {
          error: isModeMismatch
            ? 'Razorpay Key ID and Key Secret do not match (Live vs Test mode). Please update environment variables.'
            : 'Razorpay API credentials are not configured yet. Please add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET and restart the server.',
        },
        { status: 503 }
      );
    }

    const razorpay = createRazorpayClient();
    const amountInPaise = Math.round(numAmount * 100);
    const receiptRef = `sks_${Date.now()}`;

    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt: receiptRef,
      notes: {
        donorName: String(donorName).trim(),
        email: String(email).trim().toLowerCase(),
        phone: String(phone).trim(),
        causeId: String(causeId),
        causeTitle: String(causeTitle || 'General Social Welfare Fund'),
        panNumber: panNumber ? String(panNumber).trim().toUpperCase() : '',
        frequency: frequency || 'one-time',
      },
    });

    return NextResponse.json({
      success: true,
      keyId,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt,
      },
    });
  } catch (error: any) {
    console.error('Razorpay create-order error:', error);
    const statusCode = error?.statusCode === 401 ? 401 : 500;
    const rawDesc = error?.error?.description || error?.message || '';
    const message =
      statusCode === 401 || rawDesc.toLowerCase().includes('authentication failed')
        ? 'Razorpay API Authentication Failed: Please verify RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are active & matching in Razorpay Dashboard (or use Direct QR / Bank NEFT).'
        : rawDesc || 'Failed to create Razorpay payment order';
    return NextResponse.json({ error: message }, { status: statusCode });
  }
}
