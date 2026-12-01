import { NextResponse } from 'next/server';
import crypto from 'crypto';
import mongoose from 'mongoose';
import { connectToDatabase } from '@/lib/mongodb';
import { Donation } from '@/models/Donation';
import { Cause } from '@/models/Cause';
import { getRazorpayCredentials, createRazorpayClient } from '@/lib/razorpayServer';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      donorDetails,
    } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: 'Missing Razorpay payment verification parameters' },
        { status: 400 }
      );
    }

    const { keySecret, isConfigured } = getRazorpayCredentials();
    if (!isConfigured) {
      return NextResponse.json(
        { error: 'Razorpay credentials are not configured on the server' },
        { status: 503 }
      );
    }

    // Cryptographically verify Razorpay HMAC-SHA256 signature
    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const sigBuf = Buffer.from(String(razorpay_signature), 'utf8');
    const expBuf = Buffer.from(expectedSignature, 'utf8');

    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return NextResponse.json(
        { error: 'Invalid Razorpay payment signature. Verification failed.' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    // Idempotency check so duplicate callbacks do not create duplicate donation records
    const existing = await Donation.findOne({ razorpayPaymentId: razorpay_payment_id });
    if (existing) {
      return NextResponse.json({
        success: true,
        message: 'Payment already verified',
        donation: {
          id: existing._id.toString(),
          receiptNumber: existing.receiptNumber,
          donorName: existing.donorName,
          email: existing.email,
          phone: existing.phone,
          panNumber: existing.panNumber,
          address: existing.address,
          amount: existing.amount,
          causeId: existing.causeId,
          causeTitle: existing.causeTitle,
          frequency: existing.frequency,
          paymentMethod: existing.paymentMethod,
          transactionId: existing.transactionId,
          razorpayOrderId: existing.razorpayOrderId,
          razorpayPaymentId: existing.razorpayPaymentId,
          status: existing.status,
          verifiedAt: existing.verifiedAt,
          verifiedBy: existing.verifiedBy,
          is80GEligible: existing.is80GEligible,
          createdAt: existing.createdAt?.toISOString() || new Date().toISOString(),
        },
      });
    }

    // Fetch authoritative order amount from Razorpay so client-supplied amount cannot be tampered with
    const razorpay = createRazorpayClient();
    const order = await razorpay.orders.fetch(razorpay_order_id);
    const verifiedAmount = Number(order.amount) / 100;

    const year = new Date().getFullYear();
    const rand = Math.floor(1000 + Math.random() * 9000);
    const receiptNumber = `SKS-80G-${year}-${rand}`;

    const panNumber = donorDetails?.panNumber
      ? String(donorDetails.panNumber).trim().toUpperCase()
      : undefined;

    const causeId = String(donorDetails?.causeId || order.notes?.causeId || 'cause-1');
    const causeTitle = String(
      donorDetails?.causeTitle || order.notes?.causeTitle || 'General Social Welfare Fund'
    );

    const newDonationDoc = await Donation.create({
      receiptNumber,
      donorName: String(donorDetails?.donorName || order.notes?.donorName || 'Valued Donor').trim(),
      email: String(donorDetails?.email || order.notes?.email || 'donor@samajkalyan.org')
        .trim()
        .toLowerCase(),
      phone: String(donorDetails?.phone || order.notes?.phone || '').trim(),
      panNumber,
      address: donorDetails?.address ? String(donorDetails.address).trim() : undefined,
      amount: verifiedAmount,
      causeId,
      causeTitle,
      frequency: donorDetails?.frequency === 'monthly' ? 'monthly' : 'one-time',
      paymentMethod: 'RAZORPAY',
      transactionId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
      status: 'VERIFIED',
      notes: `Auto-verified via Razorpay Checkout (Order: ${razorpay_order_id})`,
      verifiedAt: new Date().toISOString(),
      verifiedBy: 'Razorpay Gateway (Auto-Verified)',
      is80GEligible: Boolean(panNumber && panNumber.length >= 10),
    });

    // Update Cause funding progress in MongoDB
    const causeQuery = mongoose.Types.ObjectId.isValid(causeId)
      ? { _id: causeId }
      : { $or: [{ slug: causeId }, { title: causeTitle }] };

    await Cause.findOneAndUpdate(causeQuery, {
      $inc: { raisedAmount: verifiedAmount, donorsCount: 1 },
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      message: 'Payment verified and donation recorded successfully!',
      donation: {
        id: newDonationDoc._id.toString(),
        receiptNumber: newDonationDoc.receiptNumber,
        donorName: newDonationDoc.donorName,
        email: newDonationDoc.email,
        phone: newDonationDoc.phone,
        panNumber: newDonationDoc.panNumber,
        address: newDonationDoc.address,
        amount: newDonationDoc.amount,
        causeId: newDonationDoc.causeId,
        causeTitle: newDonationDoc.causeTitle,
        frequency: newDonationDoc.frequency,
        paymentMethod: newDonationDoc.paymentMethod,
        transactionId: newDonationDoc.transactionId,
        razorpayOrderId: newDonationDoc.razorpayOrderId,
        razorpayPaymentId: newDonationDoc.razorpayPaymentId,
        status: newDonationDoc.status,
        verifiedAt: newDonationDoc.verifiedAt,
        verifiedBy: newDonationDoc.verifiedBy,
        is80GEligible: newDonationDoc.is80GEligible,
        createdAt: newDonationDoc.createdAt.toISOString(),
      },
    });
  } catch (error: any) {
    console.error('Razorpay verify-payment error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to verify Razorpay payment' },
      { status: 500 }
    );
  }
}
