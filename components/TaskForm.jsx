'use client'

import { useState } from 'react'
import ColorPicker from './ColorPicker'
import { getDeadlineStatus, DEADLINE_STYLES } from '@/lib/deadlineStatus'

const DEFAULT_FORM = {
    title: '',
    notes: '',
    date: '',
    time: '',
    duration: '',
    color: '#3B82F6',
    deadline: '',
    is_complete: false,
}

export default function TaskForm({ initialData = {}, onSave, onDelete, onClose }) {
    const isEditing = !!initialData.id
    const [form, setForm] = useState({ ...DEFAULT_FORM, ...initialData })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    // Deadline warning — only shown in edit mode
    const deadlineStatus = isEditing
        ? getDeadlineStatus(form.deadline, form.is_complete)
        : null

    function handleChange(e) {
        const { name, value, type, checked } = e.target
        setForm((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }))
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const method = isEditing ? 'PATCH' : 'POST'
            const url = isEditing ? `/api/tasks/${initialData.id}` : '/api/tasks'

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            })

            if (!res.ok) {
                const err = await res.json()
                throw new Error(err.error || 'Something went wrong')
            }

            const saved = await res.json()
            onSave(saved)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    async function handleDelete() {
        if (!confirm('Delete this task?')) return
        setLoading(true)

        try {
            const res = await fetch(`/api/tasks/${initialData.id}`, { method: 'DELETE' })
            if (!res.ok) throw new Error('Failed to delete')
            onDelete(initialData.id)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* Deadline warning banner */}
            {deadlineStatus && (
                <div className={`rounded-lg border px-4 py-3 text-sm ${DEADLINE_STYLES[deadlineStatus].banner}`}>
                    {DEADLINE_STYLES[deadlineStatus].bannerText(form.deadline)}
                </div>
            )}

            {/* Title */}
            <div>
                <label className="block text-sm text-slate-400 mb-1">
                    Title <span className="text-red-400">*</span>
                </label>
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    placeholder="What needs to be done?"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
            </div>

            {/* Date + Time */}
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-sm text-slate-400 mb-1">Date</label>
                    <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        required
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-sm text-slate-400 mb-1">Time</label>
                    <input
                        type="time"
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                    />
                </div>
            </div>

            {/* Duration + Deadline */}
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-sm text-slate-400 mb-1">
                        Duration <span className="text-slate-600 text-xs">(minutes)</span>
                    </label>
                    <input
                        type="number"
                        name="duration"
                        value={form.duration}
                        onChange={handleChange}
                        min="1"
                        placeholder="e.g. 90"
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-sm text-slate-400 mb-1">Deadline</label>
                    <input
                        type="datetime-local"
                        name="deadline"
                        value={form.deadline ? form.deadline.slice(0, 16) : ''}
                        onChange={handleChange}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                    />
                </div>
            </div>

            {/* Notes */}
            <div>
                <label className="block text-sm text-slate-400 mb-1">Notes</label>
                <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Any extra details..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none"
                />
            </div>

            {/* Color Picker */}
            <ColorPicker value={form.color} onChange={(c) => setForm((p) => ({ ...p, color: c }))} />

            {/* Mark complete (edit mode only) */}
            {isEditing && (
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        name="is_complete"
                        checked={form.is_complete}
                        onChange={handleChange}
                        className="w-4 h-4 accent-blue-500"
                    />
                    <span className="text-sm text-slate-400">Mark as complete</span>
                </label>
            )}

            {/* Error */}
            {error && (
                <p className="text-red-400 text-sm">{error}</p>
            )}

            {/* Action buttons */}
            <div className="flex items-center justify-between pt-1">
                <div>
                    {isEditing && (
                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={loading}
                            className="text-sm text-red-400 hover:text-red-300 transition"
                        >
                            Delete task
                        </button>
                    )}
                </div>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-sm text-slate-400 hover:text-white px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-500 transition"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition disabled:opacity-50"
                    >
                        {loading ? 'Saving...' : isEditing ? 'Save changes' : 'Add task'}
                    </button>
                </div>
            </div>

        </form>
    )
}
