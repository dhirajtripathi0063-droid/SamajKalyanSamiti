import mongoose, { Schema, Document } from 'mongoose';
import { IGalleryItem } from '@/types';

export interface GalleryDocument extends Omit<IGalleryItem, 'id'>, Document {}

const GallerySchema = new Schema<GalleryDocument>(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ['education', 'healthcare', 'cow_protection', 'rural_welfare', 'events'],
      required: true,
    },
    imageUrl: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: String, required: true },
  },
  { timestamps: true }
);

export const Gallery = mongoose.models.Gallery || mongoose.model<GalleryDocument>('Gallery', GallerySchema);
