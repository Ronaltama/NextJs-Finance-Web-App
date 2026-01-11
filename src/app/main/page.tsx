import { createClient } from '@/lib/supabase/server'
import { MainViews } from '@/components/views/main-views'

export default async function MainPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    return <MainViews user={user} />
}
