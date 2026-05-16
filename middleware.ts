import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Only protect /admin routes
  if (pathname.startsWith('/admin')) {
    const adminPassword = request.cookies.get('admin-auth')?.value

    if (!adminPassword || adminPassword !== process.env.ADMIN_PASSWORD) {
      // Redirect to login if not authenticated
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
