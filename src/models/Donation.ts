import mongoose, { Schema, Document } from 'mongoose';
import { IDonation } from '@/types';

export interface DonationDocument extends Omit<IDonation, 'id'>, Document {}

const DonationSchema = new Schema<DonationDocument>(
  {
    receiptNumber: { type: String, required: true, unique: true },
    donorName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    panNumber: { type: String },
    address: { type: String },
    amount: { type: Number, required: true },
    causeId: { type: String, required: true },
    causeTitle: { type: String, required: true },
    frequency: { type: String, enum: ['one-time', 'monthly'], default: 'one-time' },
    paymentMethod: {
      type: String,
      enum: ['RAZORPAY', 'UPI_QR', 'UPI_INTENT', 'BANK_TRANSFER', 'CASH', 'CHEQUE'],
      default: 'RAZORPAY',
    },
    transactionId: { type: String },
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String },
    razorpaySignature: { type: String },
    screenshotUrl: { type: String },
    status: { type: String, enum: ['VERIFIED', 'PENDING', 'REJECTED'], default: 'PENDING' },
    notes: { type: String },
    verifiedAt: { type: String },
    verifiedBy: { type: String },
    is80GEligible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Donation = mongoose.models.Donation || mongoose.model<DonationDocument>('Donation', DonationSchema);
