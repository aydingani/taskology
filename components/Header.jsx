'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function Header({ email }) {
    const router = useRouter()

    async function handleSignOut() {
        const supabase = createClient()
        await supabase.auth.signOut()
        router.push('/login')
    }

    return (
        <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900">
            <h1 className="text-lg font-semibold text-white tracking-tight">
                📋 My Tasks
            </h1>
            <div className="flex items-center gap-4">
                <span className="text-sm text-slate-400">{email}</span>
                <button
                    onClick={handleSignOut}
                    className="text-sm text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 px-3 py-1.5 rounded-lg transition"
                >
                    Sign out
                </button>
            </div>
        </header>
    )
}
