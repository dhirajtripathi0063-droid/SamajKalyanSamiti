import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Donation } from '@/models/Donation';
import { Cause } from '@/models/Cause';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectToDatabase();

    const donations = await Donation.find();
    const verified = donations.filter((d: any) => d.status === 'VERIFIED');
    const pending = donations.filter((d: any) => d.status === 'PENDING');

    const totalRaised = verified.reduce((acc: number, curr: any) => acc + (curr.amount || 0), 0);
    const pendingAmount = pending.reduce((acc: number, curr: any) => acc + (curr.amount || 0), 0);
    const totalDonors = new Set(donations.map((d: any) => d.email)).size;

    const causes = await Cause.find();

    const causeStats = causes.map((c: any) => {
      const target = c.targetAmount || 1;
      const raised = c.raisedAmount || 0;
      return {
        id: c._id.toString(),
        title: c.title,
        category: c.category,
        target,
        raised,
        donors: c.donorsCount || 0,
        percentage: Math.min(100, Math.round((raised / target) * 100)),
      };
    });

    return NextResponse.json({
      success: true,
      stats: {
        totalRaised,
        pendingAmount,
        totalDonationsCount: donations.length,
        verifiedCount: verified.length,
        pendingCount: pending.length,
        totalDonors,
        livesImpacted: 48500,
        villagesReached: 125,
        cowsSheltered: 3500,
        childrenEducated: 15200,
        causeStats,
      },
    });
  } catch (error: any) {
    console.error('Error fetching stats from MongoDB:', error);
    return NextResponse.json({ error: 'Failed to fetch statistics from MongoDB' }, { status: 500 });
  }
}
