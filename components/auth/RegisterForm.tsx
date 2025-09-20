"use client"
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'react-toastify'
import { registerUser } from '@/lib/auth'

const schema = z.object({
	username: z
		.string({ required_error: 'Kullanıcı adı zorunludur' })
		.min(3, 'En az 3 karakter'),
	email: z
		.string({ required_error: 'E-posta zorunludur' })
		.email('Geçerli bir e-posta girin'),
	password: z
		.string({ required_error: 'Şifre zorunludur' })
		.min(6, 'En az 6 karakter'),
})

type FormValues = z.infer<typeof schema>

export function RegisterForm() {
	const router = useRouter()

	const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
		resolver: zodResolver(schema),
	})

	const onSubmit = async (values: FormValues) => {
		const res = await registerUser(values)
		if (res.success) {
			toast.success('Kayıt başarılı. Giriş yapabilirsiniz.')
			router.push('/login')
			return
		}
		toast.error(res.error)
	}

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
			<div>
				<label htmlFor="username" className="block text-sm font-medium text-brand-darkGray">Kullanıcı Adı</label>
				<input
					id="username"
					type="text"
					autoComplete="username"
					aria-invalid={!!errors.username || undefined}
					className="input-modern mt-1 block w-full"
					placeholder="Örn: Ad Soyad"
					{...register('username')}
				/>
				{errors.username && (
					<p className="mt-1 text-sm text-red-600" role="alert">{errors.username.message}</p>
				)}
			</div>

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
					autoComplete="new-password"
					aria-invalid={!!errors.password || undefined}
					className="input-modern mt-1 block w-full"
					placeholder="••••••"
					{...register('password')}
				/>
				{errors.password && (
					<p className="mt-1 text-sm text-red-600" role="alert">{errors.password.message}</p>
				)}
			</div>

			<button
				type="submit"
				disabled={isSubmitting}
				className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
			>
				{isSubmitting ? 'Kayıt yapılıyor…' : 'Kayıt Ol'}
			</button>

			<div className="mt-4 text-center text-sm text-brand-darkGray">
				Hesabınız var mı?
				<Link href="/login" className="ml-1 underline hover:opacity-80">Giriş Yap</Link>
			</div>
		</form>
	)
}


