import Link from 'next/link'

// ADMİN PANELİ - Ana dashboard ve yönetim linkleri
export default function AdminDashboard() {
	return (
		<div className="space-y-6 animate-fadeInUp">
			{/* Header Section */}
			<div className="card p-6">
				<div className="flex items-center gap-4">
					<div className="w-12 h-12 bg-gradient-to-br from-brand-orange to-brand-cyan rounded-xl flex items-center justify-center">
						<svg className="w-6 h-6 text-brand-slate" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
						</svg>
					</div>
					<div>
						<h1 className="text-3xl font-bold text-brand-blue">Admin Paneli</h1>
						<p className="text-gray-600 mt-1">Hoş geldiniz. Sistem yönetimi ve içerik kontrolü</p>
					</div>
				</div>
			</div>

			{/* Quick Stats */}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div className="card p-6 hover:scale-105 transition-transform duration-300">
					<div className="flex items-center gap-4">
						<div className="w-12 h-12 bg-gradient-to-br from-brand-orange to-brand-orangeLight rounded-xl flex items-center justify-center">
							<svg className="w-6 h-6 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
							</svg>
						</div>
						<div className="flex-1">
							<h3 className="font-semibold text-brand-slate">Etkinlik Yönetimi</h3>
							<p className="text-sm text-gray-600 mb-3">Etkinlikleri oluştur, düzenle ve yönet</p>
							<Link href="/admin/events" className="btn-primary text-sm px-4 py-2 inline-block">
								Yönet →
							</Link>
						</div>
					</div>
				</div>

				<div className="card p-6 hover:scale-105 transition-transform duration-300">
					<div className="flex items-center gap-4">
					<div className="w-12 h-12 bg-gradient-to-br from-brand-lightBlue to-brand-lightBlueDark rounded-xl flex items-center justify-center">
							<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
							</svg>
						</div>
						<div className="flex-1">
							<h3 className="font-semibold text-brand-blue">Eğitim Yönetimi</h3>
							<p className="text-sm text-gray-600 mb-3">Eğitimleri oluştur, düzenle ve yönet</p>
							<Link href="/admin/trainings" className="btn-secondary text-sm px-4 py-2 inline-block">
								Yönet →
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}


