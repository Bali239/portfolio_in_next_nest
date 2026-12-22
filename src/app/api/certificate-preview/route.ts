import { NextRequest, NextResponse } from 'next/server';

const ALLOWED_HOSTS = new Set(['res.cloudinary.com']);

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get('url')?.trim();

  if (!rawUrl) {
    return NextResponse.json({ error: 'Missing url parameter' }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return NextResponse.json({ error: 'Invalid url parameter' }, { status: 400 });
  }

  if (parsed.protocol !== 'https:' || !ALLOWED_HOSTS.has(parsed.hostname)) {
    return NextResponse.json({ error: 'Host not allowed' }, { status: 403 });
  }

  try {
    const upstream = await fetch(parsed.toString(), {
      cache: 'force-cache',
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: 'Unable to load certificate asset' },
        { status: upstream.status },
      );
    }

    const upstreamType = upstream.headers.get('content-type') || '';
    const isPdf =
      upstreamType.includes('application/pdf') ||
      /\.pdf$/i.test(parsed.pathname) ||
      /\/raw\/upload\//i.test(parsed.pathname);

    const contentType = isPdf
      ? 'application/pdf'
      : upstreamType || 'application/octet-stream';

    return new NextResponse(upstream.body, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': isPdf ? 'inline; filename="certificate.pdf"' : 'inline',
        'Cache-Control': 'public, max-age=3600',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch certificate asset' },
      { status: 502 },
    );
  }
}
