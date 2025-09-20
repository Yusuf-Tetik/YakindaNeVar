"use client"

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'

export function GlobalAuthGuard({ children }: { children: React.ReactNode }) {
	const router = useRouter()
	const pathname = usePathname()
	const [checked, setChecked] = useState<boolean>(false)

	useEffect(() => {
		if (pathname?.startsWith('/login') || pathname?.startsWith('/register')) {
			setChecked(true)
			return
		}
		try {
			// Hem localStorage hem de cookie'yi kontrol et
			const localToken = typeof window !== 'undefined' ? localStorage.getItem('tlp_token') : null
			const cookieToken = typeof document !== 'undefined' ? 
				document.cookie.split(';').find(c => c.trim().startsWith('tlp_token='))?.split('=')[1] : null
			
			// Cookie yoksa (tarayıcı kapanmış) localStorage'ı da temizle
			if (!cookieToken && localToken) {
				localStorage.removeItem('tlp_token')
				localStorage.removeItem('tlp_role')
				router.replace('/login')
				return
			}
			
			// Token yoksa login'e yönlendir
			if (!localToken && !cookieToken) {
				router.replace('/login')
				return
			}
		} finally {
			setChecked(true)
		}
	}, [pathname, router])

	if (!checked) return null

	return <>{children}</>
}


