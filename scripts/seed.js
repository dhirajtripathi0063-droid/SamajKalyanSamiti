const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {}

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

if (!process.env.MONGODB_URI) {
  const envPath = path.resolve(__dirname, '..', '.env.local');
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
      const match = line.match(/^\s*([^#\s=]+)\s*=\s*(.*)\s*$/);
      if (match) {
        process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
      }
    }
  }
}

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error('Please set MONGODB_URI in .env.local before running the seed script.');
}

async function seed() {
  console.log('Connecting to MongoDB Atlas...');
  await mongoose.connect(uri, {
    dbName: 'samaj_kalyan_db',
    serverSelectionTimeoutMS: 15000,
  });
  console.log('Connected to Atlas successfully!');

  const db = mongoose.connection.db;

  // 1. Causes
  const causesCol = db.collection('causes');
  const causesCount = await causesCol.countDocuments();
  console.log('Current causes count:', causesCount);
  if (causesCount === 0) {
    const causes = [
      {
        title: 'Gaushala & Sacred Cow Protection',
        slug: 'gaushala-cow-protection',
        category: 'cow_protection',
        shortDescription: 'Providing organic fodder, veterinary healthcare, and sheltered shelter for 3,500+ abandoned and rescued cows.',
        fullDescription: 'Our Gaushalas serve as sanctuaries of compassion. Every day, thousands of indigenous cows (Desi Gir, Sahiwal, and rescued cattle) are provided fresh green fodder, clean water, medical treatment by resident veterinary doctors, and dignified care.',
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
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Shiksha Setu: Child Education & Digital Literacy',
        slug: 'shiksha-setu-child-education',
        category: 'education',
        shortDescription: 'Free high-quality education, school kits, textbooks, and computer training for rural and underprivileged children.',
        fullDescription: 'Education is the ultimate equalizer. Through our 24 grassroots learning centers, we ensure that no child from economically disadvantaged families drops out of school.',
        targetAmount: 3000000,
        raisedAmount: 2420000,
        donorsCount: 1120,
        imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1000',
        isFeatured: true,
        isActive: true,
        achievements: [
          '15,200+ students supported across 4 districts',
          '98% pass rate in matriculation examinations',
          '18 rural computer labs built'
        ],
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Arogya Seva: Rural Healthcare & Mobile Clinics',
        slug: 'arogya-seva-healthcare',
        category: 'healthcare',
        shortDescription: 'Free health check-ups, cataract surgeries, maternal nutrition, and life-saving medicines in remote villages.',
        fullDescription: 'Healthcare should not be a luxury. Our doctors travel to underserved rural hamlets holding weekly clinics, distributing free generic medicines, conducting eye screening for elderly villagers.',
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
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Swavalamban: Rural Women Self-Help & Livelihood',
        slug: 'swavalamban-women-empowerment',
        category: 'women_empowerment',
        shortDescription: 'Empowering village women with tailoring centers, handicraft cooperatives, and financial independence.',
        fullDescription: 'When a woman is empowered, the entire household thrives. We run vocational skill training centers in sewing, organic food processing, agarbatti making, and dairy management.',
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
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Annapurna Seva: Hunger Relief & Daily Langar',
        slug: 'annapurna-seva-hunger-relief',
        category: 'rural_welfare',
        shortDescription: 'Nutritious, hygienic warm meals served daily outside public hospitals and to homeless individuals.',
        fullDescription: 'No one should sleep on an empty stomach. Our community kitchens operate 365 days a year, serving freshly cooked, hot vegetarian meals to daily wage laborers, patients and hospital attendants.',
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
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    await causesCol.insertMany(causes);
    console.log('Seeded 5 causes to MongoDB Atlas!');
  }

  // 2. Users (Admin + Staff)
  const usersCol = db.collection('users');
  const usersCount = await usersCol.countDocuments();
  console.log('Current users count:', usersCount);
  if (usersCount === 0) {
    const adminHash = await bcrypt.hash('Admin@SKS2024#Secure', 10);
    const financeHash = await bcrypt.hash('Finance@SKS2024#', 10);
    const contentHash = await bcrypt.hash('Content@SKS2024#', 10);

    const users = [
      {
        name: 'Shri Rajeshwar Nath Sharma (Chief Trustee)',
        email: 'admin@samajkalyan.org',
        password: adminHash,
        role: 'super_admin',
        phone: '+91 98765 43210',
        panNumber: 'AAATS8943K',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Pooja Verma (Accounts Officer)',
        email: 'finance@samajkalyan.org',
        password: financeHash,
        role: 'finance_manager',
        phone: '+91 98765 43211',
        panNumber: 'ABCDE1234F',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Amitabh Tripathi (Media Coordinator)',
        email: 'content@samajkalyan.org',
        password: contentHash,
        role: 'content_manager',
        phone: '+91 98765 43212',
        panNumber: 'FGHIJ5678K',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    await usersCol.insertMany(users);
    console.log('Seeded 3 admin users to MongoDB Atlas!');
  }

  // 3. Settings
  const settingsCol = db.collection('settings');
  const settingsCount = await settingsCol.countDocuments();
  console.log('Current settings count:', settingsCount);
  if (settingsCount === 0) {
    await settingsCol.insertOne({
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
        bankName: 'Axis Bank Ltd.',
        branch: 'Civil Lines, Lucknow'
      },
      socialLinks: {
        facebook: 'https://www.facebook.com/share/17XtNwpt96/?mibextid=wwXIfr',
        twitter: 'https://twitter.com/samajkalyansamiti',
        instagram: 'https://www.instagram.com/samaaj_kalyaan_samiti?igsh=YWFsMzlxZG93ejl0&utm_source=ig_contact_invite',
        youtube: 'https://youtube.com/channel/UCD5XkfQhUB2DgVKk9q7kk9g?si=cdDT79Q_J1jqbG-J',
        linkedin: 'https://linkedin.com/company/samaj-kalyan-samiti'
      },
      createdAt: new Date(),
      updatedAt: new Date()
    });
    console.log('Seeded organization settings to MongoDB Atlas!');
  }

  // 4. Initial Donations
  const donationsCol = db.collection('donations');
  const donationsCount = await donationsCol.countDocuments();
  console.log('Current donations count:', donationsCount);
  if (donationsCount === 0) {
    const donations = [
      {
        receiptNumber: 'SKS-80G-2024-0081',
        donorName: 'Virendra K. Singhania',
        email: 'vksinghania@yahoo.com',
        phone: '+91 98390 12894',
        panNumber: 'AAAPS4891Q',
        address: 'Sector B, Aliganj, Lucknow, UP',
        amount: 25000,
        causeId: 'cause-1',
        causeTitle: 'Gaushala & Sacred Cow Protection',
        frequency: 'one-time',
        paymentMethod: 'UPI_QR',
        transactionId: 'UPI/402819028192',
        status: 'VERIFIED',
        notes: 'Annual Seva donation for Desi cow green fodder',
        verifiedAt: new Date().toISOString(),
        verifiedBy: 'Pooja Verma (Accounts Officer)',
        is80GEligible: true,
        createdAt: new Date(Date.now() - 3600000 * 4),
        updatedAt: new Date(Date.now() - 3600000 * 4)
      },
      {
        receiptNumber: 'SKS-80G-2024-0082',
        donorName: 'Dr. Ramesh Chandra Gupta',
        email: 'dr.rcgupta@gmail.com',
        phone: '+91 94150 94821',
        panNumber: 'ABCPG9012K',
        address: 'Civil Lines, Kanpur, UP',
        amount: 15000,
        causeId: 'cause-3',
        causeTitle: 'Arogya Seva: Rural Healthcare & Mobile Clinics',
        frequency: 'one-time',
        paymentMethod: 'BANK_TRANSFER',
        transactionId: 'AXIS/NEFT/098412849',
        status: 'VERIFIED',
        notes: 'Sponsorship for 10 elderly cataract lens implants',
        verifiedAt: new Date().toISOString(),
        verifiedBy: 'Shri Rajeshwar Nath Sharma',
        is80GEligible: true,
        createdAt: new Date(Date.now() - 3600000 * 12),
        updatedAt: new Date(Date.now() - 3600000 * 12)
      },
      {
        receiptNumber: 'SKS-80G-2024-0083',
        donorName: 'Ananya Deshmukh',
        email: 'ananya.deshmukh@outlook.com',
        phone: '+91 98200 48192',
        panNumber: 'BQEPD4819R',
        address: 'Bandra West, Mumbai, MH',
        amount: 5100,
        causeId: 'cause-2',
        causeTitle: 'Shiksha Setu: Child Education & Digital Literacy',
        frequency: 'monthly',
        paymentMethod: 'UPI_INTENT',
        transactionId: 'PAYTM/4910284920',
        status: 'VERIFIED',
        notes: 'Monthly sponsorship for rural child computer education',
        verifiedAt: new Date().toISOString(),
        verifiedBy: 'Pooja Verma (Accounts Officer)',
        is80GEligible: true,
        createdAt: new Date(Date.now() - 3600000 * 24),
        updatedAt: new Date(Date.now() - 3600000 * 24)
      },
      {
        receiptNumber: 'SKS-80G-2024-0084',
        donorName: 'Kunal Srivastava',
        email: 'kunal.sri@techcorp.in',
        phone: '+91 99180 34812',
        amount: 2100,
        causeId: 'cause-5',
        causeTitle: 'Annapurna Seva: Hunger Relief & Daily Langar',
        frequency: 'one-time',
        paymentMethod: 'UPI_QR',
        transactionId: 'UPI/439102948192',
        status: 'PENDING',
        notes: 'Awaiting 12-digit UTR bank reconciliation',
        is80GEligible: false,
        createdAt: new Date(Date.now() - 3600000 * 3),
        updatedAt: new Date(Date.now() - 3600000 * 3)
      }
    ];
    await donationsCol.insertMany(donations);
    console.log('Seeded initial donations to MongoDB Atlas!');
  }

  // 5. Inquiries
  const inquiriesCol = db.collection('inquiries');
  const inquiriesCount = await inquiriesCol.countDocuments();
  console.log('Current inquiries count:', inquiriesCount);
  if (inquiriesCount === 0) {
    const inquiries = [
      {
        type: 'volunteer',
        name: 'Aditya Narain Saxena',
        email: 'aditya.saxena@gmail.com',
        phone: '+91 98380 91823',
        message: 'Interested in joining weekend teaching seva for rural children in computer labs.',
        city: 'Lucknow',
        skills: 'Computer Science, English Teaching',
        status: 'new',
        createdAt: new Date(Date.now() - 3600000 * 8),
        updatedAt: new Date(Date.now() - 3600000 * 8)
      },
      {
        type: 'contact',
        name: 'Sunita Mehra',
        email: 'sunita.mehra@rediffmail.com',
        phone: '+91 94500 12890',
        subject: 'Donating 500 kg green fodder for Gaushala',
        message: 'We wish to deliver green chari from our farm for Shri Krishna Gaushala on upcoming Ekadashi.',
        status: 'reviewed',
        createdAt: new Date(Date.now() - 3600000 * 36),
        updatedAt: new Date(Date.now() - 3600000 * 36)
      }
    ];
    await inquiriesCol.insertMany(inquiries);
    console.log('Seeded inquiries to MongoDB Atlas!');
  }

  console.log('ALL MONGODB COLLECTIONS SEEDED AND READY!');
  await mongoose.disconnect();
}

seed().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
