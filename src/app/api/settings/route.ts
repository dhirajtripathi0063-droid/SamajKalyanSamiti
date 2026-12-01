import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Settings } from '@/models/Settings';
import { defaultSettings } from '@/lib/mockStore';

export async function GET() {
  try {
    await connectToDatabase();
    let settingsDoc = await Settings.findOne();
    if (!settingsDoc) {
      settingsDoc = await Settings.create(defaultSettings);
    }
    return NextResponse.json({ success: true, data: settingsDoc });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to load organization settings from MongoDB' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();

    const updated = await Settings.findOneAndUpdate({}, { $set: body }, { new: true, upsert: true });

    return NextResponse.json({
      success: true,
      message: 'Organization settings updated successfully in MongoDB!',
      data: updated,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update settings' }, { status: 500 });
  }
}
