import { EventItem, TrainingItem } from '@/lib/types'

const API_URL = process.env.NEXT_PUBLIC_API_URL

// Mock data removed - now using database only

export async function getEvents(): Promise<EventItem[]> {
	// Supabase varsa doğrudan tablodan oku
	try {
		const { createSupabaseClient } = await import('@/lib/supabase')
		const sb = createSupabaseClient()
		if (sb) {
			const { data, error } = await sb
				.from('events')
				.select('*')
				.order('start_date', { ascending: true })
			if (error) {
				console.warn('Supabase events fetch error:', error)
				return []
			}
			if (!Array.isArray(data)) return []
			const mapped: EventItem[] = data.map((row: any) => ({
				id: String(row.id),
				title: row.title,
				description: row.description ?? undefined,
				startDate: row.start_date ?? row.startDate ?? row.start ?? new Date().toISOString(),
				endDate: row.end_date ?? row.endDate ?? row.end ?? undefined,
				startTime: row.start_time ?? row.startTime ?? undefined,
				endTime: row.end_time ?? row.endTime ?? undefined,
				location: row.location ?? undefined,
			}))
			return mapped
		}
	} catch (err) {
		console.warn('Supabase client error:', err)
	}

	// Edge Function/harici API varsa oradan oku
	try {
		const fn = process.env.NEXT_PUBLIC_FUNCTIONS_URL
		if (fn) {
			const res = await fetch(`${fn}/events`, { cache: 'no-store' })
			if (res.ok) {
				const data = (await res.json()) as EventItem[]
				return Array.isArray(data) ? data : []
			}
		}
	} catch (err) {
		console.warn('Edge function fetch error:', err)
	}

	// Geriye dönük: mevcut API_URL rotası
	if (API_URL) {
		try {
			const res = await fetch(`${API_URL}/events`, { cache: 'no-store' })
			if (!res.ok) return []
			const data = (await res.json()) as EventItem[]
			return Array.isArray(data) ? data : []
		} catch (err) {
			console.warn('API_URL fetch error:', err)
			return []
		}
	}

	return []
}

export async function getTrainings(): Promise<TrainingItem[]> {
	console.log('🚀 getTrainings CALLED AT:', new Date().toISOString())
	// Supabase varsa doğrudan tablodan oku
	try {
		const { createSupabaseClient } = await import('@/lib/supabase')
		const sb = createSupabaseClient()
		if (sb) {
			// Get current user if logged in
			let currentUserId = null
			try {
				// Priority 1: SSR fallback - cookie'deki token ile userId çöz (en güvenilir)
				if (typeof window === 'undefined') {
					try {
						const { headers: getHeaders } = await import('next/headers')
						const cookies = getHeaders().get('cookie') || ''
						const token = cookies
							.split(';')
							.map(c => c.trim())
							.find(c => c.startsWith('tlp_token='))
							?.split('=')[1] || ''
						const url = process.env.NEXT_PUBLIC_SUPABASE_URL
						const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
						if (token && url && serviceKey) {
							const { createClient } = await import('@supabase/supabase-js')
							const admin = createClient(url, serviceKey)
							const { data: userData } = await admin.auth.getUser(token)
							currentUserId = userData?.user?.id || null
							console.log('SSR: Got user ID from cookie token:', currentUserId)
						}
					} catch {}
				}
				
				// Priority 2: Server-side session kontrolü
				if (!currentUserId) {
					const { data: { session } } = await sb.auth.getSession()
					currentUserId = session?.user?.id || null
					console.log('Got user ID from session:', currentUserId)
				}
				
				// Priority 3: User kontrolü
				if (!currentUserId) {
					const { data: { user } } = await sb.auth.getUser()
					currentUserId = user?.id || null
					console.log('Got user ID from getUser:', currentUserId)
				}
				
				console.log('getTrainings - FINAL Current user ID:', currentUserId)
			} catch (err) {
				console.warn('Auth check failed:', err)
				// User not logged in, continue without user-specific data
			}
			
			// Get all trainings first - cache kırması için timestamp ekle
			console.log('🔄 FETCHING TRAININGS AT:', new Date().toISOString())
			const { data: trainingsData, error: trainingsError } = await sb
				.from('trainings')
				.select('*')
				.order('date', { ascending: true })
			
			if (trainingsError) {
				console.warn('Supabase trainings fetch error:', trainingsError)
				return []
			}
			if (!Array.isArray(trainingsData)) return []
			
			// Get user's participation data if logged in
			let userParticipations: any[] = []
			if (currentUserId) {
				console.log('Fetching participations for user:', currentUserId)
				let participationData: any[] | null = null
				let participationError: any = null
				if (typeof window === 'undefined' && process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
					try {
						const { createClient } = await import('@supabase/supabase-js')
						const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
						const { data, error } = await admin
							.from('training_participants')
							.select('training_id, joined')
							.eq('user_id', currentUserId)
							.eq('joined', true)
						participationData = data || []
						participationError = error
					} catch (e) {
						participationError = e
					}
				}
				if (!participationData) {
					const { data, error } = await sb
						.from('training_participants')
						.select('training_id, joined')
						.eq('user_id', currentUserId)
						.eq('joined', true)
					participationData = data || []
					participationError = error
				}
				if (participationError) {
					console.error('Participation fetch error:', participationError)
				} else {
					userParticipations = participationData || []
					console.log('User participations:', userParticipations)
				}
			}
			
			const mapped: TrainingItem[] = trainingsData.map((row: any) => {
				// Check if current user has joined this training
				const userJoined = currentUserId 
					? userParticipations.some((p: any) => p.training_id === row.id && p.joined === true)
					: false
				
				console.log(`Training ${row.id} (${row.title}): userJoined=${userJoined}, currentUserId=${currentUserId}, participations:`, 
					userParticipations.filter(p => p.training_id === row.id))
				
				return {
					id: String(row.id),
					title: row.title,
					description: row.description ?? undefined,
					date: row.date ?? row.training_date ?? new Date().toISOString(),
					startTime: row.start_time ?? row.startTime ?? undefined,
					endTime: row.end_time ?? row.endTime ?? undefined,
					location: row.location ?? undefined,
					joined: userJoined,
				}
			})
			return mapped
		}
	} catch (err) {
		console.warn('Supabase client error:', err)
	}

	// Edge Function/harici API varsa oradan oku
	try {
		const fn = process.env.NEXT_PUBLIC_FUNCTIONS_URL
		if (fn) {
			const res = await fetch(`${fn}/trainings`, { cache: 'no-store' })
			if (res.ok) {
				const data = (await res.json()) as TrainingItem[]
				return Array.isArray(data) ? data : []
			}
		}
	} catch (err) {
		console.warn('Edge function fetch error:', err)
	}

	// Geriye dönük: mevcut API_URL rotası
	if (API_URL) {
		try {
			const res = await fetch(`${API_URL}/trainings`, { cache: 'no-store' })
			if (!res.ok) return []
			const data = (await res.json()) as TrainingItem[]
			return Array.isArray(data) ? data : []
		} catch (err) {
			console.warn('API_URL fetch error:', err)
			return []
		}
	}

	return []
}

export async function toggleParticipation(trainingId: string): Promise<{ success: boolean; message: string; joined?: boolean }> {
	try {
		// Get auth token from localStorage or cookies
		let token = ''
		if (typeof window !== 'undefined') {
			token = localStorage.getItem('tlp_token') || ''
			if (!token) {
				// Try to get from cookies
				const cookies = document.cookie.split(';')
				const tokenCookie = cookies.find(c => c.trim().startsWith('tlp_token='))
				if (tokenCookie) {
					token = tokenCookie.split('=')[1]
				}
			}
		}
		
		if (!token) {
			return { success: false, message: 'Giriş yapmanız gerekiyor' }
		}
		
		const res = await fetch('/api/katilim-toggle', {
			method: 'POST',
			headers: { 
				'Content-Type': 'application/json',
				'Authorization': `Bearer ${token}`
			},
			body: JSON.stringify({ trainingId }),
			cache: 'no-store',
		})
		
		const data = await res.json().catch(() => ({}))
		
		if (!res.ok) {
			return { success: false, message: data?.error || 'İşlem başarısız' }
		}
		
		return { 
			success: true, 
			message: data?.message ?? 'Güncellendi',
			joined: data?.joined
		}
	} catch (err: any) {
		return { success: false, message: err.message || 'Ağ hatası' }
	}
}