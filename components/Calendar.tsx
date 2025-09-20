'use client'

import dynamic from 'next/dynamic'
import { useMemo } from 'react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'

const FullCalendar = dynamic(() => import('@fullcalendar/react'), { ssr: false })

export type CalendarEvent = { id: string; title: string; start: string; end?: string }

export function Calendar({ events }: { events: CalendarEvent[] }) {
	const plugins = useMemo(() => [dayGridPlugin, timeGridPlugin, interactionPlugin], [])
	return (
		<div className="card p-4">
			<div className="fc-modern">
				<FullCalendar
					plugins={plugins}
					initialView="dayGridMonth"
					headerToolbar={{ left: 'prev,next', center: 'title', right: 'dayGridMonth,dayGridWeek,dayGridDay' }}
					buttonText={{ month: 'month', week: 'week', day: 'today' }}
					weekNumbers={false}
					weekText=""
					displayEventTime={false}
					dayMaxEventRows={false}
					moreLinkClick="popover"
					eventDisplay="block"
					events={events}
					height="auto"
					aspectRatio={1.35}
				/>
			</div>
		</div>
	)
}