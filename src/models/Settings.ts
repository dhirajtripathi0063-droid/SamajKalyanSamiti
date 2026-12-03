import mongoose, { Schema, Document } from 'mongoose';
import { IOrganizationSettings } from '@/types';

export interface SettingsDocument extends IOrganizationSettings, Document {}

const SettingsSchema = new Schema<SettingsDocument>(
  {
    orgName: { type: String, default: 'Samaj Kalyan Samiti' },
    hindiName: { type: String, default: 'समाज कल्याण समिति' },
    motto: { type: String, default: 'Equality • Service • Development' },
    mottoHindi: { type: String, default: 'समता • सेवा • विकास' },
    registrationNumber: { type: String, default: 'SKS/REG/1998/UP-4821' },
    panNumber: { type: String, default: 'AAATS8943K' },
    darpanId: { type: String, default: 'UP/2021/0284918' },
    taxExemption80G: { type: String, default: 'CIT(E)/80G/2021-22/A/10492' },
    taxExemption12A: { type: String, default: 'CIT(E)/12A/2021-22/A/09214' },
    upiId: { type: String, default: 'samaajkalyaansamiti@ptaxis' },
    upiQrUrl: { type: String, default: '/images/paytm-qr.jpg' },
    phone: { type: String, default: '+91 98765 43210' },
    alternatePhone: { type: String, default: '+91 522 289410' },
    email: { type: String, default: 'contact@samajkalyansamiti.org' },
    address: { type: String, default: 'Central Seva Kendra, Civil Lines, Lucknow, Uttar Pradesh - 226001' },
    bankDetails: {
      accountName: { type: String, default: 'SAMAJ KALYAN SAMITI' },
      accountNumber: { type: String, default: '92102004819284' },
      ifscCode: { type: String, default: 'UTIB0000492' },
      bankName: { type: String, default: 'Axis Bank' },
      branch: { type: String, default: 'Civil Lines, Lucknow' },
    },
    socialLinks: {
      facebook: { type: String, default: 'https://www.facebook.com/share/17XtNwpt96/?mibextid=wwXIfr' },
      twitter: { type: String, default: 'https://twitter.com/samajkalyansamiti' },
      instagram: {
        type: String,
        default: 'https://www.instagram.com/samaaj_kalyaan_samiti?igsh=YWFsMzlxZG93ejl0&utm_source=ig_contact_invite',
      },
      youtube: {
        type: String,
        default: 'https://youtube.com/channel/UCD5XkfQhUB2DgVKk9q7kk9g?si=cdDT79Q_J1jqbG-J',
      },
      linkedin: { type: String, default: 'https://linkedin.com/company/samaj-kalyan-samiti' },
    },
  },
  { timestamps: true }
);

export const Settings = mongoose.models.Settings || mongoose.model<SettingsDocument>('Settings', SettingsSchema);
