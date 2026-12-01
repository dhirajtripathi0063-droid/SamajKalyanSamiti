import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectToDatabase } from '@/lib/mongodb';
import { Donation } from '@/models/Donation';
import { Cause } from '@/models/Cause';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase();
    const id = params.id;

    let donationDoc = null;
    if (mongoose.Types.ObjectId.isValid(id)) {
      donationDoc = await Donation.findById(id);
    }
    if (!donationDoc) {
      donationDoc = await Donation.findOne({ receiptNumber: id });
    }

    if (!donationDoc) {
      return NextResponse.json({ error: 'Donation record not found in MongoDB' }, { status: 404 });
    }

    const data = {
      id: donationDoc._id.toString(),
      receiptNumber: donationDoc.receiptNumber,
      donorName: donationDoc.donorName,
      email: donationDoc.email,
      phone: donationDoc.phone,
      panNumber: donationDoc.panNumber,
      address: donationDoc.address,
      amount: donationDoc.amount,
      causeId: donationDoc.causeId,
      causeTitle: donationDoc.causeTitle,
      frequency: donationDoc.frequency,
      paymentMethod: donationDoc.paymentMethod,
      transactionId: donationDoc.transactionId,
      razorpayOrderId: donationDoc.razorpayOrderId,
      razorpayPaymentId: donationDoc.razorpayPaymentId,
      screenshotUrl: donationDoc.screenshotUrl,
      status: donationDoc.status,
      notes: donationDoc.notes,
      verifiedAt: donationDoc.verifiedAt,
      verifiedBy: donationDoc.verifiedBy,
      createdAt: donationDoc.createdAt ? donationDoc.createdAt.toISOString() : new Date().toISOString(),
      is80GEligible: donationDoc.is80GEligible,
    };

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ error: 'Error fetching donation from MongoDB' }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { status, verifiedBy, notes, transactionId } = body;

    if (!status || !['VERIFIED', 'REJECTED', 'PENDING'].includes(status)) {
      return NextResponse.json({ error: 'Valid status is required' }, { status: 400 });
    }

    const id = params.id;
    let query: any = {};
    if (mongoose.Types.ObjectId.isValid(id)) {
      query._id = id;
    } else {
      query.receiptNumber = id;
    }

    const current = await Donation.findOne(query);
    if (!current) {
      return NextResponse.json({ error: 'Donation record not found' }, { status: 404 });
    }

    const updateFields: any = {
      status,
      notes: notes !== undefined ? notes : current.notes,
    };

    if (transactionId) {
      updateFields.transactionId = transactionId.trim();
    }

    if (status === 'VERIFIED') {
      updateFields.verifiedAt = new Date().toISOString();
      updateFields.verifiedBy = verifiedBy || 'Administrator';

      // Increment cause raised amount if previously not verified
      if (current.status !== 'VERIFIED') {
        const causeQuery = mongoose.Types.ObjectId.isValid(current.causeId)
          ? { _id: current.causeId }
          : { $or: [{ slug: current.causeId }, { title: current.causeTitle }] };
        await Cause.findOneAndUpdate(
          causeQuery,
          { $inc: { raisedAmount: current.amount, donorsCount: 1 } }
        ).catch(() => {});
      }
    }

    const updated = await Donation.findOneAndUpdate(query, updateFields, { new: true });

    return NextResponse.json({
      success: true,
      message: `Donation marked as ${status} in MongoDB!`,
      donation: {
        id: updated._id.toString(),
        receiptNumber: updated.receiptNumber,
        donorName: updated.donorName,
        email: updated.email,
        phone: updated.phone,
        panNumber: updated.panNumber,
        amount: updated.amount,
        causeId: updated.causeId,
        causeTitle: updated.causeTitle,
        status: updated.status,
        verifiedAt: updated.verifiedAt,
        verifiedBy: updated.verifiedBy,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Error updating donation in MongoDB' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase();
    const id = params.id;
    let query: any = {};
    if (mongoose.Types.ObjectId.isValid(id)) {
      query._id = id;
    } else {
      query.receiptNumber = id;
    }

    await Donation.findOneAndDelete(query);
    return NextResponse.json({ success: true, message: 'Donation deleted from MongoDB' });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to delete donation' }, { status: 500 });
  }
}
