'use client'

import TaskForm from './TaskForm'

export default function TaskModal({ mode, date, task, onClose, onSave, onDelete }) {
    if (!mode) return null

    const title = mode === 'create' ? 'New Task' : 'Edit Task'

    // Build initial data for the form
    const initialData = mode === 'edit'
        ? {
            id: task.id,
            title: task.title,
            notes: task.extendedProps.notes || '',
            date: task.extendedProps.date,
            time: task.extendedProps.time || '',
            duration: task.extendedProps.duration || '',
            color: task.extendedProps.color || '#3B82F6',
            deadline: task.extendedProps.deadline || '',
            is_complete: task.extendedProps.is_complete || false,
        }
        : { date }

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                onClick={onClose}
            />

            {/* Modal panel */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                <div
                    className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl w-full max-w-md pointer-events-auto"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
                        <h2 className="text-white font-semibold text-base">{title}</h2>
                        <button
                            onClick={onClose}
                            className="text-slate-500 hover:text-white text-xl leading-none transition"
                        >
                            ×
                        </button>
                    </div>

                    {/* Form */}
                    <div className="px-6 py-5">
                        <TaskForm
                            initialData={initialData}
                            onSave={onSave}
                            onDelete={onDelete}
                            onClose={onClose}
                        />
                    </div>
                </div>
            </div>
        </>
    )
}
