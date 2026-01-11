'use client'

import { useSearchParams } from 'next/navigation'
import { DashboardView } from '@/components/views/dashboard-view'
import { NewsView } from '@/components/views/news-view'
import { User } from '@supabase/supabase-js'

interface MainViewsProps {
    user: User | null
}

export function MainViews({ user }: MainViewsProps) {
    const searchParams = useSearchParams()
    const view = searchParams.get('view')

    if (view === 'news') {
        return <NewsView />
    }

    return <DashboardView user={user} />
}
