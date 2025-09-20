"use client"
import { useMemo, useState, useEffect } from 'react'
import { AdminTable } from '@/components/admin/AdminTable'
import { EventForm, EventFormValues } from '@/components/admin/EventForm'
import { AdminEvent } from '@/lib/adminData'
import { listEventsAdmin, createEventAdmin, updateEventAdmin, deleteEventAdmin } from '@/lib/adminApi'
import { formatDate, formatTime } from '@/lib/types'

// ADMİN ETKİNLİK YÖNETİMİ - CRUD işlemleri
export default function AdminEventsPage() {
	const [rows, setRows] = useState<AdminEvent[] | null>(null) // null = loading, [] = no data
	const [editing, setEditing] = useState<AdminEvent | null>(null)
	const [isModalOpen, setIsModalOpen] = useState(false)

	// Sayfa yüklendiğinde etkinlikleri çek
	useEffect(() => {
		listEventsAdmin().then(setRows).catch(() => setRows([]))
	}, [])

	const columns = useMemo(() => [
		{ key: 'title', header: 'Başlık' },
		{ 
			key: 'startDate', 
			header: 'Başlangıç',
			render: (row: AdminEvent) => formatDate(row.startDate)
		},
		{ 
			key: 'endDate', 
			header: 'Bitiş',
			render: (row: AdminEvent) => row.endDate ? formatDate(row.endDate) : '-'
		},
		{ 
			key: 'time', 
			header: 'Saat',
			render: (row: AdminEvent) => {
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

	const handleEdit = (row: AdminEvent) => {
		setEditing(row)
		setIsModalOpen(true)
	}

	const handleDelete = async (row: AdminEvent) => {
		try {
			await deleteEventAdmin(row.id)
			setRows(await listEventsAdmin())
		} catch (error: any) {
			console.error('Event silme hatası:', error)
			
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

	const handleSubmit = async (values: EventFormValues) => {
		try {
			if (editing) {
				await updateEventAdmin(editing.id, values)
			} else {
				await createEventAdmin(values)
			}
			setRows(await listEventsAdmin())
			setIsModalOpen(false)
			setEditing(null)
		} catch (error: any) {
			console.error('Event işlem hatası:', error)
			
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
					<h1 className="text-xl font-semibold text-brand-blue">Etkinlik Yönetimi</h1>
					<button disabled className="rounded-md bg-gray-300 text-gray-500 px-4 py-2 cursor-not-allowed">Yeni Etkinlik</button>
				</div>
				<div className="card p-8 text-center">
					<div className="animate-spin w-8 h-8 border-4 border-brand-cyan border-t-transparent rounded-full mx-auto mb-4"></div>
					<p className="text-gray-600">Etkinlikler yükleniyor...</p>
				</div>
			</div>
		)
	}

	return (
		<div className="space-y-4">
				<div className="flex items-center justify-between">
					<h1 className="text-xl font-semibold text-brand-blue">Etkinlik Yönetimi</h1>
					<button onClick={handleCreate} className="btn-primary px-4 py-2">Yeni Etkinlik</button>
				</div>
				<AdminTable data={rows} columns={columns as any} onEdit={handleEdit} onDelete={handleDelete} />

				{isModalOpen && (
					<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
						<div className="w-full max-w-lg bg-white rounded-xl p-4">
							<h2 className="text-lg font-semibold text-brand-blue mb-2">{editing ? 'Etkinlik Düzenle' : 'Yeni Etkinlik'}</h2>
							<EventForm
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


