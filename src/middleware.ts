import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname

  // Check if the path starts with any of the protected routes
  if (path.startsWith('/admin') || 
      path.startsWith('/treinador') || 
      path.startsWith('/membro')) {
    
    // Get the user from cookies
    const user = request.cookies.get('user')

    // If no user is found, redirect to login
    if (!user) {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  return NextResponse.next()
}

// Configure which paths the middleware should run on
export const config = {
  matcher: [
    '/admin/:path*',
    '/treinador/:path*',
    '/membro/:path*'
  ],
} 