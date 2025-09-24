export function Hero() {
	return (
		<section className="card hero-gradient animate-fadeInUp p-8 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
			<div className="absolute inset-0 shimmer opacity-30"></div>
			<div className="flex-1 relative z-10">
				<h1 className="text-3xl md:text-4xl font-bold text-secondary mb-3">
					Yakında Neler Var ?
				</h1>
				<p className="text-lg text-gray-700 leading-relaxed">
					Etkinliklere katılın, eğitimlerle gelişin. 
					<span className="block mt-1 text-brand-blue font-medium">
						Sosyal ve öğrenme deneyimi tek yerde.
					</span>
				</p>
				<div className="mt-6 flex flex-wrap gap-3">
					<div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-yellow bg-opacity-20 rounded-full text-sm font-medium text-brand-yellow">
						<span className="w-2 h-2 bg-brand-yellow rounded-full animate-pulse"></span>
						Etkinlikler
					</div>
					<div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-lightBlue bg-opacity-20 rounded-full text-sm font-medium text-brand-lightBlue">
						<span className="w-2 h-2 bg-brand-lightBlue rounded-full animate-pulse"></span>
						Eğitimler
					</div>
				</div>
			</div>
		</section>
	)
}