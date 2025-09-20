import { getTrainings } from '@/lib/api'
import { TrainingCard } from '@/components/TrainingCard'
import { Calendar } from '@/components/Calendar'
import { headers } from 'next/headers'

export const revalidate = 0
export const dynamic = 'force-dynamic' // Her zaman fresh data
export const fetchCache = 'force-no-store' // Cache'i tamamen kapat
export const runtime = 'nodejs' // Server-side rendering zorla

// EĞİTİMLER SAYFASI - Katıl/Ayrıl butonlu eğitim kartları
export default async function TrainingsPage() {
	// Headers kontrol ederek cache kırma
	const headersList = headers()
	const timestamp = new Date().toISOString()
	
	console.log('📄 TrainingsPage RENDERED AT:', timestamp)
	console.log('📄 Headers:', headersList.get('cache-control'))
	
	const trainings = await getTrainings()
	console.log('📊 TrainingsPage got trainings:', trainings.length, 'items')
	return (
		<div className="space-y-8">
			<h1 className="text-2xl font-semibold text-secondary">Eğitim Takvimi</h1>
			{/* Takvim görünümü */}
			<section>
				{trainings.length === 0 ? (
					<div className="card p-12 text-center">
						<div className="flex flex-col items-center gap-6 max-w-lg mx-auto">
							{/* Education Icon with Gradient */}
							<div className="relative">
								<div className="w-24 h-24 bg-gradient-to-br from-brand-cyan to-brand-cyanDark rounded-3xl flex items-center justify-center shadow-xl">
									<svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
									</svg>
								</div>
								<div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
									<svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v3m0 0v3m0-3h3m-3 0H9" />
									</svg>
								</div>
							</div>

							{/* Content */}
							<div className="space-y-3">
								<h3 className="text-2xl font-bold text-brand-blue">Henüz Eğitim Yok</h3>
								<p className="text-gray-600 leading-relaxed">
									Şu anda takvimde gösterilecek bir eğitim bulunmuyor. 
									Yeni eğitimler eklendiğinde burada görüntülenecek.
								</p>
							</div>

							{/* Animated Elements */}
							<div className="flex items-center gap-3 opacity-40">
								<div className="w-3 h-3 bg-brand-cyan rounded-full animate-pulse"></div>
								<div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
								<div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse" style={{animationDelay: '0.8s'}}></div>
							</div>
						</div>
					</div>
				) : (
					<Calendar events={trainings.map(tr => ({ id: tr.id, title: tr.title, start: tr.date, end: tr.date }))} />
				)}
			</section>

			<section>
				<h2 className="text-xl font-semibold text-secondary mb-3">Tüm Eğitimler</h2>
				{trainings.length === 0 ? (
					<div className="card p-10 text-center">
						<div className="flex flex-col items-center gap-5 max-w-md mx-auto">
							{/* Graduation Cap Icon */}
							<div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
								<svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v7a2 2 0 01-2-2v-4H8a2 2 0 01-2-2v-2l6-3 6 3v2a2 2 0 01-2 2h-2v4a2 2 0 01-2 2z" />
								</svg>
							</div>

							<div className="space-y-3">
								<h4 className="text-2xl font-bold text-brand-blue">Eğitim Bulunamadı</h4>
								<p className="text-gray-600 leading-relaxed">
									Şu anda görüntülenecek bir eğitim bulunmuyor. 
									Yeni eğitimler eklendiğinde burada listelenecek.
								</p>
							</div>
						</div>
					</div>
				) : (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
						{trainings.map(tr => (
							<TrainingCard key={tr.id} training={tr} />
						))}
					</div>
				)}
			</section>
		</div>
	)
}