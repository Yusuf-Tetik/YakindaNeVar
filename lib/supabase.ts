import { createClient, type SupabaseClient } from '@supabase/supabase-js'

declare global {
	// eslint-disable-next-line no-var
	var __supabaseClient: SupabaseClient | undefined
}

export function createSupabaseClient() {
	const url = process.env.NEXT_PUBLIC_SUPABASE_URL
	const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
	if (!url || !anonKey) return null
	if (!globalThis.__supabaseClient) {
		globalThis.__supabaseClient = createClient(url, anonKey)
	}
	return globalThis.__supabaseClient
}


