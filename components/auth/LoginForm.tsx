"use client"
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'react-toastify'
import { login } from '@/lib/auth'

const schema = z.object({
	email: z
		.string({ required_error: 'E-posta zorunludur' })
		.min(1, 'E-posta zorunludur')
		.refine(val => {
			const email = val.trim()
			return email === 'admin' || email.includes('@')
		}, 'Geçerli bir e-posta girin'),
	password: z
		.string({ required_error: 'Şifre zorunludur' })
		.min(5, 'En az 5 karakter'),
	remember: z.boolean().optional(),
})

type FormValues = z.infer<typeof schema>

export function LoginForm() {
	const router = useRouter()

	const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
		resolver: zodResolver(schema),
	})

	const onSubmit = async (values: FormValues) => {
		// Admin mock: ayrı yol. Admin girisi regex disi calismali, bu yüzden login() içinde ele alınıyor.
		const res = await login({ email: values.email, password: values.password })
		if (res.success) {
			toast.success('Hoş geldiniz')
			if (res.isAdmin) {
				router.push('/admin')
				return
			}
			window.location.href = '/home'
			return
		}
		toast.error(res.error)
	}

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-2" noValidate>
			<div>
				<label htmlFor="email" className="block text-sm font-medium text-brand-darkGray">E-posta</label>
				<input
					id="email"
					type="email"
					inputMode="email"
					autoComplete="email"
					aria-invalid={!!errors.email || undefined}
					className="input-modern mt-1 block w-full"
					placeholder="ornek@email.com"
					{...register('email')}
				/>
				{errors.email && (
					<p className="mt-1 text-sm text-red-600" role="alert">{errors.email.message}</p>
				)}
			</div>

			<div>
				<label htmlFor="password" className="block text-sm font-medium text-brand-darkGray">Şifre</label>
				<input
					id="password"
					type="password"
					autoComplete="current-password"
					aria-invalid={!!errors.password || undefined}
					className="input-modern mt-1 block w-full"
					placeholder="••••••"
					{...register('password')}
				/>
				{errors.password && (
					<p className="mt-1 text-sm text-red-600" role="alert">{errors.password.message}</p>
				)}
			</div>

			<div className="flex items-center justify-between">
				<label className="flex items-center gap-2 text-sm text-brand-darkGray">
					<input type="checkbox" className="h-4 w-4" {...register('remember')} />
					Beni hatırla
				</label>
				<a href="#" className="text-sm text-white/90 hover:underline">Şifremi unuttum</a>
			</div>

			<button
				type="submit"
				disabled={isSubmitting}
				className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
			>
				{isSubmitting ? 'Giriş yapılıyor…' : 'Giriş Yap'}
			</button>

			<div className="mt-2 text-center text-sm text-brand-darkGray">
				Hesabın yok mu?
				<Link href="/register" className="ml-1 underline hover:opacity-80">Kayıt Ol</Link>
			</div>
		</form>
	)
}


