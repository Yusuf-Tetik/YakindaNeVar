import type { Metadata } from 'next'
import './globals.css'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
	title: 'Yakında Neler Var ?',
	description: 'Etkinlik ve eğitim yönetimi portalı',
	icons: {
		icon: '/images/logo.png',
		shortcut: '/images/logo.png',
		apple: '/images/logo.png',
	},
}

// TÜM UYGULAMANIN ANA ÇERÇEVESİ - Navbar, Footer (Auth Guard kaldırıldı - server-side kontrole geçtik)
export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="tr">
			<body className="min-h-screen flex flex-col bg-light text-dark">
				<Navbar />
				<main className="flex-1 container-responsive py-4">
					{children}
				</main>
				<Footer />
				<ToastContainer position="top-right" autoClose={2500} hideProgressBar theme="light" />
			</body>
		</html>
	)
}