import { TrainingItem, formatDate, formatTime } from '@/lib/types'
import { JoinButton } from '@/components/JoinButton'
import { CalendarDays, MapPin, Clock } from 'lucide-react'

export function TrainingCard({ training }: { training: TrainingItem }) {
	return (
		<article className="card p-4 flex flex-col gap-3">
			<div className="flex items-start justify-between gap-3">
				<h3 className="text-secondary font-semibold text-lg">{training.title}</h3>
				<JoinButton trainingId={training.id} initialJoined={!!training.joined} />
			</div>
			{training.description && (
				<p className="text-sm text-gray-600">{training.description}</p>
			)}
			<div className="flex flex-wrap items-center gap-4 text-sm text-gray-700">
				<span className="inline-flex items-center gap-1">
					<CalendarDays className="w-4 h-4" />
					{formatDate(training.date)}
				</span>
				{(training.startTime || training.endTime) && (
					<span className="inline-flex items-center gap-1">
						<Clock className="w-4 h-4" />
						{training.startTime && training.endTime 
							? `${formatTime(training.startTime)} - ${formatTime(training.endTime)}`
							: formatTime(training.startTime || training.endTime)
						}
					</span>
				)}
				{training.location && (
					<span className="inline-flex items-center gap-1">
						<MapPin className="w-4 h-4" />
						{training.location}
					</span>
				)}
			</div>
		</article>
	)
}