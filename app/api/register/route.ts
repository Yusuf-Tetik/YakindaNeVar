import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null) as { username?: string; email?: string; password?: string } | null
    if (!body?.email || !body?.password || !body?.username) {
      return NextResponse.json({ error: 'email, password, username gerekli' }, { status: 400 })
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    if (!url || !serviceKey) {
      return NextResponse.json({ error: 'Supabase env eksik' }, { status: 500 })
    }

    const admin = createClient(url, serviceKey)

    // 1) Auth'ta kullanıcı oluştur
    const { data: signUpData, error: signUpError } = await admin.auth.admin.createUser({
      email: body.email,
      password: body.password,
      email_confirm: true,
      user_metadata: { username: body.username }
    })
    if (signUpError || !signUpData?.user) {
      return NextResponse.json({ error: signUpError?.message || 'Kullanıcı oluşturulamadı' }, { status: 400 })
    }

    const userId = signUpData.user.id

    // 2) users tablosuna giriş (varsayılan rol: user)
    const { error: insertError } = await admin.from('users').insert({ id: userId, role: 'user' })
    if (insertError) {
      return NextResponse.json({ error: insertError.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}


