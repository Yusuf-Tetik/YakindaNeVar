import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

async function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !serviceKey) {
    throw new Error('Supabase env eksik')
  }
  return createClient(url, serviceKey)
}

async function requireAdmin(req: NextRequest) {
  const authHeader = req.headers.get('Authorization') || ''
  if (!authHeader.startsWith('Bearer ')) {
    return { ok: false, error: 'Token eksik' }
  }
  
  const token = authHeader.replace('Bearer ', '')
  const supabase = await getSupabaseAdmin()
  
  // Token'dan user bilgisini al
  const { data: userData, error } = await supabase.auth.getUser(token)
  if (error || !userData?.user) {
    return { ok: false, error: 'Geçersiz token' }
  }
  
  const user = userData.user
  
  // Role kontrolü: app_metadata → user_metadata → users tablosu
  let role: string | undefined = (user as any)?.app_metadata?.role || (user as any)?.user_metadata?.role
  if (!role) {
    const { data: userRow } = await supabase.from('users').select('role').eq('id', user.id).single()
    role = (userRow as any)?.role
  }
  
  if (role !== 'admin') {
    return { ok: false, error: 'Admin yetkisi gerekli' }
  }
  
  return { ok: true }
}

export async function GET(req: NextRequest) {
  try {
    const supabase = await getSupabaseAdmin()
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('start_date', { ascending: true })
      
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Sunucu hatası' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAdmin(req)
    if (!auth.ok) {
      const status = auth.error === 'Token eksik' || auth.error === 'Geçersiz token' ? 401 : 403
      return NextResponse.json({ error: auth.error }, { status })
    }
    
    	const body = await req.json().catch(() => null)
	if (!body?.title || !body?.startDate) {
		return NextResponse.json({ error: 'title ve startDate gerekli' }, { status: 400 })
	}
	
	const supabase = await getSupabaseAdmin()
	const { data, error } = await supabase.from('events').insert({
		title: String(body.title),
		description: body.description ?? null,
		start_date: String(body.startDate),
		end_date: body.endDate && body.endDate.trim() ? body.endDate : null,
		start_time: body.startTime && body.startTime.trim() ? body.startTime : null,  // Başlangıç saati
		end_time: body.endTime && body.endTime.trim() ? body.endTime : null,          // Bitiş saati (opsiyonel)
		location: body.location ?? null,
	}).select('*').single()
    
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    
    return NextResponse.json(data, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Sunucu hatası' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const auth = await requireAdmin(req)
    if (!auth.ok) {
      const status = auth.error === 'Token eksik' || auth.error === 'Geçersiz token' ? 401 : 403
      return NextResponse.json({ error: auth.error }, { status })
    }
    
    const body = await req.json().catch(() => null)
    const id = body?.id
    if (!id) {
      return NextResponse.json({ error: 'id gerekli' }, { status: 400 })
    }
    
    	const patch: Record<string, unknown> = {}
	if (body.title !== undefined) patch.title = body.title
	if (body.description !== undefined) patch.description = body.description
	if (body.startDate !== undefined) patch.start_date = body.startDate
	if (body.endDate !== undefined) patch.end_date = body.endDate && body.endDate.trim() ? body.endDate : null
	if (body.startTime !== undefined) patch.start_time = body.startTime && body.startTime.trim() ? body.startTime : null
	if (body.endTime !== undefined) patch.end_time = body.endTime && body.endTime.trim() ? body.endTime : null
	if (body.location !== undefined) patch.location = body.location
    
    const supabase = await getSupabaseAdmin()
    const { data, error } = await supabase
      .from('events')
      .update(patch)
      .eq('id', id)
      .select('*')
      .single()
      
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Sunucu hatası' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const auth = await requireAdmin(req)
    if (!auth.ok) {
      const status = auth.error === 'Token eksik' || auth.error === 'Geçersiz token' ? 401 : 403
      return NextResponse.json({ error: auth.error }, { status })
    }
    
    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ error: 'id gerekli' }, { status: 400 })
    }
    
    const supabase = await getSupabaseAdmin()
    const { error } = await supabase.from('events').delete().eq('id', id)
    
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Sunucu hatası' }, { status: 500 })
  }
}