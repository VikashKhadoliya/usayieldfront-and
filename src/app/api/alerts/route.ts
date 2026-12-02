import { NextRequest, NextResponse } from 'next/server';
import { saveRateAlert } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, target_apy, state_slug } = body;

    if (!email || typeof email !== 'string' || !isValidEmail(email.trim())) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const parsedApy = target_apy ? parseFloat(target_apy) : 4.50;
    const sanitizedState = state_slug && typeof state_slug === 'string' ? state_slug.trim() : 'all';

    const result = await saveRateAlert({
      email: email.trim().toLowerCase(),
      target_apy: isNaN(parsedApy) ? 4.50 : parsedApy,
      state_slug: sanitizedState,
    });

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Unable to register email alert at this time.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "You're subscribed! We'll alert you the moment top FDIC yields change.",
      id: result.id,
    });
  } catch (err) {
    return NextResponse.json(
      { error: 'Invalid request body.' },
      { status: 400 }
    );
  }
}
