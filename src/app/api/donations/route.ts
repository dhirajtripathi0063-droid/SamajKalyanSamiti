import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectToDatabase } from '@/lib/mongodb';
import { Donation } from '@/models/Donation';
import { Cause } from '@/models/Cause';

export async function GET(req: Request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status') || undefined;
    const causeId = searchParams.get('causeId') || undefined;
    const search = searchParams.get('search') || undefined;

    const query: any = {};
    if (status && status !== 'ALL') {
      query.status = status;
    }
    if (causeId && causeId !== 'ALL') {
      query.causeId = causeId;
    }
    if (search) {
      const reg = new RegExp(search, 'i');
      query.$or = [
        { donorName: reg },
        { email: reg },
        { phone: reg },
        { receiptNumber: reg },
        { transactionId: reg },
      ];
    }

    const donations = await Donation.find(query).sort({ createdAt: -1 });

    const formatted = donations.map((d: any) => ({
      id: d._id.toString(),
      receiptNumber: d.receiptNumber,
      donorName: d.donorName,
      email: d.email,
      phone: d.phone,
      panNumber: d.panNumber,
      address: d.address,
      amount: d.amount,
      causeId: d.causeId,
      causeTitle: d.causeTitle,
      frequency: d.frequency,
      paymentMethod: d.paymentMethod,
      transactionId: d.transactionId,
      razorpayOrderId: d.razorpayOrderId,
      razorpayPaymentId: d.razorpayPaymentId,
      screenshotUrl: d.screenshotUrl,
      status: d.status,
      notes: d.notes,
      verifiedAt: d.verifiedAt,
      verifiedBy: d.verifiedBy,
      createdAt: d.createdAt ? d.createdAt.toISOString() : new Date().toISOString(),
      is80GEligible: d.is80GEligible,
    }));

    return NextResponse.json({ success: true, count: formatted.length, data: formatted });
  } catch (error: any) {
    console.error('Error fetching donations from MongoDB:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch donations' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const {
      donorName,
      email,
      phone,
      panNumber,
      address,
      amount,
      causeId,
      causeTitle,
      frequency,
      paymentMethod,
      transactionId,
      screenshotUrl,
      notes,
    } = body;

    if (!donorName || !email || !phone || !amount || !causeId) {
      return NextResponse.json(
        { error: 'Donor Name, Email, Phone, Amount, and Cause are required' },
        { status: 400 }
      );
    }

    const numAmount = Number(amount);
    if (isNaN(numAmount) || numAmount < 10) {
      return NextResponse.json({ error: 'Please enter a valid donation amount (minimum ₹10)' }, { status: 400 });
    }

    // Default status: CASH/CHEQUE -> VERIFIED, UPI -> PENDING (or VERIFIED if UTR present)
    const initialStatus = paymentMethod === 'CASH' || paymentMethod === 'CHEQUE' ? 'VERIFIED' : 'PENDING';

    const year = new Date().getFullYear();
    const rand = Math.floor(1000 + Math.random() * 9000);
    const receiptNumber = `SKS-80G-${year}-${rand}`;

    const newDonationDoc = await Donation.create({
      receiptNumber,
      donorName: donorName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      panNumber: panNumber ? panNumber.trim().toUpperCase() : undefined,
      address: address ? address.trim() : undefined,
      amount: numAmount,
      causeId,
      causeTitle: causeTitle || 'General Social Welfare Fund',
      frequency: frequency || 'one-time',
      paymentMethod: paymentMethod || 'BANK_TRANSFER',
      transactionId: transactionId ? transactionId.trim() : undefined,
      screenshotUrl,
      status: initialStatus,
      notes,
      is80GEligible: Boolean(panNumber && panNumber.trim().length >= 10),
      verifiedAt: initialStatus === 'VERIFIED' ? new Date().toISOString() : undefined,
      verifiedBy: initialStatus === 'VERIFIED' ? 'Administrator' : undefined,
    });

    // Update Cause raised amount if verified
    if (initialStatus === 'VERIFIED') {
      const causeQuery = mongoose.Types.ObjectId.isValid(causeId)
        ? { _id: causeId }
        : { $or: [{ slug: causeId }, { title: causeTitle }] };
      await Cause.findOneAndUpdate(
        causeQuery,
        { $inc: { raisedAmount: numAmount, donorsCount: 1 } }
      ).catch(() => {});
    }

    const formattedDonation = {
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
      screenshotUrl: newDonationDoc.screenshotUrl,
      status: newDonationDoc.status,
      notes: newDonationDoc.notes,
      is80GEligible: newDonationDoc.is80GEligible,
      verifiedAt: newDonationDoc.verifiedAt,
      verifiedBy: newDonationDoc.verifiedBy,
      createdAt: newDonationDoc.createdAt.toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: 'Donation recorded successfully in MongoDB!',
      donation: formattedDonation,
    }, { status: 201 });
  } catch (error: any) {
    console.error('Error saving donation in MongoDB:', error);
    return NextResponse.json({ error: error.message || 'Failed to create donation' }, { status: 500 });
  }
}
