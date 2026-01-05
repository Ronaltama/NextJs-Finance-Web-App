import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function AdminDashboard() {
    const supabase = await createClient()

    // Get IPO count
    const { count } = await supabase
        .from('ipos')
        .select('*', { count: 'exact', head: true })

    return (
        <div className="max-w-4xl">
            <h2 className="text-2xl font-bold text-white mb-2">Dashboard</h2>
            <p className="text-zinc-400 mb-8">Selamat datang di panel admin IPO Analysis</p>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="p-6 bg-zinc-900 rounded-xl border border-zinc-800">
                    <p className="text-sm text-zinc-400 mb-1">Total IPO</p>
                    <p className="text-3xl font-bold text-white">{count || 0}</p>
                </div>
                <div className="p-6 bg-zinc-900 rounded-xl border border-zinc-800">
                    <p className="text-sm text-zinc-400 mb-1">Draft</p>
                    <p className="text-3xl font-bold text-yellow-400">-</p>
                </div>
                <div className="p-6 bg-zinc-900 rounded-xl border border-zinc-800">
                    <p className="text-sm text-zinc-400 mb-1">Published</p>
                    <p className="text-3xl font-bold text-green-400">-</p>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-4">
                <Link
                    href="/admin/ipo/new"
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                >
                    + Tambah IPO Baru
                </Link>
                <Link
                    href="/admin/ipo"
                    className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-medium rounded-lg transition-colors"
                >
                    Lihat Semua IPO
                </Link>
            </div>
        </div>
    )
}
