import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Inquiry } from '@/models/Inquiry';

export async function GET() {
  try {
    await connectToDatabase();
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });

    const formatted = inquiries.map((i: any) => ({
      id: i._id.toString(),
      type: i.type,
      name: i.name,
      email: i.email,
      phone: i.phone,
      subject: i.subject,
      message: i.message,
      city: i.city,
      skills: i.skills,
      status: i.status,
      createdAt: i.createdAt ? i.createdAt.toISOString() : new Date().toISOString(),
    }));

    return NextResponse.json({ success: true, count: formatted.length, data: formatted });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to fetch inquiries from MongoDB' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { type, name, email, phone, subject, message, city, skills } = body;

    if (!name || !email || !phone || !message) {
      return NextResponse.json({ error: 'Name, email, phone, and message are required' }, { status: 400 });
    }

    const newInquiryDoc = await Inquiry.create({
      type: type || 'contact',
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      subject: subject ? subject.trim() : undefined,
      message: message.trim(),
      city: city ? city.trim() : undefined,
      skills: skills ? skills.trim() : undefined,
      status: 'new',
    });

    const data = {
      id: newInquiryDoc._id.toString(),
      type: newInquiryDoc.type,
      name: newInquiryDoc.name,
      email: newInquiryDoc.email,
      phone: newInquiryDoc.phone,
      subject: newInquiryDoc.subject,
      message: newInquiryDoc.message,
      status: newInquiryDoc.status,
      createdAt: newInquiryDoc.createdAt.toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: type === 'volunteer'
        ? 'Volunteer application received! We will connect soon.'
        : 'Message sent successfully. Our team will get back to you shortly.',
      data,
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to submit inquiry to MongoDB' }, { status: 500 });
  }
}
