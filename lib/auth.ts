import { createSupabaseClient } from '@/lib/supabase'

export type LoginResult = { success: true; isAdmin?: boolean } | { success: false; error: string }
export type RegisterResult = { success: true } | { success: false; error: string }

const ADMIN_USER = 'admin'
const ADMIN_PASS = 'TCYTETIK'
const ADMIN_PASS_ALT = 'admin'

const turkcellEmailRegex = /^[^@\s]+@turkcell\.com\.tr$/i
const RELAX_EMAIL_DOMAIN = typeof process !== 'undefined' && process.env.NEXT_PUBLIC_RELAX_EMAIL_DOMAIN === 'true'

// Mock/demoları devre dışı bırak - sadece gerçek Supabase auth kullan
const ENABLE_AUTH_MOCK = false

export async function login(params: { email: string; password: string }): Promise<LoginResult> {
	const { email, password } = params

	// Admin mock bypass (regex dışı da çalışmalı)
	// admin/admin → admin; admin/TCYTETIK → normal user
	if (ENABLE_AUTH_MOCK && email === ADMIN_USER && password === ADMIN_PASS_ALT) {
		try {
			if (typeof window !== 'undefined') {
				localStorage.setItem('tlp_token', 'admin_mock_token')
				localStorage.setItem('tlp_role', 'admin')
				document.cookie = `tlp_token=admin_mock_token; Path=/; SameSite=Lax`
				document.cookie = `tlp_role=admin; Path=/; SameSite=Lax`
			}
			return { success: true, isAdmin: true }
		} catch {
			return { success: false, error: 'Yerel oturum hatası' }
		}
	}

	if (ENABLE_AUTH_MOCK && email === ADMIN_USER && password === ADMIN_PASS) {
		try {
			if (typeof window !== 'undefined') {
				localStorage.setItem('tlp_token', 'user_mock_token')
				localStorage.setItem('tlp_role', 'user')
				document.cookie = `tlp_token=user_mock_token; Path=/; SameSite=Lax`
				document.cookie = `tlp_role=user; Path=/; SameSite=Lax`
			}
			return { success: true }
		} catch {
			return { success: false, error: 'Yerel oturum hatası' }
		}
	}

	// Normal kullanıcı için önce domain kontrolü (geliştirmede gevşetilebilir)
	if (!RELAX_EMAIL_DOMAIN && !turkcellEmailRegex.test(email)) {
		return { success: false, error: 'Sadece turkcell.com.tr uzantılı e-posta kabul edilir' }
	}

	// Supabase env varsa gerçek giriş dene, yoksa demo success
	const supabase = createSupabaseClient()
	if (supabase) {
		const { data, error } = await supabase.auth.signInWithPassword({ email, password })
		if (error || !data?.user) {
			return { success: false, error: error?.message ?? 'Giriş başarısız' }
		}
		try {
			// Rolü belirle: app_metadata → user_metadata → profiles tablosu
			// Rolü belirle: app_metadata → user_metadata → users tablosu
			let role: string | undefined = (data.user as any)?.app_metadata?.role || (data.user as any)?.user_metadata?.role
			if (!role) {
				const { data: userRow, error: userError } = await supabase
					.from('users')
					.select('role')
					.eq('id', data.user.id)
					.single()
				role = userError ? undefined : (userRow as any)?.role
			}
			const resolvedRole = role === 'admin' ? 'admin' : 'user'

			if (typeof window !== 'undefined') {
				const token = data.session?.access_token ?? ''
				localStorage.setItem('tlp_token', token)
				localStorage.setItem('tlp_role', resolvedRole)
				// Session cookie - browser close clears
				document.cookie = `tlp_token=${token}; Path=/; SameSite=Lax`
				document.cookie = `tlp_role=${resolvedRole}; Path=/; SameSite=Lax`
			}
			return { success: true, isAdmin: resolvedRole === 'admin' }
		} catch {
			return { success: false, error: 'Yerel oturum hatası' }
		}
	}

	// Demo başarılı giriş (env yoksa)
	if (ENABLE_AUTH_MOCK) {
		try {
			if (typeof window !== 'undefined') {
				localStorage.setItem('tlp_token', 'demo_token')
				localStorage.setItem('tlp_role', 'user')
				// Session cookie - browser close clears
				document.cookie = `tlp_token=demo_token; Path=/; SameSite=Lax`
				document.cookie = `tlp_role=user; Path=/; SameSite=Lax`
			}
			return { success: true }
		} catch {
			return { success: false, error: 'Yerel oturum hatası' }
		}
	}

	return { success: false, error: 'Kimlik doğrulama yapılandırılmamış' }
}

export function hasToken(): boolean {
	if (typeof window === 'undefined') return false
	const token = localStorage.getItem('tlp_token')
	
	// Mock token'ları geçersiz say
	if (token && (token.includes('mock') || token === 'demo_token')) {
		console.log('Mock token bulundu, temizleniyor...')
		localStorage.removeItem('tlp_token')
		localStorage.removeItem('tlp_role')
		document.cookie = 'tlp_token=; Path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT'
		document.cookie = 'tlp_role=; Path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT'
		return false
	}
	
	return Boolean(token && token.trim() && token !== 'undefined' && token !== 'null')
}

export function logout(): void {
	if (typeof window === 'undefined') return
	localStorage.removeItem('tlp_token')
	localStorage.removeItem('tlp_role')
	document.cookie = 'tlp_token=; Path=/; Max-Age=0; SameSite=Lax'
	document.cookie = 'tlp_role=; Path=/; Max-Age=0; SameSite=Lax'
}

export async function getCurrentUser(): Promise<{ username?: string; email?: string } | null> {
	try {
		const supabase = createSupabaseClient()
		if (!supabase) return null

		const { data: { user } } = await supabase.auth.getUser()
		if (!user) return null

		return {
			username: user.user_metadata?.username || user.email?.split('@')[0] || '',
			email: user.email || ''
		}
	} catch {
		return null
	}
}

// Kayıt akışı: Edge Function "register" çağrısı
export async function registerUser(params: { username: string; email: string; password: string }): Promise<RegisterResult> {
	try {
		// Prefer local API route to avoid CORS
		const localRes = await fetch('/api/register', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(params),
		})
		if (localRes.ok) return { success: true }
		
		// If local API failed, show the error
		const localError = await localRes.json().catch(() => null)
		if (localError?.error) {
			return { success: false, error: localError.error }
		}

		// Fallback: call edge function directly if local route not available
		const functionsBase = process.env.NEXT_PUBLIC_FUNCTIONS_URL || `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1`
		if (!functionsBase) return { success: false, error: 'Functions URL yapılandırılmamış' }
		const res = await fetch(`${functionsBase}/register`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'x-client-info': 'tlp',
				'Authorization': `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''}`,
			},
			body: JSON.stringify(params),
		})
		if (!res.ok) {
			const err = await res.json().catch(() => null)
			return { success: false, error: err?.error || 'Kayıt başarısız' }
		}
		return { success: true }
	} catch {
		return { success: false, error: 'Ağ hatası' }
	}
}


