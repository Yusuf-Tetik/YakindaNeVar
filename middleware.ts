import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

const PUBLIC_PATHS = ['/login', '/register']

export function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl

	// Eğer login/register sayfasındaysak ve token varsa ana sayfaya yönlendir
	if (PUBLIC_PATHS.some(p => pathname.startsWith(p))) {
		const token = request.cookies.get('tlp_token')?.value
		if (token) {
			const url = request.nextUrl.clone()
			url.pathname = '/'
			url.search = ''
			return NextResponse.redirect(url)
		}
		return NextResponse.next()
	}

	// Diğer sayfalar için token yoksa /login'e yönlendir
	const token = request.cookies.get('tlp_token')?.value
	if (!token) {
		const url = request.nextUrl.clone()
		url.pathname = '/login'
		url.search = ''
		return NextResponse.redirect(url)
	}

	// Admin yolları için rol kontrolü
	if (pathname.startsWith('/admin')) {
		const role = request.cookies.get('tlp_role')?.value
		if (role !== 'admin') {
			const url = request.nextUrl.clone()
			url.pathname = '/'
			url.search = ''
			return NextResponse.redirect(url)
		}
	}

	return NextResponse.next()
}

export const config = {
	matcher: [
		// api ve next statik dosyalar hariç tüm yollar
		'/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|assets|.*\\.(?:png|jpg|jpeg|svg|gif|webp|ico|css|js)).*)',
	],
}


