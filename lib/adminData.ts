export type AdminEvent = {
	id: string
	title: string
	description?: string
	startDate: string
	endDate?: string
	startTime?: string // Başlangıç saati (HH:mm)
	endTime?: string   // Bitiş saati (HH:mm)
	location?: string
}

export type AdminTraining = {
	id: string
	title: string
	description?: string
	date: string
	startTime?: string  // Başlangıç saati (HH:mm)
	endTime?: string    // Bitiş saati (HH:mm)
	location?: string
}

// Mock data functions removed - now using database only


