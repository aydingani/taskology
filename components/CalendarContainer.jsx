'use client'

import { useState, useRef } from 'react'
import CalendarView from './Calendar'
import TaskModal from './TaskModal'

export default function CalendarContainer() {
    const [modal, setModal] = useState({ mode: null, date: null, task: null })
    const calendarRef = useRef(null)

    function openCreate(dateStr) {
        setModal({ mode: 'create', date: dateStr, task: null })
    }

    function openEdit(event) {
        setModal({ mode: 'edit', date: null, task: event })
    }

    function closeModal() {
        setModal({ mode: null, date: null, task: null })
    }

    function handleSave() {
        closeModal()
        // Trigger calendar to re-fetch tasks
        if (CalendarView.refresh) CalendarView.refresh()
    }

    function handleDelete() {
        closeModal()
        if (CalendarView.refresh) CalendarView.refresh()
    }

    return (
        <>
            <CalendarView
                ref={calendarRef}
                onDateClick={openCreate}
                onEventClick={openEdit}
            />
            <TaskModal
                mode={modal.mode}
                date={modal.date}
                task={modal.task}
                onClose={closeModal}
                onSave={handleSave}
                onDelete={handleDelete}
            />
        </>
    )
}
