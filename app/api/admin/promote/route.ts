import { NextRequest } from 'next/server'
import { createClient } from '@supabase/supabase-js'

type Body = { email?: string; id?: string }

export async function POST(req: NextRequest) {
	const secret = process.env.ADMIN_SETUP_SECRET
	if (!secret) {
		return new Response(JSON.stringify({ error: 'ADMIN_SETUP_SECRET missing' }), { status: 500, headers: { 'Content-Type': 'application/json' } })
	}
	const provided = req.headers.get('x-admin-setup-secret') || ''
	if (provided !== secret) {
		return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403, headers: { 'Content-Type': 'application/json' } })
	}

	const url = process.env.NEXT_PUBLIC_SUPABASE_URL
	const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
	if (!url || !serviceKey) {
		return new Response(JSON.stringify({ error: 'Supabase env vars missing' }), { status: 500, headers: { 'Content-Type': 'application/json' } })
	}

	const body = (await req.json().catch(() => null)) as Body | null
	if (!body || (!body.email && !body.id)) {
		return new Response(JSON.stringify({ error: 'email or id required' }), { status: 400, headers: { 'Content-Type': 'application/json' } })
	}

	const admin = createClient(url, serviceKey)

	let userId = body.id?.trim()
	let email = body.email?.trim()

	if (!userId) {
		// Try to find user by email (iterate pages for simplicity)
		if (!email) {
			return new Response(JSON.stringify({ error: 'email required when id missing' }), { status: 400, headers: { 'Content-Type': 'application/json' } })
		}
		let page = 1
		const perPage = 1000
		while (!userId) {
			const { data, error } = await admin.auth.admin.listUsers({ page, perPage })
			if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } })
			const found = data.users.find(u => (u.email || '').toLowerCase() === email!.toLowerCase())
			if (found) {
				userId = found.id
				email = found.email || email
				break
			}
			if (data.users.length < perPage) break
			page += 1
		}
		if (!userId) {
			return new Response(JSON.stringify({ error: 'User not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } })
		}
	}

	// Update auth metadata to include role=admin
	{
		const { error } = await admin.auth.admin.updateUserById(userId, {
			app_metadata: { role: 'admin' },
			user_metadata: { role: 'admin' },
		})
		if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } })
	}

	// Upsert into users table (only role kept)
	{
		const { error } = await admin.from('users').upsert({
			id: userId,
			role: 'admin',
		}, { onConflict: 'id' })
		if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } })
	}

	return new Response(JSON.stringify({ success: true, id: userId, email }), { headers: { 'Content-Type': 'application/json' } })
}


