import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/documentos/documento-2.pdf' || pathname === '/mantenimiento-ekop') {
    return NextResponse.redirect(new URL('/menu-ekop', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/documentos/documento-2.pdf', '/mantenimiento-ekop'],
};
