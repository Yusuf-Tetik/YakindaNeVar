export type EventItem = {
	id: string
	title: string
	description?: string
	startDate: string
	endDate?: string
	startTime?: string // Başlangıç saati (HH:mm formatında)
	endTime?: string   // Bitiş saati (HH:mm formatında)
	location?: string
}

export type TrainingItem = {
	id: string
	title: string
	description?: string
	date: string
	startTime?: string  // Başlangıç saati (HH:mm formatında)
	endTime?: string    // Bitiş saati (HH:mm formatında)
	location?: string
	joined?: boolean
}

// Tarih formatlama utility fonksiyonları
export function formatDate(dateString?: string): string {
	if (!dateString) return '-'
	
	try {
		const date = new Date(dateString)
		// Geçersiz tarih kontrolü
		if (isNaN(date.getTime())) return '-'
		
		// Türkçe locale ile tarih formatla (DD.MM.YYYY)
		return date.toLocaleDateString('tr-TR')
	} catch {
		return '-'
	}
}

export function formatTime(timeString?: string): string {
	if (!timeString) return '-'
	
	try {
		// HH:MM:SS formatından HH:MM formatına çevir
		const timeParts = timeString.split(':')
		if (timeParts.length >= 2) {
			return `${timeParts[0]}:${timeParts[1]}`
		}
		return timeString
	} catch {
		return '-'
	}
}