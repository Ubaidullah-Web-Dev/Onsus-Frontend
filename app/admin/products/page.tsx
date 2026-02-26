"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
    Plus,
    Search,
    Filter,
    Edit2,
    Trash2,
    ExternalLink,
    RefreshCw,
    Package
} from 'lucide-react';

export default function AdminProductsPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState<number | null>(null);

    // Search & Filter State
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const fetchProducts = async () => {
        try {
            const res = await fetch('http://127.0.0.1:8000/api/products', { cache: 'no-store' });
            const data = await res.json();
            setProducts(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this product?")) return;
        setDeleting(id);
        try {
            const res = await fetch(`http://127.0.0.1:8000/api/products/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setProducts(products.filter(p => p.id !== id));
            }
        } catch (e) {
            alert("Failed to delete product");
        } finally {
            setDeleting(null);
        }
    };

    // Client-side filtering logic
    const filteredProducts = products.filter(product => {
        const query = searchTerm.trim().toLowerCase();
        const matchesSearch = product.name.toLowerCase().includes(query);
        const matchesStatus = statusFilter === "all" || product.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <RefreshCw className="w-10 h-10 text-red-600 animate-spin" />
                <p className="text-slate-500 font-bold mt-4 uppercase tracking-widest text-xs">Fetching Inventory...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Products</h1>
                    <p className="text-slate-500 font-medium">Manage your inventory and product listings.</p>
                </div>
                <Link
                    href="/admin/products/new"
                    className="bg-red-600 text-white px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-red-700 transition-all shadow-lg shadow-red-500/20 active:scale-95"
                >
                    <Plus className="w-4 h-4" />
                    Add Product
                </Link>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by product name..."
                        className="w-full bg-slate-50 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-red-500/20 transition-all placeholder:text-slate-400 font-medium"
                    />
                </div>

                <div className="relative group">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="appearance-none bg-slate-50 hover:bg-slate-100 px-4 py-2 pr-10 rounded-xl text-sm font-bold text-slate-600 transition-colors border-none focus:ring-2 focus:ring-red-500/20 cursor-pointer"
                    >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>
                    <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-100">
                            <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Product</th>
                            <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                            <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Price</th>
                            <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Stock</th>
                            <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Code</th>
                            <th className="px-6 py-4 text-right pr-6 text-xs font-black text-slate-400 uppercase tracking-widest">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {filteredProducts.map((product: any) => (
                            <tr key={product.id} className="hover:bg-slate-50/30 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-slate-100 rounded-lg flex-shrink-0 overflow-hidden flex items-center justify-center">
                                            <Package className="w-5 h-5 text-slate-300" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-bold text-slate-900 group-hover:text-red-600 transition-colors truncate">{product.name}</p>
                                            <p className="text-xs font-medium text-slate-400 truncate max-w-[200px]">{product.description || 'No description'}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${product.status === 'active'
                                        ? 'bg-green-50 text-green-600 border border-green-100'
                                        : 'bg-slate-50 text-slate-500 border border-slate-100'
                                        }`}>
                                        {product.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-sm font-black text-slate-900">${product.price}</p>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-sm font-bold text-slate-700">{product.quantity} <span className="text-[10px] text-slate-400">{product.baseUnit?.symbol}</span></p>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-xs font-mono font-bold text-slate-400">#{product.code}</p>
                                </td>
                                <td className="px-6 py-4 text-right pr-6">
                                    <div className="flex items-center justify-end gap-2">
                                        <Link
                                            href={`/admin/products/${product.id}/edit`}
                                            className="p-2 hover:bg-white rounded-lg border border-transparent hover:border-slate-200 text-slate-400 hover:text-red-600 transition-all shadow-sm"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(product.id)}
                                            className="p-2 hover:bg-white rounded-lg border border-transparent hover:border-slate-200 text-slate-400 hover:text-red-600 transition-all shadow-sm disabled:opacity-50"
                                            disabled={deleting === product.id}
                                        >
                                            {deleting === product.id ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                                        </button>
                                        <Link
                                            href={`/products/${product.slug}`}
                                            target="_blank"
                                            className="p-2 hover:bg-white rounded-lg border border-transparent hover:border-slate-200 text-slate-400 hover:text-slate-900 transition-all shadow-sm"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {filteredProducts.length === 0 && (
                    <div className="py-24 flex flex-col items-center justify-center text-center">
                        <div className="bg-slate-50 p-6 rounded-full mb-4">
                            <Package className="w-12 h-12 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">No products found</h3>
                        <p className="text-slate-500 font-medium text-sm mt-1 max-w-[250px]">
                            Get started by adding your first product to the inventory.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
