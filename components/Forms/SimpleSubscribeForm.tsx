"use client"

import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

export function SimpleSubscribeForm() {
	const { register, handleSubmit, reset } = useForm<{ email: string }>()

	const onSubmit = (data: { email: string }) => {
		toast.success(`Abonelik alındı: ${data.email}`)
		reset()
	}

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="flex items-center gap-2">
			<input
				type="email"
				placeholder="E-posta"
				required
				className="border border-gray-300 rounded-md px-3 py-2 text-sm w-64"
				{...register('email')}
			/>
			<button type="submit" className="btn-secondary">Abone Ol</button>
		</form>
	)
}