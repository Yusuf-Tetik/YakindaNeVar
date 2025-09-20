import { redirect } from 'next/navigation'

export function AuthGuard({ children }: { children: React.ReactNode }) {
	// Basit guard: client token var mı kontrolü mümkün değil (server bileşeni).
	// Bu nedenle sadece /login için kullanılacaksa, bir şey yapmadan render edilir.
	// İleri aşamada middleware veya server-side session ile geliştirilebilir.
	return <>{children}</>
}


