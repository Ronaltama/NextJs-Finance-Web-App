import { User } from '@supabase/supabase-js'

interface DashboardViewProps {
    user: User | null
}

export function DashboardView({ user }: DashboardViewProps) {
    return (
        <main className="p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <div className="p-6 rounded-xl bg-zinc-900 border border-zinc-800">
                        <h3 className="text-lg font-medium text-zinc-200 mb-2">Welcome</h3>
                        <p className="text-zinc-500">You are logged in as {user?.email}</p>
                        </div>
                </div>
            </div>
        </main>
    )
}
