"use client"

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({
	title: z.string().min(1, 'Başlık zorunludur'),
	description: z.string().min(1, 'Açıklama zorunludur'),
	startDate: z.string().min(1, 'Başlangıç tarihi zorunludur'),
	endDate: z.string().optional(),
	startTime: z.string().min(1, 'Başlangıç saati zorunludur'),
	endTime: z.string().optional(),
	location: z.string().min(1, 'Lokasyon zorunludur'),
})

export type EventFormValues = z.infer<typeof schema>

export function EventForm({ defaultValues, onSubmit, onCancel }: { defaultValues?: Partial<EventFormValues>; onSubmit: (values: EventFormValues) => void; onCancel: () => void }) {
	const { register, handleSubmit, formState: { errors }, reset } = useForm<EventFormValues>({ resolver: zodResolver(schema), defaultValues })

	useEffect(() => { reset(defaultValues ?? {}) }, [defaultValues, reset])

	return (
		<div className="card p-6 animate-fadeInUp">
			<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
				<div>
					<label htmlFor="title" className="block text-sm font-medium text-brand-blue mb-2">Başlık *</label>
					<input id="title" className="input-modern w-full" placeholder="Etkinlik başlığını girin..." {...register('title')} />
					{errors.title && <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
						<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
							<path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
						</svg>
						{errors.title.message}
					</p>}
				</div>

				<div>
					<label htmlFor="description" className="block text-sm font-medium text-brand-blue mb-2">Açıklama *</label>
					<textarea 
						id="description" 
						className="input-modern w-full resize-none" 
						rows={4} 
						placeholder="Etkinlik detaylarını açıklayın..."
						{...register('description')} 
					/>
					{errors.description && <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
						<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
							<path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
						</svg>
						{errors.description.message}
					</p>}
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					<div>
						<label htmlFor="startDate" className="block text-sm font-medium text-brand-blue mb-2">Başlangıç Tarihi *</label>
						<input id="startDate" type="date" className="input-modern w-full" {...register('startDate')} />
						{errors.startDate && <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
							<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
								<path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
							</svg>
							{errors.startDate.message}
						</p>}
					</div>
					<div>
						<label htmlFor="endDate" className="block text-sm font-medium text-brand-blue mb-2">Bitiş Tarihi</label>
						<input id="endDate" type="date" className="input-modern w-full" {...register('endDate')} />
					</div>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					<div>
						<label htmlFor="startTime" className="block text-sm font-medium text-brand-blue mb-2">Başlangıç Saati *</label>
						<input id="startTime" type="time" className="input-modern w-full" {...register('startTime')} />
						{errors.startTime && <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
							<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
								<path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
							</svg>
							{errors.startTime.message}
						</p>}
					</div>
					<div>
						<label htmlFor="endTime" className="block text-sm font-medium text-brand-blue mb-2">Bitiş Saati</label>
						<input id="endTime" type="time" className="input-modern w-full" {...register('endTime')} />
						<p className="text-xs text-gray-500 mt-1"></p>
					</div>
				</div>

				<div>
					<label htmlFor="location" className="block text-sm font-medium text-brand-blue mb-2">Lokasyon *</label>
					<input 
						id="location" 
						className="input-modern w-full" 
						placeholder="Etkinlik konumu (ör: İstanbul Ofis, Online, vb.)"
						{...register('location')} 
					/>
					{errors.location && <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
						<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
							<path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
						</svg>
						{errors.location.message}
					</p>}
				</div>

				<div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
					<button 
						type="button" 
						onClick={onCancel} 
						className="px-6 py-2.5 rounded-xl border-2 border-gray-300 text-gray-700 font-medium hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
					>
						Vazgeç
					</button>
					<button 
						type="submit" 
						className="btn-primary px-6 py-2.5"
					>
						Kaydet
					</button>
				</div>
			</form>
		</div>
	)
}


