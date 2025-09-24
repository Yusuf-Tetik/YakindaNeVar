import { LoginForm } from '@/components/auth/LoginForm'
import Image from 'next/image'
import büyükLogo from '@/images/büyük_logo.png'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export const dynamic = 'force-static'

// LOGİN SAYFASI - Kullanıcı giriş formu
export default function LoginPage() {
	const cookieStore = cookies()
	const token = cookieStore.get('tlp_token')?.value
	// Zaten giriş yapmış kullanıcıyı ana sayfaya yönlendir
	if (token && token.trim() && token !== 'undefined' && token !== 'null' && !token.includes('mock')) {
		redirect('/home')
	}
	return (
		<div className="min-h-[calc(100vh-2rem)] flex items-center justify-center py-6">
			<div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6">
				{/* Left Visual Panel: gradient background with centered logo (hidden on mobile) */}
				<div className="lg:col-span-7 hidden lg:flex items-center justify-center rounded-2xl overflow-hidden">
					<div className="w-full h-full min-h-[420px] bg-gradient-to-br from-primary to-secondary flex items-center justify-center p-8">
						<Image 
							src={büyükLogo} 
							alt="Yakında Neler Var Logo" 
							width={360} 
							height={360} 
							className="object-contain" 
							priority
						/>
					</div>
				</div>

				{/* Right Card Panel: title + description + login form */}
				<div className="lg:col-span-5 flex items-center justify-center px-4">
					<div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 md:p-10">
						<h1 className="text-2xl font-bold text-secondary mb-3 text-center">Yakında Neler Var ?</h1>
						<p className="text-gray-600 text-sm mb-8 text-center">Etkinliklere katılın, eğitimlerle gelişin. Sosyal ve öğrenme deneyimi tek yerde.</p>
						<h2 className="text-xl font-semibold text-secondary mb-5 text-center">Giriş Yap</h2>
						<LoginForm />
					</div>
				</div>
			</div>
		</div>
	)
}


