import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { getEvents, getTrainings } from '@/lib/api'
import { EventCard } from '@/components/EventCard'
import { TrainingCard } from '@/components/TrainingCard'
import { Hero } from '@/app/(home)/hero'

// Cache'i kapat - her zaman güncel veri getir
export const revalidate = 0
export const dynamic = 'force-dynamic' // Her zaman fresh data
export const fetchCache = 'force-no-store' // Cache'i tamamen kapat

// ANA SAYFA - Hero + etkinlik/eğitim özetleri gösterir
export default async function HomePage() {
	// Server-side cookie ile kimlik kontrolü - mock token'ları da reddet
	const token = cookies().get('tlp_token')?.value
	if (!token || !token.trim() || token === 'undefined' || token === 'null' || token.includes('mock')) {
		redirect('/login')
	}

	// Etkinlik ve eğitim verilerini paralel çek
	const [events, trainings] = await Promise.all([getEvents(), getTrainings()])

	return (
		<div className="space-y-8">
			<Hero />

			<section>
				<h2 className="text-xl font-semibold text-secondary mb-4">Yaklaşan Etkinlikler</h2>
				{events.length === 0 ? (
					<div className="card p-6">
						<div className="flex items-center justify-between">
							<div className="flex items-center gap-6">
								{/* Event Icon */}
								<div className="w-14 h-14 bg-gradient-to-br from-brand-orange to-brand-orangeLight rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
									<svg className="w-7 h-7 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
									</svg>
								</div>

								{/* Content */}
								<div className="flex-1">
									<h3 className="text-lg font-semibold text-brand-blue mb-1">Henüz Etkinlik Yok</h3>
									<p className="text-gray-600 text-sm">
										Şu anda yaklaşan etkinlik bulunmuyor. Yeni etkinlikler için takipte kalın!
									</p>
								</div>
							</div>

							{/* Animated Dots */}
							<div className="flex items-center gap-1.5 opacity-40">
								<div className="w-2 h-2 bg-brand-orange rounded-full animate-pulse"></div>
								<div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse" style={{animationDelay: '0.3s'}}></div>
								<div className="w-2 h-2 bg-brand-cyan rounded-full animate-pulse" style={{animationDelay: '0.6s'}}></div>
							</div>
						</div>
					</div>
				) : (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
						{/* Sadece ilk 3 etkinlik göster */}
						{events.slice(0, 3).map(ev => (
							<EventCard key={ev.id} event={ev} />
						))}
					</div>
				)}
			</section>

			<section>
				<h2 className="text-xl font-semibold text-secondary mb-4">Aktif Eğitimler</h2>
				{trainings.length === 0 ? (
					<div className="card p-6">
						<div className="flex items-center justify-between">
							<div className="flex items-center gap-6">
								{/* Training Icon */}
								<div className="w-14 h-14 bg-gradient-to-br from-brand-cyan to-brand-cyanLight rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
									<svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
									</svg>
								</div>

								{/* Content */}
								<div className="flex-1">
									<h3 className="text-lg font-semibold text-brand-blue mb-1">Henüz Eğitim Yok</h3>
									<p className="text-gray-600 text-sm">
										Şu anda aktif eğitim bulunmuyor. Yeni eğitimler için takipte kalın!
									</p>
								</div>
							</div>

							{/* Animated Dots */}
							<div className="flex items-center gap-1.5 opacity-40">
								<div className="w-2 h-2 bg-brand-cyan rounded-full animate-pulse"></div>
								<div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.3s'}}></div>
								<div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{animationDelay: '0.6s'}}></div>
							</div>
						</div>
					</div>
				) : (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
						{/* Sadece ilk 3 eğitim göster */}
						{trainings.slice(0, 3).map(tr => (
							<TrainingCard key={tr.id} training={tr} />
						))}
					</div>
				)}
			</section>
		</div>
	)
}
