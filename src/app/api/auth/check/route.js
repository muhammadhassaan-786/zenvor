import { NextResponse } from 'next/server';
import { userExists } from '@/lib/csvHandler';

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    const exists = userExists(email);
    return NextResponse.json({ exists });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to check email' },
      { status: 500 }
    );
  }
}
