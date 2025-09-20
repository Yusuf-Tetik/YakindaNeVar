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

async function getCurrentUser(req: NextRequest) {
  const authHeader = req.headers.get('Authorization') || ''
  if (!authHeader.startsWith('Bearer ')) {
    return { ok: false, error: 'Token eksik' }
  }
  
  const token = authHeader.replace('Bearer ', '')
  const supabase = await getSupabaseAdmin()
  
  const { data: userData, error } = await supabase.auth.getUser(token)
  if (error || !userData?.user) {
    return { ok: false, error: 'Geçersiz token' }
  }
  
  return { ok: true, user: userData.user }
}

export async function POST(req: NextRequest) {
	try {
		const userCheck = await getCurrentUser(req)
		if (!userCheck.ok) {
			return NextResponse.json({ success: false, error: userCheck.error }, { status: 401 })
		}
		
		const body = await req.json().catch(() => null)
		if (!body?.trainingId) {
			return NextResponse.json({ success: false, error: 'trainingId gerekli' }, { status: 400 })
		}
		
		const userId = userCheck.user!.id
		const trainingId = String(body.trainingId)
		
		const supabase = await getSupabaseAdmin()
		
		try {
			// Mevcut aktif katılımı kontrol et (joined=true olanları)
			const { data: activeParticipation, error: selectError } = await supabase
				.from('training_participants')
				.select('*')
				.eq('user_id', userId)
				.eq('training_id', trainingId)
				.eq('joined', true)
				.maybeSingle()
			
			if (selectError) {
				console.error('Select error:', selectError)
				return NextResponse.json({ 
					success: false, 
					error: 'Database sorgu hatası: ' + selectError.message
				}, { status: 500 })
			}
			
			if (activeParticipation) {
				// Kullanıcı zaten katılmış - katılımı iptal et
				const { error } = await supabase
					.from('training_participants')
					.update({ joined: false })
					.eq('user_id', userId)
					.eq('training_id', trainingId)
				
				if (error) {
					console.error('Update error:', error)
					return NextResponse.json({ success: false, error: error.message }, { status: 500 })
				}
				
				return NextResponse.json({ 
					success: true, 
					message: 'Eğitimden ayrıldınız',
					joined: false 
				})
			} else {
				// Kullanıcı katılmamış - kontrol et: daha önce kayıt var mı?
				const { data: existingRecord } = await supabase
					.from('training_participants')
					.select('*')
					.eq('user_id', userId)
					.eq('training_id', trainingId)
					.maybeSingle()
				
				if (existingRecord) {
					// Eski kayıt var ama joined=false - joined=true yap
					const { error } = await supabase
						.from('training_participants')
						.update({ joined: true })
						.eq('user_id', userId)
						.eq('training_id', trainingId)
					
					if (error) {
						console.error('Update error:', error)
						return NextResponse.json({ success: false, error: error.message }, { status: 500 })
					}
				} else {
					// Hiç kayıt yok - yeni kayıt ekle
					const { error } = await supabase
						.from('training_participants')
						.insert({
							user_id: userId,
							training_id: trainingId,
							joined: true
						})
					
					if (error) {
						console.error('Insert error:', error)
						return NextResponse.json({ success: false, error: error.message }, { status: 500 })
					}
				}
				
				return NextResponse.json({ 
					success: true, 
					message: 'Eğitime katıldınız',
					joined: true 
				})
			}
		} catch (err: any) {
			console.error('Database operation failed:', err)
			return NextResponse.json({ 
				success: false, 
				error: 'Database hatası: ' + (err.message || 'Bilinmeyen hata')
			}, { status: 500 })
		}
	} catch (err: any) {
		return NextResponse.json({ success: false, error: err.message || 'Sunucu hatası' }, { status: 500 })
	}
}