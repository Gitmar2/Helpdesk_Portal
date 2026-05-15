import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Kailangan ang export na ito
export function proxy(request: NextRequest) {
  console.log("Current Path:", request.nextUrl.pathname);
  return NextResponse.next()
}

// Optional: Dito mo nililimitahan kung saan lang gagana ang middleware
export const config = {
  matcher: ['/dashboard/:path*', '/tickets/:path*'],
}