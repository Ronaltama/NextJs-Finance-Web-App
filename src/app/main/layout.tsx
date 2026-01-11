import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Header } from '@/components/dashboard/header'
import { ReactNode } from 'react'

export default async function MainLayout({ children }: { children: ReactNode }) {
    const supabase = await createClient()

    const { data: { user }, error } = await supabase.auth.getUser()

    if (error || !user) {
        redirect('/login')
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-white">
            <Header user={user} />
            {children}
        </div>
    )
}
