import { getEvents } from '@/lib/api'
import { Calendar } from '@/components/Calendar'
import { EventCard } from '@/components/EventCard'
import { unstable_noStore as noStore } from 'next/cache'
import { EventsLiveRefresher } from '@/components/EventsLiveRefresher'

export const revalidate = 0
export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'

// ETKİNLİKLER SAYFASI - Takvim ve kart görünümü
export default async function EventsPage() {
	// Bu sayfa hiçbir şekilde cache'lenmesin
	noStore()
	const events = await getEvents()

	// Takvim için veri formatını dönüştür
	const calEvents = events.map(ev => ({ id: ev.id, title: ev.title, start: ev.startDate, end: ev.endDate }))

	return (
		<div className="space-y-8">
			<EventsLiveRefresher />
			<section>
				<h1 className="text-2xl font-semibold text-secondary mb-4">Etkinlik Takvimi</h1>
				{events.length === 0 ? (
					<div className="card p-12 text-center">
						<div className="flex flex-col items-center gap-6 max-w-lg mx-auto">
							{/* Calendar Icon with Gradient */}
							<div className="relative">
								<div className="w-24 h-24 bg-gradient-to-br from-brand-orange to-brand-orangeLight rounded-3xl flex items-center justify-center shadow-xl">
									<svg className="w-12 h-12 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
									</svg>
								</div>
								<div className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
									<svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
									</svg>
								</div>
							</div>

							{/* Content */}
							<div className="space-y-3">
								<h3 className="text-2xl font-bold text-brand-blue">Henüz Etkinlik Yok</h3>
								<p className="text-gray-600 leading-relaxed">
									Şu anda takvimde gösterilecek bir etkinlik bulunmuyor. 
									Yeni etkinlikler eklendiğinde burada görüntülenecek.
								</p>
							</div>

							{/* Animated Elements */}
							<div className="flex items-center gap-3 opacity-40">
								<div className="w-3 h-3 bg-brand-orange rounded-full animate-bounce"></div>
								<div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{animationDelay: '0.3s'}}></div>
								<div className="w-3 h-3 bg-brand-cyan rounded-full animate-bounce" style={{animationDelay: '0.6s'}}></div>
							</div>
						</div>
					</div>
				) : (
					<Calendar events={calEvents} />
				)}
			</section>

			<section>
				<h2 className="text-xl font-semibold text-secondary mb-3">Tüm Etkinlikler</h2>
				{events.length === 0 ? (
					<div className="card p-10 text-center">
						<div className="flex flex-col items-center gap-5 max-w-md mx-auto">
							{/* List Icon */}
							<div className="w-20 h-20 bg-gradient-to-br from-brand-cyan to-brand-cyanLight rounded-2xl flex items-center justify-center shadow-lg">
								<svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
								</svg>
							</div>

							<div className="space-y-3">
								<h4 className="text-2xl font-bold text-brand-blue">Liste Boş</h4>
								<p className="text-gray-600 leading-relaxed">
									Şu anda görüntülenecek bir etkinlik bulunmuyor. 
									Yeni etkinlikler eklendiğinde burada listelenecek.
								</p>
							</div>
						</div>
					</div>
				) : (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
						{events.map(ev => (
							<EventCard key={ev.id} event={ev} />
						))}
					</div>
				)}
			</section>
		</div>
	)
}