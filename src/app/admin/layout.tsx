import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Check if user is authenticated
    if (!user) {
        redirect('/login')
    }

    // Check if user has admin role
    const isAdmin = user.user_metadata?.role === 'admin'
    if (!isAdmin) {
        redirect('/')
    }

    return (
        <div className="min-h-screen bg-zinc-950">
            {/* Header */}
            <header className="h-16 border-b border-zinc-800 bg-zinc-900 flex items-center px-6">
                <h1 className="text-lg font-semibold text-white">IPO Analysis Admin</h1>
                <div className="ml-auto flex items-center gap-4">
                    <span className="text-sm text-zinc-400">{user.email}</span>
                    <form action="/api/auth/signout" method="POST">
                        <button
                            type="submit"
                            className="text-sm text-zinc-400 hover:text-white transition-colors"
                        >
                            Logout
                        </button>
                    </form>
                </div>
            </header>

            {/* Main Content */}
            <main className="p-6">
                {children}
            </main>
        </div>
    )
}
