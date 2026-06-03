import { NextResponse } from 'next/server'

const locales = ['ar', 'en']
const defaultLocale = 'ar'

export function middleware(request) {
    const { pathname } = request.nextUrl

    // تجاهل الملفات الثابتة
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/api') ||
        pathname.startsWith('/assets') ||
        pathname.includes('.')
    ) {
        return NextResponse.next()
    }

    const pathnameHasLocale = locales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    )

    // لو فيه /ar في الـ URL، حوله لـ /
    if (pathname.startsWith('/ar')) {
        const newPath = pathname.replace(/^\/ar/, '') || '/'
        return NextResponse.redirect(new URL(newPath, request.url))
    }

    if (!pathnameHasLocale) {
        return NextResponse.rewrite(
            new URL(`/${defaultLocale}${pathname}`, request.url)
        )
    }
}

export const config = {
    matcher: ['/((?!_next|favicon.ico|assets|api).*)'],
}