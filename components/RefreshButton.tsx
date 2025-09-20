'use client'

import { useRouter } from 'next/navigation'
import { RefreshCw } from 'lucide-react'
import { useState } from 'react'

export function RefreshButton() {
	const router = useRouter()
	const [isRefreshing, setIsRefreshing] = useState(false)

	const handleRefresh = async () => {
		console.log('🔄 Manual refresh triggered')
		setIsRefreshing(true)
		
		try {
			// Router refresh ve hard reload
			router.refresh()
			await new Promise(resolve => setTimeout(resolve, 100))
			window.location.reload()
		} finally {
			setIsRefreshing(false)
		}
	}

	return (
		<button
			onClick={handleRefresh}
			disabled={isRefreshing}
			className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium bg-secondary text-white hover:bg-support rounded-md transition-colors disabled:opacity-50"
			title="Sayfayı yenile ve fresh data getir"
		>
			<RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
			{isRefreshing ? 'Yenileniyor...' : 'Yenile'}
		</button>
	)
}
