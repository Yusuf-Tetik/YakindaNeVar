import { redirect } from 'next/navigation'

export function AuthGuard({ children }: { children: React.ReactNode }) {

	return <>{children}</>
}


