"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminGuard({ children }: { children: React.ReactNode }) {
	const router = useRouter()
	const [checked, setChecked] = useState<boolean>(false)

	useEffect(() => {
		try {
			const role = localStorage.getItem('tlp_role')
			if (role !== 'admin') {
				router.replace('/login')
				return
			}
		} finally {
			setChecked(true)
		}
	}, [router])

	if (!checked) {
		return <div className="text-sm text-brand-darkGray">Yükleniyor...</div>
	}

	return <>{children}</>
}


