import mongoose, { Schema, Document } from 'mongoose';
import { IInquiry } from '@/types';

export interface InquiryDocument extends Omit<IInquiry, 'id'>, Document {}

const InquirySchema = new Schema<InquiryDocument>(
  {
    type: { type: String, enum: ['contact', 'volunteer'], required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    subject: { type: String },
    message: { type: String, required: true },
    city: { type: String },
    skills: { type: String },
    status: { type: String, enum: ['new', 'reviewed', 'resolved'], default: 'new' },
  },
  { timestamps: true }
);

export const Inquiry = mongoose.models.Inquiry || mongoose.model<InquiryDocument>('Inquiry', InquirySchema);
