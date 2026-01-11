'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { cn } from '@/lib/utils'

export function NavLinks() {
    const searchParams = useSearchParams()
    const view = searchParams.get('view')
    
    // Default to dashboard if no view param or view is dashboard
    const isDashboard = !view || view === 'dashboard'
    const isNews = view === 'news'

    // Helper to determine active state
    const isActive = (check: 'dashboard' | 'news') => {
        if (check === 'dashboard') return isDashboard
        if (check === 'news') return isNews
        return false
    }

    return (
        <div className="flex items-center h-full">
            <Link 
                href="/main?view=dashboard"
                className={cn(
                    "group relative h-full transition-all duration-300 ease-in-out block",
                    isActive('dashboard') ? "w-32" : "w-16"
                )}
            >
                {/* Visual/Content Container with Overflow Hidden */}
                <div className={cn(
                    "absolute inset-0 flex items-center justify-center overflow-hidden border-r border-zinc-800 transition-colors duration-300",
                    isActive('dashboard') ? "bg-zinc-900" : "bg-transparent group-hover:bg-zinc-900"
                )}>
                    <div className="flex items-center justify-center whitespace-nowrap z-10">
                        <span className={cn(
                            "transition-all duration-300 absolute",
                            isActive('dashboard') ? "opacity-0" : "opacity-100"
                        )}>
                            D
                        </span>
                        <span className={cn(
                             "transition-all duration-300 absolute",
                             isActive('dashboard') ? "opacity-100" : "opacity-0"
                        )}>
                            DASHBOARD
                        </span>
                    </div>
                </div>

                {/* Tooltip for Inactive State - Outside Overflow Hidden */}
                {!isActive('dashboard') && (
                    <div className="absolute top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-800 text-xs px-2 py-1 rounded text-white whitespace-nowrap pointer-events-none z-50 shadow-lg border border-zinc-700">
                        Dashboard
                    </div>
                )}
            </Link>

            <Link 
                href="/main?view=news"
                className={cn(
                    "group relative h-full transition-all duration-300 ease-in-out block",
                    isActive('news') ? "w-32" : "w-16"
                )}
            >
               {/* Visual/Content Container with Overflow Hidden */}
               <div className={cn(
                    "absolute inset-0 flex items-center justify-center overflow-hidden border-r border-zinc-800 transition-colors duration-300",
                    isActive('news') ? "bg-zinc-900" : "bg-transparent group-hover:bg-zinc-900"
                )}>
                    <div className="flex items-center justify-center whitespace-nowrap z-10">
                        <span className={cn(
                            "transition-all duration-300 absolute",
                            isActive('news') ? "opacity-0" : "opacity-100"
                        )}>
                            N
                        </span>
                        <span className={cn(
                            "transition-all duration-300 absolute",
                            isActive('news') ? "opacity-100" : "opacity-0"
                        )}>
                            NEWS
                        </span>
                    </div>
                </div>

                 {/* Tooltip for Inactive State - Outside Overflow Hidden */}
                 {!isActive('news') && (
                    <div className="absolute top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-800 text-xs px-2 py-1 rounded text-white whitespace-nowrap pointer-events-none z-50 shadow-lg border border-zinc-700">
                        News
                    </div>
                )}
            </Link>
        </div>
    )
}
