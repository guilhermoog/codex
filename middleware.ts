import { NextResponse, type NextRequest } from 'next/server';
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';

const protectedPaths = ['/dashboard', '/booking', '/owner'];

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });
  const {
    data: { user }
  } = await supabase.auth.getUser();

  const path = req.nextUrl.pathname;
  const isProtected = protectedPaths.some((protectedPath) => path.startsWith(protectedPath));

  if (isProtected && !user) {
    const redirectUrl = req.nextUrl.clone();
    redirectUrl.pathname = '/login';
    return NextResponse.redirect(redirectUrl);
  }

  return res;
}

export const config = {
  matcher: ['/dashboard/:path*', '/booking/:path*', '/owner/:path*']
};
