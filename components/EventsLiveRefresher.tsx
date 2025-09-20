'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export function EventsLiveRefresher() {
  const router = useRouter()

  useEffect(() => {
    let removed = false
    async function subscribe() {
      try {
        const mod = await import('@/lib/supabase')
        const sb = mod.createSupabaseClient()
        if (!sb) return
        const channel = sb
          .channel('events-live')
          .on('postgres_changes', { event: '*', schema: 'public', table: 'events' }, () => {
            router.refresh()
          })
          .subscribe()
        return () => {
          removed = true
          sb.removeChannel(channel)
        }
      } catch {
        // ignore
      }
    }
    const cleanup = () => {}
    subscribe()
    return cleanup
  }, [router])

  return null
}


