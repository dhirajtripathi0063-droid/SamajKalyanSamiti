import { IUser, IDonation, ICause, IInquiry, IGalleryItem, IOrganizationSettings } from '@/types';

// Default mock organization settings
export const defaultSettings: IOrganizationSettings = {
  orgName: 'Samaj Kalyan Samiti',
  hindiName: 'समाज कल्याण समिति',
  motto: 'Equality • Service • Development',
  mottoHindi: 'समता • सेवा • विकास',
  registrationNumber: 'SKS/REG/1998/UP-4821',
  panNumber: 'AAATS8943K',
  darpanId: 'UP/2021/0284918',
  taxExemption80G: 'CIT(E)/80G/2021-22/A/10492',
  taxExemption12A: 'CIT(E)/12A/2021-22/A/09214',
  upiId: 'samaajkalyaansamiti@ptaxis',
  upiQrUrl: '/images/paytm-qr.jpg',
  phone: '+91 98765 43210',
  alternatePhone: '+91 522 289410',
  email: 'contact@samajkalyansamiti.org',
  address: 'Central Seva Kendra, Civil Lines, Lucknow, Uttar Pradesh - 226001',
  bankDetails: {
    accountName: 'SAMAJ KALYAN SAMITI',
    accountNumber: '92102004819284',
    ifscCode: 'UTIB0000492',
    bankName: 'Axis Bank',
    branch: 'Civil Lines, Lucknow',
  },
  socialLinks: {
    facebook: 'https://www.facebook.com/share/17XtNwpt96/?mibextid=wwXIfr',
    twitter: 'https://twitter.com/samajkalyansamiti',
    instagram: 'https://www.instagram.com/samaaj_kalyaan_samiti?igsh=YWFsMzlxZG93ejl0&utm_source=ig_contact_invite',
    youtube: 'https://youtube.com/channel/UCD5XkfQhUB2DgVKk9q7kk9g?si=cdDT79Q_J1jqbG-J',
    linkedin: 'https://linkedin.com/company/samaj-kalyan-samiti',
  },
};

// Seed Users
export const initialUsers: IUser[] = [
  {
    id: 'user-1',
    name: 'Shri Rajeshwar Nath Sharma',
    email: 'admin@samajkalyan.org',
    role: 'super_admin',
    createdAt: '2024-01-10T10:00:00Z',
  },
  {
    id: 'user-2',
    name: 'Pooja Verma',
    email: 'finance@samajkalyan.org',
    role: 'finance_manager',
    createdAt: '2024-01-15T11:00:00Z',
  },
  {
    id: 'user-3',
    name: 'Amitabh Tripathi',
    email: 'content@samajkalyan.org',
    role: 'content_manager',
    createdAt: '2024-02-01T12:00:00Z',
  },
];

// Seed Causes
export const initialCauses: ICause[] = [
  {
    id: 'cause-1',
    title: 'Gaushala & Sacred Cow Protection',
    slug: 'gaushala-cow-protection',
    category: 'cow_protection',
    shortDescription: 'Providing organic fodder, veterinary healthcare, and sheltered shelter for 3,500+ abandoned and rescued cows.',
    fullDescription: 'Our Gaushalas serve as sanctuaries of compassion. Every day, thousands of indigenous cows (Desi Gir, Sahiwal, and rescued cattle) are provided fresh green fodder, clean water, medical treatment by resident veterinary doctors, and dignified care. Your donation directly funds nutritious feed, medicines, and winter shed maintenance.',
    targetAmount: 2500000,
    raisedAmount: 1845000,
    donorsCount: 842,
    imageUrl: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&q=80&w=1200',
    isFeatured: true,
    isActive: true,
    achievements: [
      '3,500+ cows rescued and lovingly sheltered',
      'Daily 10,000 kg organic green fodder distributed',
      'Mobile veterinary van operational across 40 villages'
    ],
  },
  {
    id: 'cause-2',
    title: 'Shiksha Setu: Child Education & Digital Literacy',
    slug: 'shiksha-setu-child-education',
    category: 'education',
    shortDescription: 'Free high-quality education, school kits, textbooks, and computer training for rural and underprivileged children.',
    fullDescription: 'Education is the ultimate equalizer. Through our 24 grassroots learning centers, we ensure that no child from economically disadvantaged families drops out of school. We provide free school uniforms, backpacks, stationery, digital tablets, and remedial tutoring to over 15,000 girls and boys.',
    targetAmount: 3000000,
    raisedAmount: 2420000,
    donorsCount: 1120,
    imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=1000',
    isFeatured: true,
    isActive: true,
    achievements: [
      '15,200+ students supported across 4 districts',
      '98% pass rate in matriculation examinations',
      '18 rural computer labs built'
    ],
  },
  {
    id: 'cause-3',
    title: 'Arogya Seva: Rural Healthcare & Mobile Clinics',
    slug: 'arogya-seva-healthcare',
    category: 'healthcare',
    shortDescription: 'Free health check-ups, cataract surgeries, maternal nutrition, and life-saving medicines in remote villages.',
    fullDescription: 'Healthcare should not be a luxury. Our doctors travel to underserved rural hamlets holding weekly clinics, distributing free generic medicines, conducting eye screening for elderly villagers, and providing nutritional supplements to pregnant mothers and infants.',
    targetAmount: 2000000,
    raisedAmount: 1390000,
    donorsCount: 630,
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1000',
    isFeatured: true,
    isActive: true,
    achievements: [
      '62,000+ free medical consultations performed',
      '1,450 free cataract surgeries with lens implants',
      'Zero maternal deaths reported in adopted panchayats'
    ],
  },
  {
    id: 'cause-4',
    title: 'Swavalamban: Rural Women Self-Help & Livelihood',
    slug: 'swavalamban-women-empowerment',
    category: 'women_empowerment',
    shortDescription: 'Empowering village women with tailoring centers, handicraft cooperatives, and financial independence.',
    fullDescription: 'When a woman is empowered, the entire household thrives. We run vocational skill training centers in sewing, organic food processing, agarbatti making, and dairy management, facilitating micro-loans and market linkages.',
    targetAmount: 1500000,
    raisedAmount: 980000,
    donorsCount: 415,
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000',
    isFeatured: false,
    isActive: true,
    achievements: [
      '2,800+ women graduated with certified vocational skills',
      '35 active women self-help groups formed',
      'Average household income increase of 45%'
    ],
  },
  {
    id: 'cause-5',
    title: 'Annapurna Seva: Hunger Relief & Daily Langar',
    slug: 'annapurna-seva-hunger-relief',
    category: 'rural_welfare',
    shortDescription: 'Nutritious, hygienic warm meals served daily outside public hospitals and to homeless individuals.',
    fullDescription: 'No one should sleep on an empty stomach. Our community kitchens operate 365 days a year, serving freshly cooked, hot vegetarian meals (dal, rice, roti, sabzi) to daily wage laborers, patients and attendants outside government hospitals.',
    targetAmount: 1800000,
    raisedAmount: 1475000,
    donorsCount: 920,
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1000',
    isFeatured: true,
    isActive: true,
    achievements: [
      'Over 450,000 wholesome meals served to date',
      'Clean RO drinking water stations installed',
      'Zero-waste composting for all food peelings'
    ],
  },
];

// Seed Donations
export const initialDonations: IDonation[] = [
  {
    id: 'don-1',
    receiptNumber: 'SKS-2024-1001',
    donorName: 'Virendra Kumar Singhania',
    email: 'virendra.singhania@gmail.com',
    phone: '+91 98210 11223',
    panNumber: 'BNVPS8492E',
    address: 'Gomti Nagar, Lucknow, UP',
    amount: 11000,
    causeId: 'cause-1',
    causeTitle: 'Gaushala & Sacred Cow Protection',
    frequency: 'one-time',
    paymentMethod: 'UPI_QR',
    transactionId: 'UPI-431809214819',
    status: 'VERIFIED',
    notes: 'Donation for monthly cow fodder support',
    verifiedAt: '2024-11-20T14:30:00Z',
    verifiedBy: 'Pooja Verma',
    createdAt: '2024-11-20T14:15:00Z',
    is80GEligible: true,
  },
  {
    id: 'don-2',
    receiptNumber: 'SKS-2024-1002',
    donorName: 'Ananya Deshmukh',
    email: 'ananya.desh@outlook.com',
    phone: '+91 97112 34567',
    panNumber: 'AZOPD9123M',
    address: 'Andheri West, Mumbai, MH',
    amount: 5100,
    causeId: 'cause-2',
    causeTitle: 'Shiksha Setu: Child Education & Digital Literacy',
    frequency: 'monthly',
    paymentMethod: 'UPI_QR',
    transactionId: 'PAYTM-8941029410',
    status: 'VERIFIED',
    notes: 'Sponsorship for 2 girls annual school kit',
    verifiedAt: '2024-11-21T09:15:00Z',
    verifiedBy: 'Pooja Verma',
    createdAt: '2024-11-21T09:00:00Z',
    is80GEligible: true,
  },
  {
    id: 'don-3',
    receiptNumber: 'SKS-2024-1003',
    donorName: 'Dr. Ramesh Chandra Gupta',
    email: 'rcgupta.medic@gmail.com',
    phone: '+91 94150 99881',
    panNumber: 'ABCPG1122K',
    address: 'Aliganj, Lucknow, UP',
    amount: 25000,
    causeId: 'cause-3',
    causeTitle: 'Arogya Seva: Rural Healthcare & Mobile Clinics',
    frequency: 'one-time',
    paymentMethod: 'BANK_TRANSFER',
    transactionId: 'NEFT-AXIS2419482910',
    status: 'VERIFIED',
    notes: 'Funding for free medicine distribution camp',
    verifiedAt: '2024-11-22T16:00:00Z',
    verifiedBy: 'Shri Rajeshwar Nath Sharma',
    createdAt: '2024-11-22T15:30:00Z',
    is80GEligible: true,
  },
  {
    id: 'don-4',
    receiptNumber: 'SKS-2024-1004',
    donorName: 'Kunal Srivastava',
    email: 'kunal.sri@techsol.com',
    phone: '+91 99887 76655',
    panNumber: 'CRXPS3344F',
    address: 'Sector 62, Noida, UP',
    amount: 2100,
    causeId: 'cause-5',
    causeTitle: 'Annapurna Seva: Hunger Relief & Daily Langar',
    frequency: 'one-time',
    paymentMethod: 'UPI_QR',
    transactionId: 'UPI-432801948512',
    status: 'PENDING',
    notes: 'Verification pending UTR reconciliation',
    createdAt: '2024-11-24T11:20:00Z',
    is80GEligible: true,
  },
  {
    id: 'don-5',
    receiptNumber: 'SKS-2024-1005',
    donorName: 'Sunita Mehra',
    email: 'sunita.mehra44@gmail.com',
    phone: '+91 91234 56780',
    panNumber: 'DFXPM7788P',
    address: 'Indira Nagar, Lucknow, UP',
    amount: 1100,
    causeId: 'cause-1',
    causeTitle: 'Gaushala & Sacred Cow Protection',
    frequency: 'one-time',
    paymentMethod: 'UPI_QR',
    transactionId: 'UPI-432890123984',
    status: 'PENDING',
    notes: 'Submitted via Paytm QR scanner',
    createdAt: '2024-11-24T16:45:00Z',
    is80GEligible: true,
  },
];

// Seed Inquiries
export const initialInquiries: IInquiry[] = [
  {
    id: 'inq-1',
    type: 'volunteer',
    name: 'Rohit Jaiswal',
    email: 'rohit.jaiswal99@gmail.com',
    phone: '+91 98390 12345',
    city: 'Lucknow',
    skills: 'Teaching, Mathematics, Photography',
    message: 'I want to volunteer on weekends at the Shiksha Setu center to teach science and basic computers to kids.',
    status: 'new',
    createdAt: '2024-11-23T10:15:00Z',
  },
  {
    id: 'inq-2',
    type: 'contact',
    name: 'Radha Mohan Saxena',
    email: 'rm.saxena@rediffmail.com',
    phone: '+91 94151 77665',
    subject: 'Organizing Health Camp in Barabanki District',
    message: 'Namaste. We have a cluster of 5 villages in Barabanki that lack access to eye care. Can Samaj Kalyan Samiti organize a mobile clinic there next month?',
    status: 'reviewed',
    createdAt: '2024-11-22T14:40:00Z',
  },
];

// Seed Gallery
export const initialGallery: IGalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Morning Seva at Shri Krishna Gaushala',
    category: 'cow_protection',
    imageUrl: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&q=80&w=1200',
    description: 'Volunteers and caretakers caring for indigenous Desi cows and calves with fresh green fodder and water.',
    date: '15 Nov 2024',
  },
  {
    id: 'gal-2',
    title: 'Free Distribution of Uniforms & School Bags',
    category: 'education',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1200',
    description: 'Over 650 bright young students received academic kits and textbooks for the new academic term.',
    date: '10 Nov 2024',
  },
  {
    id: 'gal-3',
    title: 'Free Cataract Screening & Medical Camp',
    category: 'healthcare',
    imageUrl: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=1200',
    description: 'Senior citizens receiving thorough eye checkups and customized spectacles completely free of cost.',
    date: '02 Nov 2024',
  },
  {
    id: 'gal-4',
    title: 'Daily Langar & Warm Meals Distribution',
    category: 'rural_welfare',
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200',
    description: 'Fresh, nutritious warm meals prepared and served with reverence to hospital patients and attendants.',
    date: '25 Oct 2024',
  },
  {
    id: 'gal-5',
    title: 'Rural Women Tailoring Workshop Graduation',
    category: 'rural_welfare',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200',
    description: 'Graduation ceremony celebrating 80 village women certified as master artisans with sewing certificates.',
    date: '18 Oct 2024',
  },
  {
    id: 'gal-6',
    title: 'Holy Cow Protection & Fodder Seva Camp',
    category: 'cow_protection',
    imageUrl: 'https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?auto=format&fit=crop&q=80&w=1200',
    description: 'Community volunteers gathering to feed and nurture abandoned cattle in the Gaushala pasture grounds.',
    date: '05 Oct 2024',
  },
];

// Persistent In-Memory Store singleton
class MockStore {
  public settings: IOrganizationSettings = { ...defaultSettings };
  public users: IUser[] = [...initialUsers];
  public causes: ICause[] = [...initialCauses];
  public donations: IDonation[] = [...initialDonations];
  public inquiries: IInquiry[] = [...initialInquiries];
  public gallery: IGalleryItem[] = [...initialGallery];

  // Donations helpers
  getDonations(status?: string, causeId?: string, search?: string): IDonation[] {
    let list = [...this.donations];
    if (status && status !== 'ALL') {
      list = list.filter((d) => d.status === status);
    }
    if (causeId && causeId !== 'ALL') {
      list = list.filter((d) => d.causeId === causeId);
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (d) =>
          d.donorName.toLowerCase().includes(q) ||
          d.receiptNumber.toLowerCase().includes(q) ||
          (d.transactionId && d.transactionId.toLowerCase().includes(q)) ||
          d.email.toLowerCase().includes(q) ||
          d.phone.includes(q)
      );
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getDonationById(id: string): IDonation | undefined {
    return this.donations.find((d) => d.id === id || d.receiptNumber === id);
  }

  addDonation(data: Omit<IDonation, 'id' | 'receiptNumber' | 'createdAt'>): IDonation {
    const count = this.donations.length + 1001;
    const year = new Date().getFullYear();
    const newDonation: IDonation = {
      ...data,
      id: `don-${Date.now()}`,
      receiptNumber: `SKS-${year}-${count}`,
      createdAt: new Date().toISOString(),
    };
    this.donations.unshift(newDonation);

    // Also update cause raised amount
    const cause = this.causes.find((c) => c.id === data.causeId);
    if (cause) {
      cause.raisedAmount += data.amount;
      cause.donorsCount += 1;
    }
    return newDonation;
  }

  updateDonationStatus(id: string, status: 'VERIFIED' | 'REJECTED', verifiedBy: string, notes?: string): IDonation | null {
    const don = this.donations.find((d) => d.id === id || d.receiptNumber === id);
    if (!don) return null;
    don.status = status;
    don.verifiedBy = verifiedBy;
    don.verifiedAt = new Date().toISOString();
    if (notes) don.notes = notes;
    return don;
  }

  // Causes helpers
  getCauses(activeOnly: boolean = false): ICause[] {
    if (activeOnly) {
      return this.causes.filter((c) => c.isActive);
    }
    return [...this.causes];
  }

  getCauseBySlug(slug: string): ICause | undefined {
    return this.causes.find((c) => c.slug === slug || c.id === slug);
  }

  addCause(cause: Omit<ICause, 'id' | 'raisedAmount' | 'donorsCount'>): ICause {
    const newCause: ICause = {
      ...cause,
      id: `cause-${Date.now()}`,
      raisedAmount: 0,
      donorsCount: 0,
    };
    this.causes.push(newCause);
    return newCause;
  }

  updateCause(id: string, data: Partial<ICause>): ICause | null {
    const idx = this.causes.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    this.causes[idx] = { ...this.causes[idx], ...data };
    return this.causes[idx];
  }

  // Inquiries helpers
  addInquiry(data: Omit<IInquiry, 'id' | 'createdAt' | 'status'>): IInquiry {
    const newInquiry: IInquiry = {
      ...data,
      id: `inq-${Date.now()}`,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    this.inquiries.unshift(newInquiry);
    return newInquiry;
  }

  updateInquiryStatus(id: string, status: 'new' | 'reviewed' | 'resolved'): IInquiry | null {
    const inq = this.inquiries.find((i) => i.id === id);
    if (!inq) return null;
    inq.status = status;
    return inq;
  }

  // Settings
  updateSettings(data: Partial<IOrganizationSettings>): IOrganizationSettings {
    this.settings = { ...this.settings, ...data };
    return this.settings;
  }

  // Gallery
  addGalleryItem(item: Omit<IGalleryItem, 'id'>): IGalleryItem {
    const newItem: IGalleryItem = {
      ...item,
      id: `gal-${Date.now()}`,
    };
    this.gallery.unshift(newItem);
    return newItem;
  }
}

// Global singleton for Next.js hot reload
declare global {
  // eslint-disable-next-line no-var
  var __samajKalyanStore: MockStore | undefined;
}

if (!global.__samajKalyanStore) {
  global.__samajKalyanStore = new MockStore();
}

export const store = global.__samajKalyanStore;
