import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Cause } from '@/models/Cause';

export async function GET(req: Request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const activeOnly = searchParams.get('active') === 'true';

    const query: any = {};
    if (activeOnly) {
      query.isActive = true;
    }

    const causes = await Cause.find(query).sort({ isFeatured: -1, createdAt: 1 });

    const formatted = causes.map((c: any) => ({
      id: c._id.toString(),
      title: c.title,
      slug: c.slug,
      category: c.category,
      shortDescription: c.shortDescription,
      fullDescription: c.fullDescription,
      targetAmount: c.targetAmount,
      raisedAmount: c.raisedAmount || 0,
      donorsCount: c.donorsCount || 0,
      imageUrl: c.imageUrl,
      isFeatured: c.isFeatured,
      isActive: c.isActive,
      achievements: c.achievements || [],
    }));

    return NextResponse.json({ success: true, count: formatted.length, data: formatted });
  } catch (error: any) {
    console.error('Error fetching causes from MongoDB:', error);
    return NextResponse.json({ error: 'Failed to fetch causes' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { title, category, shortDescription, fullDescription, targetAmount, imageUrl, isFeatured, achievements } = body;

    if (!title || !category || !shortDescription || !targetAmount) {
      return NextResponse.json({ error: 'Title, category, description, and target amount are required' }, { status: 400 });
    }

    const slugBase = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const slug = `${slugBase}-${Date.now().toString().slice(-4)}`;

    const newCause = await Cause.create({
      title: title.trim(),
      slug,
      category,
      shortDescription: shortDescription.trim(),
      fullDescription: (fullDescription || shortDescription).trim(),
      targetAmount: Number(targetAmount),
      raisedAmount: 0,
      donorsCount: 0,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&q=80&w=1000',
      isFeatured: Boolean(isFeatured),
      isActive: true,
      achievements: Array.isArray(achievements) ? achievements : [],
    });

    const data = {
      id: newCause._id.toString(),
      title: newCause.title,
      slug: newCause.slug,
      category: newCause.category,
      shortDescription: newCause.shortDescription,
      fullDescription: newCause.fullDescription,
      targetAmount: newCause.targetAmount,
      raisedAmount: newCause.raisedAmount,
      donorsCount: newCause.donorsCount,
      imageUrl: newCause.imageUrl,
      isFeatured: newCause.isFeatured,
      isActive: newCause.isActive,
      achievements: newCause.achievements,
    };

    return NextResponse.json({ success: true, message: 'Initiative created successfully in MongoDB', data }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to create cause in MongoDB' }, { status: 500 });
  }
}
