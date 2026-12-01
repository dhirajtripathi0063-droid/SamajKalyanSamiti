import mongoose, { Schema, Document } from 'mongoose';
import { ICause } from '@/types';

export interface CauseDocument extends Omit<ICause, 'id'>, Document {}

const CauseSchema = new Schema<CauseDocument>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: {
      type: String,
      enum: ['education', 'healthcare', 'cow_protection', 'women_empowerment', 'rural_welfare'],
      required: true,
    },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, required: true },
    targetAmount: { type: Number, required: true },
    raisedAmount: { type: Number, default: 0 },
    donorsCount: { type: Number, default: 0 },
    imageUrl: { type: String, required: true },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    achievements: [{ type: String }],
  },
  { timestamps: true }
);

export const Cause = mongoose.models.Cause || mongoose.model<CauseDocument>('Cause', CauseSchema);
