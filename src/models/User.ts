import mongoose, { Schema, Document } from 'mongoose';
import { UserRole } from '@/types';

export interface UserDocument extends Document {
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  phone?: string;
  panNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ['super_admin', 'finance_manager', 'content_manager'],
      default: 'content_manager',
    },
    phone: { type: String, trim: true },
    panNumber: { type: String, trim: true, uppercase: true },
  },
  { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model<UserDocument>('User', UserSchema);
