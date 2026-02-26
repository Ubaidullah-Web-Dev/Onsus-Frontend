import Link from 'next/link';
import {
    LayoutDashboard,
    Package,
    Layers,
    Settings,
    LogOut,
    Menu,
    X,
    ShoppingCart,
    Users
} from 'lucide-react';

export default function AdminSidebar() {
    const navItems = [
        { label: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
        { label: 'Products', icon: Package, href: '/admin/products' },
        { label: 'Product Groups', icon: Layers, href: '/admin/product-groups' },
        { label: 'Orders', icon: ShoppingCart, href: '/admin/orders' },
        { label: 'Customers', icon: Users, href: '/admin/customers' },
        { label: 'Settings', icon: Settings, href: '/admin/settings' },
    ];

    return (
        <aside className="w-64 h-screen bg-[#0f172a] text-slate-300 flex flex-col fixed left-0 top-0 border-r border-slate-800">
            {/* Logo */}
            <div className="p-6 flex items-center gap-3">
                <div className="bg-red-600 p-2 rounded-lg">
                    <Package className="text-white w-6 h-6" />
                </div>
                <span className="font-black text-xl text-white tracking-tight">ADMIN</span>
            </div>

            {/* Nav Links */}
            <nav className="flex-1 px-4 mt-4 space-y-1">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition-all group"
                    >
                        <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        <span className="font-medium text-sm">{item.label}</span>
                    </Link>
                ))}
            </nav>

            {/* Bottom Section */}
            <div className="p-4 border-t border-slate-800">
                <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-red-500/10 hover:text-red-500 transition-all group text-slate-400">
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium text-sm">Logout</span>
                </button>
            </div>
        </aside>
    );
}
