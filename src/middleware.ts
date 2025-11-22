import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const session = request.cookies.get('session')?.value;

  if (!session) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // In a real app, you would decrypt and verify the session here.
  // For this demo, the presence of the cookie is sufficient.

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};
