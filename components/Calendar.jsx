'use client'

import { useEffect, useState, useCallback } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import { getDeadlineStatus, DEADLINE_STYLES } from '@/lib/deadlineStatus'

function taskToEvent(task) {
    const hasTime = !!task.time
    const start = hasTime ? `${task.date}T${task.time}` : task.date

    let end = undefined
    if (hasTime && task.duration) {
        const startDate = new Date(`${task.date}T${task.time}`)
        startDate.setMinutes(startDate.getMinutes() + task.duration)
        end = startDate.toISOString()
    }

    return {
        id: task.id,
        title: task.title,
        start,
        end,
        allDay: !hasTime,
        backgroundColor: task.color || '#3B82F6',
        borderColor: task.color || '#3B82F6',
        classNames: task.is_complete ? ['opacity-50'] : [],
        extendedProps: {
            notes: task.notes,
            duration: task.duration,
            deadline: task.deadline,
            is_complete: task.is_complete,
            color: task.color,
            date: task.date,
            time: task.time,
        },
    }
}

// Custom event renderer — shows title + time + deadline dot
function renderEventContent(eventInfo) {
    const { deadline, is_complete } = eventInfo.event.extendedProps
    const status = getDeadlineStatus(deadline, is_complete)
    const dot = status ? DEADLINE_STYLES[status].dot : null

    return (
        <div className="flex items-center gap-1 px-1 w-full overflow-hidden">
            {/* Completion checkmark */}
            {is_complete && (
                <span className="text-xs shrink-0">✓</span>
            )}

            {/* Time text */}
            {eventInfo.timeText && (
                <span className="text-xs font-semibold shrink-0 opacity-80">
          {eventInfo.timeText}
        </span>
            )}

            {/* Title */}
            <span className="text-xs truncate flex-1">
        {eventInfo.event.title}
      </span>

            {/* Deadline dot */}
            {dot && (
                <span
                    className={`w-2 h-2 rounded-full shrink-0 ${dot}`}
                    title={DEADLINE_STYLES[status].label}
                />
            )}
        </div>
    )
}

export default function CalendarView({ onDateClick, onEventClick }) {
    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchTasks = useCallback(async () => {
        try {
            const res = await fetch('/api/tasks')
            const data = await res.json()
            if (Array.isArray(data)) {
                setEvents(data.map(taskToEvent))
            }
        } catch (err) {
            console.error('Failed to fetch tasks:', err)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchTasks()
    }, [fetchTasks])

    CalendarView.refresh = fetchTasks

    if (loading) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <p className="text-slate-500 text-sm animate-pulse">Loading tasks...</p>
            </div>
        )
    }

    return (
        <div className="flex-1 p-4 overflow-auto calendar-wrapper">
            <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                headerToolbar={{
                    left: 'prev,next today',
                    center: 'title',
                    right: 'dayGridMonth,timeGridWeek,timeGridDay',
                }}
                height="100%"
                events={events}
                editable={false}
                selectable={true}
                dayMaxEvents={3}
                nowIndicator={true}
                eventContent={renderEventContent}
                dateClick={(info) => onDateClick && onDateClick(info.dateStr)}
                eventClick={(info) => onEventClick && onEventClick(info.event)}
                eventTimeFormat={{
                    hour: '2-digit',
                    minute: '2-digit',
                    meridiem: false,
                    hour12: false,
                }}
            />
        </div>
    )
}
