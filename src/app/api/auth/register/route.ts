import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectToDatabase } from '@/lib/mongodb';
import { User } from '@/models/User';
import { generateToken } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { name, email, phone, panNumber, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Name, email, and password are required' }, { status: 400 });
    }

    const normEmail = email.trim().toLowerCase();

    await connectToDatabase();

    // Check if user already exists
    const existing = await User.findOne({ email: normEmail });
    if (existing) {
      return NextResponse.json({ error: 'An account with this email already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUserDoc = await User.create({
      name: name.trim(),
      email: normEmail,
      password: hashedPassword,
      phone: phone ? phone.trim() : undefined,
      panNumber: panNumber ? panNumber.trim().toUpperCase() : undefined,
      role: 'content_manager', // default user role
    });

    const userObj = {
      id: newUserDoc._id.toString(),
      name: newUserDoc.name,
      email: newUserDoc.email,
      role: newUserDoc.role,
      createdAt: newUserDoc.createdAt.toISOString(),
    };

    const token = generateToken(userObj);

    const response = NextResponse.json({
      success: true,
      message: 'Account registered successfully in MongoDB!',
      user: {
        id: userObj.id,
        name: userObj.name,
        email: userObj.email,
        role: userObj.role,
      },
      token,
    }, { status: 201 });

    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Registration failed' }, { status: 500 });
  }
}
