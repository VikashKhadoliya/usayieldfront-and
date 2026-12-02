import { NextRequest, NextResponse } from 'next/server';
import { fetchBankRateBySlug, recordAffiliateClick } from '@/lib/supabase';
import { BANK_OFFERS } from '@/data/usayieldData';

export const dynamic = 'force-dynamic';

interface RouteContext {
  params: {
    slug: string;
  };
}

export async function GET(req: NextRequest, { params }: RouteContext) {
  const { slug } = params;
  const url = new URL(req.url);
  const sourcePage = url.searchParams.get('from') || req.headers.get('referer') || '/';
  const userState = req.headers.get('x-vercel-ip-country-region') || url.searchParams.get('state') || null;
  const userAgent = req.headers.get('user-agent') || null;
  const referrer = req.headers.get('referer') || null;

  // Lookup destination bank offer
  const bank = await fetchBankRateBySlug(slug);

  let destinationUrl = bank?.affiliateUrl;

  // Fallback to static data if not found in db lookup
  if (!destinationUrl) {
    const fallbackMatch = BANK_OFFERS.find(
      (b) => b.slug === slug || b.id === slug || b.bankName.toLowerCase().includes(slug.toLowerCase())
    );
    destinationUrl = fallbackMatch?.affiliateUrl || 'https://usayield.com';
  }

  // Asynchronously record click event without blocking user redirect
  try {
    await recordAffiliateClick({
      bank_slug: slug,
      source_page: sourcePage,
      user_state: userState,
      referrer: referrer,
      user_agent: userAgent,
    });
  } catch (err) {
    console.error('[Affiliate Redirect] Error logging click:', err);
  }

  // Issue 302 Found redirect to target affiliate url
  return NextResponse.redirect(new URL(destinationUrl), {
    status: 302,
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
