import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// ROOT SAYFA - Token varsa /home'a, yoksa /login'e yönlendir
export default async function RootPage() {
	const token = cookies().get('tlp_token')?.value
	
	// Token var mı ve geçerli görünüyor mu kontrol et
	if (token && token.trim() && token !== 'undefined' && token !== 'null' && !token.includes('mock')) {
		// Gerçek token varsa ana sayfaya yönlendir
		redirect('/home')
	} else {
		// Token yoksa veya mock token ise login sayfasına yönlendir
		redirect('/login')
	}
}