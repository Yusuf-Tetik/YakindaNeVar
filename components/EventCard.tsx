import { CalendarDays, MapPin, Clock } from 'lucide-react'
import { formatTime } from '@/lib/types'

// Tarih aralığını kullanıcı dostu göster (TR locale)
function formatDateRange(start?: string, end?: string): string {
	const startDate = start ? new Date(start) : null
	const endDate = end ? new Date(end) : null
	const opts: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'long', year: 'numeric' }

	if (!startDate || isNaN(startDate.getTime())) return ''
	const startText = startDate.toLocaleDateString('tr-TR', opts)

	if (!endDate || isNaN(endDate.getTime())) return startText
	const endText = endDate.toLocaleDateString('tr-TR', opts)

	// Aynı gün ise tek tarih göster
	if (startText === endText) return startText
	return `${startText} - ${endText}`
}

export type EventItem = {
	id: string
	title: string
	description?: string
	startDate: string
	endDate?: string
	startTime?: string
	endTime?: string
	location?: string
}

export function EventCard({ event }: { event: EventItem }) {
	return (
		<article className="card p-4 flex flex-col gap-2">
			<h3 className="text-secondary font-semibold text-lg">{event.title}</h3>
			{event.description && (
				<p className="text-sm text-gray-600 line-clamp-3">{event.description}</p>
			)}
			<div className="flex flex-wrap items-center gap-4 text-sm text-gray-700">
				<span className="inline-flex items-center gap-1">
					<CalendarDays className="w-4 h-4" />
					{formatDateRange(event.startDate, event.endDate)}
				</span>
				{(event.startTime || event.endTime) && (
					<span className="inline-flex items-center gap-1">
						<Clock className="w-4 h-4" />
						{formatTime(event.startTime)}{event.endTime && ` - ${formatTime(event.endTime)}`}
					</span>
				)}
				{event.location && (
					<span className="inline-flex items-center gap-1">
						<MapPin className="w-4 h-4" />
						{event.location}
					</span>
				)}
			</div>
		</article>
	)
}