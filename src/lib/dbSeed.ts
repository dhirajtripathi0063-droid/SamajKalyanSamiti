import bcrypt from 'bcryptjs';
import { connectToDatabase } from '@/lib/mongodb';
import { Cause } from '@/models/Cause';
import { User } from '@/models/User';
import { Donation } from '@/models/Donation';
import { Settings } from '@/models/Settings';
import { Gallery } from '@/models/Gallery';
import { initialCauses, initialDonations, defaultSettings } from '@/lib/mockStore';

let isSeeding = false;

export async function ensureDatabaseSeeded() {
  if (isSeeding) return;
  isSeeding = true;

  try {
    await connectToDatabase();

    // 1. Seed Causes if empty
    const causesCount = await Cause.countDocuments();
    if (causesCount === 0) {
      console.log('Seeding initial causes to MongoDB...');
      for (const cause of initialCauses) {
        await Cause.create({
          title: cause.title,
          slug: cause.slug,
          category: cause.category,
          shortDescription: cause.shortDescription,
          fullDescription: cause.fullDescription,
          targetAmount: cause.targetAmount,
          raisedAmount: cause.raisedAmount,
          donorsCount: cause.donorsCount,
          imageUrl: cause.imageUrl,
          isFeatured: cause.isFeatured,
          isActive: cause.isActive,
          achievements: cause.achievements,
        });
      }
      console.log(`Seeded ${initialCauses.length} causes to MongoDB.`);
    }

    // 2. Seed Default Settings if empty
    const settingsCount = await Settings.countDocuments();
    if (settingsCount === 0) {
      console.log('Seeding organization settings to MongoDB...');
      await Settings.create(defaultSettings);
      console.log('Seeded organization settings.');
    }

    // 3. Seed Admin Users if empty
    const usersCount = await User.countDocuments();
    if (usersCount === 0) {
      console.log('Seeding administrative users to MongoDB...');
      const adminPassHash = await bcrypt.hash('Admin@SKS2024#Secure', 10);
      const financePassHash = await bcrypt.hash('Finance@SKS2024#', 10);
      const contentPassHash = await bcrypt.hash('Content@SKS2024#', 10);

      await User.create([
        {
          name: 'Shri Rajeshwar Nath Sharma (Chief Trustee)',
          email: 'admin@samajkalyan.org',
          password: adminPassHash,
          role: 'super_admin',
          phone: '+91 98765 43210',
          panNumber: 'AAATS8943K',
        },
        {
          name: 'Pooja Verma (Accounts Officer)',
          email: 'finance@samajkalyan.org',
          password: financePassHash,
          role: 'finance_manager',
          phone: '+91 98765 43211',
          panNumber: 'ABCDE1234F',
        },
        {
          name: 'Amitabh Tripathi (Media Coordinator)',
          email: 'content@samajkalyan.org',
          password: contentPassHash,
          role: 'content_manager',
          phone: '+91 98765 43212',
          panNumber: 'FGHIJ5678K',
        },
      ]);
      console.log('Seeded 3 admin users to MongoDB.');
    }

    // 4. Seed Initial Donations if empty
    const donationsCount = await Donation.countDocuments();
    if (donationsCount === 0) {
      console.log('Seeding initial verified donations to MongoDB...');
      for (const d of initialDonations) {
        await Donation.create({
          receiptNumber: d.receiptNumber,
          donorName: d.donorName,
          email: d.email,
          phone: d.phone,
          panNumber: d.panNumber,
          address: d.address,
          amount: d.amount,
          causeId: d.causeId,
          causeTitle: d.causeTitle,
          frequency: d.frequency,
          paymentMethod: d.paymentMethod,
          transactionId: d.transactionId,
          status: d.status,
          notes: d.notes,
          verifiedAt: d.verifiedAt,
          verifiedBy: d.verifiedBy,
          is80GEligible: d.is80GEligible,
          createdAt: new Date(d.createdAt),
        });
      }
      console.log(`Seeded ${initialDonations.length} initial donations to MongoDB.`);
    }

    // 5. Seed Gallery Items if empty
    const galleryCount = await Gallery.countDocuments();
    if (galleryCount === 0) {
      console.log('Seeding initial gallery items to MongoDB...');
      const seedGallery = [
        {
          title: 'Daily Seva at Shri Krishna Gaushala',
          category: 'cow_protection',
          imageUrl: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&q=80&w=800',
          description: 'Caretakers and volunteers feeding nutritious green fodder to rescued cows.',
          date: '2024-11-15',
        },
        {
          title: 'Digital Computer Lab Inauguration',
          category: 'education',
          imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
          description: 'Rural children exploring interactive computer learning modules.',
          date: '2024-10-22',
        },
        {
          title: 'Free Cataract Eye Surgery Camp',
          category: 'healthcare',
          imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
          description: 'Specialist ophthalmologists performing eye checkups and free lens implants.',
          date: '2024-09-30',
        },
        {
          title: 'Annapurna Seva Hospital Langar',
          category: 'rural_welfare',
          imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800',
          description: 'Warm vegetarian food distribution outside district government hospital.',
          date: '2024-11-01',
        },
      ];
      await Gallery.insertMany(seedGallery);
      console.log('Seeded gallery items to MongoDB.');
    }
  } catch (err: any) {
    console.error('Error during database seeding:', err.message);
  } finally {
    isSeeding = false;
  }
}
