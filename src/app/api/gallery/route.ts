import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Gallery } from '@/models/Gallery';
import { initialGallery } from '@/lib/mockStore';

export async function GET(req: Request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');

    const query: any = {};
    if (category && category !== 'ALL') {
      query.category = category;
    }

    let items = await Gallery.find(query).sort({ createdAt: -1 });

    if (items.length === 0 && !category) {
      // Return initial gallery if empty
      return NextResponse.json({ success: true, count: initialGallery.length, data: initialGallery });
    }

    const formatted = items.map((g: any) => ({
      id: g._id.toString(),
      title: g.title,
      category: g.category,
      imageUrl: g.imageUrl,
      description: g.description,
      date: g.date,
    }));

    return NextResponse.json({ success: true, count: formatted.length, data: formatted });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to fetch gallery items' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { title, category, imageUrl, description, date } = body;

    if (!title || !imageUrl) {
      return NextResponse.json({ error: 'Title and image URL are required' }, { status: 400 });
    }

    const newItem = await Gallery.create({
      title: title.trim(),
      category: category || 'events',
      imageUrl: imageUrl.trim(),
      description: description ? description.trim() : title.trim(),
      date: date || new Date().toISOString().slice(0, 10),
    });

    return NextResponse.json({
      success: true,
      message: 'Photo added to gallery in MongoDB!',
      data: {
        id: newItem._id.toString(),
        title: newItem.title,
        category: newItem.category,
        imageUrl: newItem.imageUrl,
        description: newItem.description,
        date: newItem.date,
      },
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to add gallery item' }, { status: 500 });
  }
}
