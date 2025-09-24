export function Footer() {
	return (
		<footer className="navbar-modern text-white mt-4">
			<div className="container-responsive h-16 text-sm flex flex-col sm:flex-row items-center justify-between gap-2">
				<p>© {new Date().getFullYear()} Yakında Neler Var ?</p>
				<p className="opacity-80">Sosyal ve öğrenme deneyimi</p>
			</div>
		</footer>
	)
}