// Returns 'overdue', 'soon', or null
export function getDeadlineStatus(deadline, isComplete) {
    if (!deadline || isComplete) return null

    const now = new Date()
    const due = new Date(deadline)
    const diffMs = due - now
    const diffHours = diffMs / (1000 * 60 * 60)

    if (diffMs < 0) return 'overdue'
    if (diffHours <= 24) return 'soon'
    return null
}

export const DEADLINE_STYLES = {
    overdue: {
        dot: 'bg-red-500',
        banner: 'bg-red-500/10 border-red-500/30 text-red-400',
        label: '⚠ Overdue',
        bannerText: (deadline) =>
            `This task is overdue. Deadline was ${new Date(deadline).toLocaleString()}.`,
    },
    soon: {
        dot: 'bg-yellow-400',
        banner: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400',
        label: '⏰ Due soon',
        bannerText: (deadline) =>
            `Due soon — ${new Date(deadline).toLocaleString()}.`,
    },
}
