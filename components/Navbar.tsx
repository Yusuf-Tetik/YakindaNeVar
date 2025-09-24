'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { logout, getCurrentUser } from '@/lib/auth'
import Image from 'next/image'
import logo from '@/images/logo.png'

export function Navbar() {
	const pathname = usePathname()
	const router = useRouter()
	const linkBase = 'px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-support transition'
	const [menuOpen, setMenuOpen] = useState<boolean>(false)
	const menuRef = useRef<HTMLDivElement | null>(null)
	const isAuthPage = pathname?.startsWith('/login') || pathname?.startsWith('/register')
	const [isAdmin, setIsAdmin] = useState<boolean>(false)
	const [user, setUser] = useState<{ username?: string; email?: string } | null>(null)

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
				setMenuOpen(false)
			}
		}
		function handleEsc(event: KeyboardEvent) {
			if (event.key === 'Escape') setMenuOpen(false)
		}
		document.addEventListener('mousedown', handleClickOutside)
		document.addEventListener('keydown', handleEsc)
		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
			document.removeEventListener('keydown', handleEsc)
		}
	}, [])

	useEffect(() => {
		function readRole() {
			try {
				if (typeof window === 'undefined') return
				const lsRole = localStorage.getItem('tlp_role')
				let cookieRole: string | undefined
				try {
					cookieRole = document.cookie
						.split(';')
						.map(c => c.trim())
						.find(c => c.startsWith('tlp_role='))
						?.split('=')[1]
				} catch {}
				const role = lsRole || cookieRole || ''
				setIsAdmin(role === 'admin')
			} catch {
				setIsAdmin(false)
			}
		}

		async function loadUser() {
			try {
				const userData = await getCurrentUser()
				setUser(userData)
			} catch {
				setUser(null)
			}
		}

		readRole()
		loadUser()
		// Role değişikliklerini yakalamak için
		window.addEventListener('storage', readRole)
		window.addEventListener('focus', readRole)
		return () => {
			window.removeEventListener('storage', readRole)
			window.removeEventListener('focus', readRole)
		}
	// pathname değişince de yeniden değerlendir
	}, [pathname])

	const handleLogout = () => {
		logout()
		setMenuOpen(false)
		setUser(null)
		router.push('/login')
	}

	const getUserInitials = (username?: string, email?: string): string => {
		if (username) {
			// Username varsa, kelimeler arasındaki boşluklara göre böl
			const words = username.trim().split(/\s+/)
			if (words.length >= 2) {
				// İki veya daha fazla kelime varsa, ilk ikisinin baş harflerini al
				return (words[0][0] + words[1][0]).toUpperCase()
			} else if (words[0] && words[0].length >= 2) {
				// Tek kelime varsa, ilk iki harfini al
				return words[0].substring(0, 2).toUpperCase()
			} else if (words[0]) {
				// Tek karakter varsa, onu iki kere kullan
				return (words[0][0] + words[0][0]).toUpperCase()
			}
		}
		if (email) {
			// Email varsa, @ öncesi kısmını username gibi işle
			const emailUser = email.split('@')[0]
			const words = emailUser.trim().split(/[\s._-]+/) // Nokta, alt çizgi, tire de ayırıcı olabilir
			if (words.length >= 2) {
				return (words[0][0] + words[1][0]).toUpperCase()
			} else if (words[0] && words[0].length >= 2) {
				return words[0].substring(0, 2).toUpperCase()
			} else if (words[0]) {
				return (words[0][0] + words[0][0]).toUpperCase()
			}
		}
		return 'TL' // Fallback
	}

	const getDisplayName = (username?: string, email?: string): string => {
		if (username) return username
		if (email) return email.split('@')[0]
		return 'Kullanıcı'
	}

	return (
		<header className="navbar-modern text-white sticky top-0 z-50">
			<div className="container-responsive flex items-center justify-between h-16">
				<Link href="/home" className="flex items-center gap-4 hover:opacity-90 transition-opacity">
					<Image 
						src={logo} 
						alt="Yakında Neler Var Logo" 
						width={64} 
						height={64} 
						className="object-contain" 
					/>
					<span className="text-2xl font-bold text-white">Yakında Neler Var ?</span>
				</Link>
				{!isAuthPage && (
					<div className="flex items-center gap-3">
						<nav className="flex items-center gap-2">
							<Link href="/home" className={`${linkBase} ${pathname === '/home' ? 'bg-primary text-dark' : ''}`}>Ana Sayfa</Link>
							<Link href="/events" className={`${linkBase} ${pathname?.startsWith('/events') ? 'bg-primary text-dark' : ''}`}>Etkinlikler</Link>
							<Link href="/trainings" className={`${linkBase} ${pathname?.startsWith('/trainings') ? 'bg-primary text-dark' : ''}`}>Eğitimler</Link>
							{isAdmin && (
								<Link href="/admin" className={`${linkBase} ${pathname?.startsWith('/admin') ? 'bg-primary text-dark' : ''}`}>Admin</Link>
							)}
						</nav>
						<div ref={menuRef} className="relative">
							<button
								onClick={() => setMenuOpen(o => !o)}
								aria-haspopup="menu"
								aria-expanded={menuOpen || undefined}
								className="flex items-center gap-2 rounded-full glass px-4 py-2 hover:bg-white hover:bg-opacity-20 transition-all duration-300 border border-white border-opacity-20"
							>
								<span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-dark text-white text-xs font-medium">
									{getUserInitials(user?.username, user?.email)}
								</span>
								<span className="hidden sm:inline text-sm font-medium">Profil</span>
							</button>
							{menuOpen && (
								<div role="menu" className="absolute right-0 mt-2 w-48 glass bg-white bg-opacity-95 text-dark rounded-xl shadow-2xl z-50 animate-fadeInUp">
									<div className="px-4 py-3 border-b border-gray-200">
										<p className="text-sm font-medium text-gray-900">
											{getDisplayName(user?.username, user?.email)}
										</p>
										{user?.email && (
											<p className="text-xs text-gray-500 truncate">
												{user.email}
											</p>
										)}
									</div>
									<button
										onClick={handleLogout}
										role="menuitem"
										className="w-full text-left px-4 py-2 text-sm hover:bg-light"
									>
										Çıkış Yap
									</button>
								</div>
							)}
						</div>
					</div>
				)}
			</div>
		</header>
	)
}