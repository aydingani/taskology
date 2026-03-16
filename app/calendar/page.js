import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Header from '@/components/Header'
import CalendarContainer from '@/components/CalendarContainer'

export default async function CalendarPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) redirect('/login')

    return (
        <div className="flex flex-col h-screen bg-slate-950">
            <Header email={user.email} />
            <CalendarContainer />
        </div>
    )
}
