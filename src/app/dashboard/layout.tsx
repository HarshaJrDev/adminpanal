'use client'

import Link from 'next/link'

const navItems = [
    { name: 'Home', href: '/dashboard' },
    { name: 'Orders', href: '/dashboard/orders' },
    { name: 'Menu', href: '/dashboard/menu' },
    { name: 'Customers', href: '/dashboard/customers' },
    { name: 'Delivery Boys', href: '/dashboard/delivery' },
    { name: 'Reports & Analytics', href: '/dashboard/reports' },
    { name: 'Customer Feedback', href: '/dashboard/feedback' },
    { name: 'Settings', href: '/dashboard/settings' },
]

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex w-screen h-screen overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between p-6">
                <div>
                    <h2 className="text-xl font-bold mb-6">🍽️ Admin</h2>
                    <nav className="space-y-2">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="block px-4 py-2 rounded hover:bg-slate-800 transition-colors"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Logout Button */}
                <div className="mt-6 border-t border-white/20 pt-4">
                    <button
                        className="w-full text-left px-4 py-2 rounded hover:bg-red-600 transition-colors bg-red-500"
                        onClick={() => {
                            // Add your logout logic here
                            console.log('Logging out...')
                        }}
                    >
                        🔒 Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-slate-950 text-white">
                <div className="p-6">{children}</div>
            </main>
        </div>
    )
}
