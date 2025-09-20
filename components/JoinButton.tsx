'use client'

import { useState, useTransition, useEffect } from 'react'
import { toast } from 'react-toastify'
import { toggleParticipation } from '@/lib/api'

export function JoinButton({ trainingId, initialJoined }: { trainingId: string; initialJoined: boolean }) {
	const [joined, setJoined] = useState<boolean>(initialJoined)
	const [isPending, startTransition] = useTransition()

	// initialJoined değiştiğinde state'i güncelle (cache sorununu çözer)
	useEffect(() => {
		console.log(`JoinButton ${trainingId}: initialJoined changed to ${initialJoined}`)
		setJoined(initialJoined)
	}, [initialJoined, trainingId])

	// Component mount'ta client-side user verification 
	useEffect(() => {
		// Sadece client-side'da çalışsın
		if (typeof window !== 'undefined') {
			const token = localStorage.getItem('tlp_token')
			if (token) {
				// Token varsa ve server-side data ile mismatch varsa, client-side tekrar fetch etmeye gerek yok
				// Çünkü server-side'da zaten doğru veri gelmiş olmalı
				console.log(`JoinButton ${trainingId}: Client has token, server sent initialJoined=${initialJoined}`)
			}
		}
	}, [])

	const handleClick = () => {
		startTransition(async () => {
			const res = await toggleParticipation(trainingId)
			if (res.success) {
				// Update local state with the actual result from API
				if (res.joined !== undefined) {
					setJoined(res.joined)
				} else {
					setJoined(!joined) // fallback to toggle
				}
				toast.success(res.message)
			} else {
				toast.error(res.message || 'İşlem sırasında bir hata oluştu')
			}
		})
	}

	return (
		<button
			onClick={handleClick}
			disabled={isPending}
			className={`px-3 py-1.5 rounded-md text-sm font-medium transition border ${joined ? 'bg-primary text-dark border-primary' : 'bg-secondary text-white border-secondary hover:bg-brand-blueLight'}`}
		>
			{isPending ? 'İşleniyor…' : joined ? 'Ayrıl' : 'Katıl'}
		</button>
	)
}