"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
    Plus,
    Layers,
    Edit2,
    Trash2,
    ArrowRight,
    RefreshCw
} from 'lucide-react';

export default function AdminGroupsPage() {
    const [groups, setGroups] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchGroups = async () => {
        try {
            const res = await fetch('http://127.0.0.1:8000/api/product-groups', { cache: 'no-store' });
            const data = await res.json();
            setGroups(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGroups();
    }, []);

    const handleDelete = async (id: number) => {
        if (!confirm("Delete this group? Links to products will be removed too.")) return;
        try {
            const res = await fetch(`http://127.0.0.1:8000/api/product-groups/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setGroups(groups.filter(g => g.id !== id));
            }
        } catch (e) {
            alert("Failed to delete group");
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <RefreshCw className="w-10 h-10 text-red-600 animate-spin" />
                <p className="text-slate-500 font-bold mt-4 uppercase tracking-widest text-xs">Loading Groups...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Product Groups</h1>
                    <p className="text-slate-500 font-medium">Categorize your products into bulk or retail groups.</p>
                </div>
                <Link
                    href="/admin/product-groups/new"
                    className="bg-slate-900 text-white px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-200"
                >
                    <Plus className="w-4 h-4" />
                    New Group
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groups.map((group: any) => (
                    <div key={group.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                        <Layers className="absolute -right-4 -bottom-4 w-32 h-32 text-slate-50 opacity-[0.03] group-hover:scale-110 transition-transform duration-500" />

                        <div className="flex items-start justify-between">
                            <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-red-50 transition-colors">
                                <Layers className="w-6 h-6 text-slate-600 group-hover:text-red-600 transition-colors" />
                            </div>
                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => handleDelete(group.id)}
                                    className="p-2 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-500"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <div className="mt-6">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest border border-slate-100 px-2 py-0.5 rounded">Code #{group.code}</span>
                            <h3 className="text-xl font-black text-slate-900 mt-2">{group.name}</h3>
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                            <Link
                                href={`/admin/product-groups/${group.id}/manage`}
                                className="flex items-center gap-2 text-xs font-black text-red-600 hover:gap-3 transition-all uppercase tracking-widest"
                            >
                                Manage Products
                                <ArrowRight className="w-3 h-3" />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
