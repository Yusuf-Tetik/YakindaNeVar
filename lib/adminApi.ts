export type AdminEvent = {
  id: string
  title: string
  description?: string
  startDate: string
  endDate?: string
  startTime?: string
  endTime?: string
  location?: string
}

export type AdminTraining = {
  id: string
  title: string
  description?: string
  date: string
  startTime?: string  // Başlangıç saati (HH:mm)
  endTime?: string    // Bitiş saati (HH:mm)
  location?: string
}

function getFunctionsBase(): string {
  // Prefer Next.js local proxy to avoid CORS
  return '/api/admin'
}

async function getAuthHeader(): Promise<string | undefined> {
  try {
    if (typeof window === 'undefined') return undefined
    
    let token = localStorage.getItem('tlp_token')
    if (!token) return undefined
    
    // Mock token desteği kaldırıldı - sadece gerçek Supabase token'ları
    
    // Gerçek Supabase token'ı için geçerlilik kontrolü
    try {
      const { createSupabaseClient } = await import('@/lib/supabase')
      const supabase = createSupabaseClient()
      if (supabase) {
        const { data: { user }, error } = await supabase.auth.getUser(token)
        if (error || !user) {
          // Token geçersiz, yeniden giriş gerekli
          console.warn('Token geçersiz, temizleniyor:', error?.message)
          localStorage.removeItem('tlp_token')
          localStorage.removeItem('tlp_role')
          document.cookie = 'tlp_token=; Path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT'
          document.cookie = 'tlp_role=; Path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT'
          return undefined
        }
        
        // Token geçerli, güncel session token'ını al
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.access_token && session.access_token !== token) {
          // Yeni token'ı kaydet
          token = session.access_token
          localStorage.setItem('tlp_token', token)
          document.cookie = `tlp_token=${token}; Path=/; SameSite=Lax`
        }
      }
    } catch (err) {
      console.warn('Token kontrolü başarısız:', err)
    }
    
    return token ? `Bearer ${token}` : undefined
  } catch {
    return undefined
  }
}

// Events
export async function listEventsAdmin(): Promise<AdminEvent[]> {
  const base = getFunctionsBase()
  const authHeader = await getAuthHeader()
  if (!authHeader) {
    throw new Error('Oturum süresi doldu. Lütfen tekrar giriş yapın.')
  }
  
  const res = await fetch(`${base}/events`, {
    method: 'GET',
    headers: {
      'Authorization': authHeader
    },
    cache: 'no-store',
  })
  if (!res.ok) throw new Error((await res.json().catch(() => ({} as any)))?.error || 'Listeleme başarısız')
  const rows = await res.json()
  return (rows as any[]).map(r => ({
    id: String(r.id),
    title: r.title,
    description: r.description ?? undefined,
    startDate: r.start_date ?? r.startDate,
    endDate: r.end_date ?? r.endDate ?? undefined,
    startTime: r.start_time ?? r.startTime ?? undefined,
    endTime: r.end_time ?? r.endTime ?? undefined,
    location: r.location ?? undefined,
  }))
}

export async function createEventAdmin(values: Omit<AdminEvent, 'id'>): Promise<AdminEvent> {
  const base = getFunctionsBase()
  const authHeader = await getAuthHeader()
  if (!authHeader) {
    throw new Error('Oturum süresi doldu. Lütfen tekrar giriş yapın.')
  }
  
  const res = await fetch(`${base}/events`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authHeader
    },
    body: JSON.stringify({
      title: values.title,
      description: values.description ?? null,
      startDate: values.startDate,
      endDate: values.endDate ?? null,
      startTime: (values as any).startTime ?? null,
      endTime: (values as any).endTime ?? null,
      location: values.location ?? null,
    }),
  })
  if (!res.ok) throw new Error((await res.json().catch(() => ({} as any)))?.error || 'Ekleme başarısız')
  const r = await res.json()
  return {
    id: String(r.id),
    title: r.title,
    description: r.description ?? undefined,
    startDate: r.start_date ?? r.startDate,
    endDate: r.end_date ?? r.endDate ?? undefined,
    startTime: r.start_time ?? r.startTime ?? undefined,
    endTime: r.end_time ?? r.endTime ?? undefined,
    location: r.location ?? undefined,
  }
}

export async function updateEventAdmin(id: string, values: Partial<Omit<AdminEvent, 'id'>>): Promise<AdminEvent> {
  const base = getFunctionsBase()
  const authHeader = await getAuthHeader()
  if (!authHeader) {
    throw new Error('Oturum süresi doldu. Lütfen tekrar giriş yapın.')
  }
  
  const res = await fetch(`${base}/events`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authHeader
    },
    body: JSON.stringify({ id, ...values }),
  })
  if (!res.ok) throw new Error((await res.json().catch(() => ({} as any)))?.error || 'Güncelleme başarısız')
  const r = await res.json()
  return {
    id: String(r.id),
    title: r.title,
    description: r.description ?? undefined,
    startDate: r.start_date ?? r.startDate,
    endDate: r.end_date ?? r.endDate ?? undefined,
    startTime: r.start_time ?? r.startTime ?? undefined,
    endTime: r.end_time ?? r.endTime ?? undefined,
    location: r.location ?? undefined,
  }
}

export async function deleteEventAdmin(id: string): Promise<void> {
  const base = getFunctionsBase()
  const authHeader = await getAuthHeader()
  if (!authHeader) {
    throw new Error('Oturum süresi doldu. Lütfen tekrar giriş yapın.')
  }
  
  const res = await fetch(`${base}/events?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      'Authorization': authHeader
    },
  })
  if (!res.ok) throw new Error((await res.json().catch(() => ({} as any)))?.error || 'Silme başarısız')
}

// Trainings
export async function listTrainingsAdmin(): Promise<AdminTraining[]> {
  const base = getFunctionsBase()
  const authHeader = await getAuthHeader()
  if (!authHeader) {
    throw new Error('Oturum süresi doldu. Lütfen tekrar giriş yapın.')
  }
  
  const res = await fetch(`${base}/trainings`, {
    method: 'GET',
    headers: {
      'Authorization': authHeader
    },
    cache: 'no-store',
  })
  if (!res.ok) throw new Error((await res.json().catch(() => ({} as any)))?.error || 'Listeleme başarısız')
  const rows = await res.json()
  return (rows as any[]).map(r => ({
    id: String(r.id),
    title: r.title,
    description: r.description ?? undefined,
    date: r.date,
    startTime: r.start_time ?? r.startTime ?? undefined,
    endTime: r.end_time ?? r.endTime ?? undefined,
    location: r.location ?? undefined,
  }))
}

export async function createTrainingAdmin(values: Omit<AdminTraining, 'id'>): Promise<AdminTraining> {
  const base = getFunctionsBase()
  const authHeader = await getAuthHeader()
  if (!authHeader) {
    throw new Error('Oturum süresi doldu. Lütfen tekrar giriş yapın.')
  }
  
  const res = await fetch(`${base}/trainings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authHeader
    },
    body: JSON.stringify({
      title: values.title,
      description: values.description ?? null,
      date: values.date,
      startTime: values.startTime ?? null,
      endTime: values.endTime ?? null,
      location: values.location ?? null,
    }),
  })
  if (!res.ok) throw new Error((await res.json().catch(() => ({} as any)))?.error || 'Ekleme başarısız')
  const r = await res.json()
  return {
    id: String(r.id),
    title: r.title,
    description: r.description ?? undefined,
    date: r.date,
    startTime: r.start_time ?? r.startTime ?? undefined,
    endTime: r.end_time ?? r.endTime ?? undefined,
    location: r.location ?? undefined,
  }
}

export async function updateTrainingAdmin(id: string, values: Partial<Omit<AdminTraining, 'id'>>): Promise<AdminTraining> {
  const base = getFunctionsBase()
  const authHeader = await getAuthHeader()
  if (!authHeader) {
    throw new Error('Oturum süresi doldu. Lütfen tekrar giriş yapın.')
  }
  
  const res = await fetch(`${base}/trainings`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authHeader
    },
    body: JSON.stringify({ id, ...values }),
  })
  if (!res.ok) throw new Error((await res.json().catch(() => ({} as any)))?.error || 'Güncelleme başarısız')
  const r = await res.json()
  return {
    id: String(r.id),
    title: r.title,
    description: r.description ?? undefined,
    date: r.date,
    startTime: r.start_time ?? r.startTime ?? undefined,
    endTime: r.end_time ?? r.endTime ?? undefined,
    location: r.location ?? undefined,
  }
}

export async function deleteTrainingAdmin(id: string): Promise<void> {
  const base = getFunctionsBase()
  const authHeader = await getAuthHeader()
  if (!authHeader) {
    throw new Error('Oturum süresi doldu. Lütfen tekrar giriş yapın.')
  }
  
  const res = await fetch(`${base}/trainings?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      'Authorization': authHeader
    },
  })
  if (!res.ok) throw new Error((await res.json().catch(() => ({} as any)))?.error || 'Silme başarısız')
}


