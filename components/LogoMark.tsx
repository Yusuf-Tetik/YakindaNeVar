import Image from 'next/image'
import logo from '@/images/turkcell-logo.png'

export function LogoMark({ className = '' }: { className?: string }) {
	return (
		<div className={`flex items-center gap-2 ${className}`} aria-label="Yakında Neler Var ?">
			<Image src={logo} alt="Yakında Neler Var Logo" width={36} height={36} className="rounded-full object-contain" priority />
			<span className="text-xl font-bold text-brand-blue">Yakında Neler Var ?</span>
		</div>
	)
}


