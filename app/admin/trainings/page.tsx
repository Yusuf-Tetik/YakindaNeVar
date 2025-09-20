"use client"
import { useMemo, useState, useEffect } from 'react'
import { AdminTable } from '@/components/admin/AdminTable'
import { TrainingForm, TrainingFormValues } from '@/components/admin/TrainingForm'
import { AdminTraining } from '@/lib/adminData'
import { listTrainingsAdmin, createTrainingAdmin, updateTrainingAdmin, deleteTrainingAdmin } from '@/lib/adminApi'
import { formatDate, formatTime } from '@/lib/types'

// ADMİN EĞİTİM YÖNETİMİ - CRUD işlemleri
export default function AdminTrainingsPage() {
	const [rows, setRows] = useState<AdminTraining[] | null>(null) // null = loading, [] = no data
	const [editing, setEditing] = useState<AdminTraining | null>(null)
	const [isModalOpen, setIsModalOpen] = useState(false)

	// Sayfa yüklendiğinde eğitimleri çek
	useEffect(() => {
		listTrainingsAdmin().then(setRows).catch(() => setRows([]))
	}, [])

	const columns = useMemo(() => [
		{ key: 'title', header: 'Başlık' },
		{ 
			key: 'date', 
			header: 'Tarih',
			render: (row: AdminTraining) => formatDate(row.date)
		},
		{ 
			key: 'time', 
			header: 'Saat',
			render: (row: AdminTraining) => {
				if (row.startTime && row.endTime) {
					return `${formatTime(row.startTime)} - ${formatTime(row.endTime)}`
				}
				return formatTime(row.startTime || row.endTime)
			}
		},
		{ key: 'location', header: 'Lokasyon' },
	], [])

	const handleCreate = () => {
		setEditing(null)
		setIsModalOpen(true)
	}

	const handleEdit = (row: AdminTraining) => {
		setEditing(row)
		setIsModalOpen(true)
	}

	const handleDelete = async (row: AdminTraining) => {
		try {
			await deleteTrainingAdmin(row.id)
			setRows(await listTrainingsAdmin())
		} catch (error: any) {
			console.error('Training silme hatası:', error)
			
			// Token hatası durumunda login sayfasına yönlendir
			if (error.message?.includes('Oturum süresi doldu') || error.message?.includes('Geçersiz token')) {
				alert('Oturumunuz sona erdi. Lütfen tekrar giriş yapın.')
				window.location.href = '/login'
				return
			}
			
			// Diğer hatalar için genel mesaj
			alert(`Silme hatası: ${error.message || 'Beklenmeyen bir hata oluştu'}`)
		}
	}

	const handleSubmit = async (values: TrainingFormValues) => {
		try {
			if (editing) {
				await updateTrainingAdmin(editing.id, values)
			} else {
				await createTrainingAdmin(values)
			}
			setRows(await listTrainingsAdmin())
			setIsModalOpen(false)
			setEditing(null)
		} catch (error: any) {
			console.error('Training işlem hatası:', error)
			
			// Token hatası durumunda login sayfasına yönlendir
			if (error.message?.includes('Oturum süresi doldu') || error.message?.includes('Geçersiz token')) {
				alert('Oturumunuz sona erdi. Lütfen tekrar giriş yapın.')
				window.location.href = '/login'
				return
			}
			
			// Diğer hatalar için genel mesaj
			alert(`Hata: ${error.message || 'Beklenmeyen bir hata oluştu'}`)
		}
	}

	// Loading state göster
	if (rows === null) {
		return (
			<div className="space-y-4">
				<div className="flex items-center justify-between">
					<h1 className="text-xl font-semibold text-brand-blue">Eğitim Yönetimi</h1>
					<button disabled className="rounded-md bg-gray-300 text-gray-500 px-4 py-2 cursor-not-allowed">Yeni Eğitim</button>
				</div>
				<div className="card p-8 text-center">
					<div className="animate-spin w-8 h-8 border-4 border-brand-cyan border-t-transparent rounded-full mx-auto mb-4"></div>
					<p className="text-gray-600">Eğitimler yükleniyor...</p>
				</div>
			</div>
		)
	}

	return (
		<div className="space-y-4">
				<div className="flex items-center justify-between">
					<h1 className="text-xl font-semibold text-brand-blue">Eğitim Yönetimi</h1>
					<button onClick={handleCreate} className="btn-secondary px-4 py-2">Yeni Eğitim</button>
				</div>
				<AdminTable data={rows} columns={columns as any} onEdit={handleEdit} onDelete={handleDelete} />

				{isModalOpen && (
					<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
						<div className="w-full max-w-lg bg-white rounded-xl p-4">
							<h2 className="text-lg font-semibold text-brand-blue mb-2">{editing ? 'Eğitim Düzenle' : 'Yeni Eğitim'}</h2>
							<TrainingForm
								defaultValues={editing ?? undefined}
								onSubmit={handleSubmit}
								onCancel={() => { setIsModalOpen(false); setEditing(null) }}
							/>
						</div>
					</div>
				)}
			</div>
	)
}


