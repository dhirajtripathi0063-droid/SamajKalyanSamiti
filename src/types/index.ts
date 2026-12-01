export type UserRole = 'super_admin' | 'finance_manager' | 'content_manager';

export interface IUser {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  createdAt: string;
}

export type DonationStatus = 'VERIFIED' | 'PENDING' | 'REJECTED';
export type PaymentMethod = 'RAZORPAY' | 'UPI_QR' | 'UPI_INTENT' | 'BANK_TRANSFER' | 'CASH' | 'CHEQUE';
export type DonationFrequency = 'one-time' | 'monthly';

export interface IDonation {
  id: string;
  receiptNumber: string;
  donorName: string;
  email: string;
  phone: string;
  panNumber?: string;
  address?: string;
  amount: number;
  causeId: string;
  causeTitle: string;
  frequency: DonationFrequency;
  paymentMethod: PaymentMethod;
  transactionId?: string; // UTR, Razorpay Payment ID, or Ref ID
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  screenshotUrl?: string;
  status: DonationStatus;
  notes?: string;
  verifiedAt?: string;
  verifiedBy?: string;
  createdAt: string;
  is80GEligible: boolean;
}

export interface ICause {
  id: string;
  title: string;
  slug: string;
  category: 'education' | 'healthcare' | 'cow_protection' | 'women_empowerment' | 'rural_welfare';
  shortDescription: string;
  fullDescription: string;
  targetAmount: number;
  raisedAmount: number;
  donorsCount: number;
  imageUrl: string;
  isFeatured: boolean;
  isActive: boolean;
  achievements: string[];
}

export interface IInquiry {
  id: string;
  type: 'contact' | 'volunteer';
  name: string;
  email: string;
  phone: string;
  subject?: string;
  message: string;
  city?: string;
  skills?: string;
  status: 'new' | 'reviewed' | 'resolved';
  createdAt: string;
}

export interface IGalleryItem {
  id: string;
  title: string;
  category: 'education' | 'healthcare' | 'cow_protection' | 'rural_welfare' | 'events';
  imageUrl: string;
  description: string;
  date: string;
}

export interface IOrganizationSettings {
  orgName: string;
  hindiName: string;
  motto: string;
  mottoHindi: string;
  registrationNumber: string;
  panNumber: string;
  darpanId: string;
  taxExemption80G: string;
  taxExemption12A: string;
  upiId: string;
  upiQrUrl: string;
  phone: string;
  alternatePhone: string;
  email: string;
  address: string;
  bankDetails: {
    accountName: string;
    accountNumber: string;
    ifscCode: string;
    bankName: string;
    branch: string;
  };
  socialLinks: {
    facebook: string;
    twitter: string;
    instagram: string;
    youtube: string;
    linkedin: string;
  };
}
