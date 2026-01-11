import { UserNav } from '@/components/dashboard/user-nav'
import { NavLinks } from '@/components/dashboard/nav-links'
import { User } from '@supabase/supabase-js'

interface HeaderProps {
    user: User
}

export function Header({ user }: HeaderProps) {
    return (
        <nav className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-xl sticky top-0 z-50 h-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
                <div className="flex items-center h-full -ml-4 sm:-ml-6 lg:-ml-8">
                     {/* Negative margin to counteract container padding for edge-to-edge look on left if desired, 
                         or just assume the user wants them 'fit' inside. 
                         The user said "fit dengan navbar untuk atas dan bawah". 
                         If nested in a padded container, h-full fits height. 
                         Let's assume standard container padding is desired but buttons should be full height of that container.
                         Actually, standard dashboard headers usually have the logo/nav aligned with content.
                         But "tidak memiliki gap atas dan bawah" might imply they want it to look like a tab or sidebar-style header.
                         I will keep the padding but ensure h-16 is used and items-center is respected.
                         Wait, if I have px-4 and h-16, the div is h-16.
                         NavLinks is h-full -> h-16.
                         Items-center centers it vertically.
                         If I want it "fit", it works.
                         However, to truly have "no gap", I might need to ensure no borders interfere.
                         Let's stick to simple h-full.
                      */}
                    <NavLinks />
                </div>
                <UserNav userEmail={user.email} avatarUrl={user.user_metadata?.avatar_url} />
            </div>
        </nav>
    )
}
