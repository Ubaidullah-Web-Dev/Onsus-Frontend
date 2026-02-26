"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import {
    ArrowLeft,
    Search,
    Plus,
    X,
    Layers,
    Check,
    AlertCircle,
    Info,
    RefreshCw,
    Package,
    Edit3,
    Save
} from "lucide-react";
import Link from "next/link";

export default function ManageGroupProductsPage() {
    const params = useParams();
    const groupId = params.id;

    const [group, setGroup] = useState<any>(null);
    const [allProducts, setAllProducts] = useState<any[]>([]);
    const [currentProducts, setCurrentProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState<number | null>(null);
    const [search, setSearch] = useState("");

    // Editing group state
    const [isEditingGroup, setIsEditingGroup] = useState(false);
    const [editGroupData, setEditGroupData] = useState({ name: "", code: "" });
    const [groupSaving, setGroupSaving] = useState(false);

    const fetchData = async () => {
        try {
            const [groupRes, productsRes] = await Promise.all([
                fetch(`http://127.0.0.1:8000/api/product-groups/${groupId}/products`),
                fetch(`http://127.0.0.1:8000/api/products`)
            ]);

            const groupData = await groupRes.json();
            const allProductsData = await productsRes.json();

            setGroup(groupData.group);
            setEditGroupData({
                name: groupData.group.name,
                code: groupData.group.code.toString()
            });
            setCurrentProducts(groupData.products || []);
            setAllProducts(allProductsData);
        } catch (err) {
            console.error("Fetch failed", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [groupId]);

    const handleAdd = async (productId: number) => {
        setActionLoading(productId);
        try {
            const res = await fetch(`http://127.0.0.1:8000/api/product-groups/${groupId}/products/${productId}`, {
                method: "POST"
            });
            if (res.ok) {
                await fetchData();
            }
        } catch (err) {
            console.error("Failed to add product", err);
        } finally {
            setActionLoading(null);
        }
    };

    const handleRemove = async (productId: number) => {
        setActionLoading(productId);
        try {
            const res = await fetch(`http://127.0.0.1:8000/api/product-groups/${groupId}/products/${productId}`, {
                method: "DELETE"
            });
            if (res.ok) {
                await fetchData();
            }
        } catch (err) {
            console.error("Failed to remove product", err);
        } finally {
            setActionLoading(null);
        }
    };

    const handleUpdateGroup = async () => {
        setGroupSaving(true);
        try {
            const res = await fetch(`http://127.0.0.1:8000/api/product-groups/${groupId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: editGroupData.name,
                    code: parseInt(editGroupData.code)
                })
            });
            if (res.ok) {
                await fetchData();
                setIsEditingGroup(false);
            }
        } catch (err) {
            console.error("Update group failed", err);
        } finally {
            setGroupSaving(null);
        }
    };

    const filteredProducts = allProducts.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) &&
        !currentProducts.find(cp => cp.id === p.id)
    );

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <RefreshCw className="w-10 h-10 text-red-600 animate-spin" />
                <p className="text-slate-500 font-bold mt-4 uppercase tracking-widest text-xs">Loading Management Console...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/admin/product-groups" className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all text-slate-500">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight text-red-600">Group Console</h1>
                        <p className="text-slate-500 font-medium">Assign or remove products from the group.</p>
                    </div>
                </div>
            </div>

            {/* Group Info Section */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
                <Layers className="absolute -right-6 -bottom-6 w-32 h-32 text-slate-50" />

                <div className="relative z-10 flex-1">
                    {isEditingGroup ? (
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Group Name</label>
                                <input
                                    value={editGroupData.name}
                                    onChange={(e) => setEditGroupData(p => ({ ...p, name: e.target.value }))}
                                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:border-red-500/20"
                                />
                            </div>
                            <div className="w-32">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Code</label>
                                <input
                                    value={editGroupData.code}
                                    type="number"
                                    onChange={(e) => setEditGroupData(p => ({ ...p, code: e.target.value }))}
                                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:border-red-500/20"
                                />
                            </div>
                        </div>
                    ) : (
                        <div>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 py-0.5 bg-slate-50 rounded border border-slate-100">Code: #{group?.code}</span>
                            <h2 className="text-2xl font-black text-slate-900 mt-2 uppercase">{group?.name}</h2>
                        </div>
                    )}
                </div>

                <div className="relative z-10 flex gap-2">
                    {isEditingGroup ? (
                        <>
                            <button
                                onClick={handleUpdateGroup}
                                disabled={groupSaving}
                                className="bg-slate-900 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg active:scale-95"
                            >
                                {groupSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4" /> Save Changes</>}
                            </button>
                            <button
                                onClick={() => setIsEditingGroup(false)}
                                className="bg-white text-slate-500 border border-slate-200 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all"
                            >
                                Cancel
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => setIsEditingGroup(true)}
                            className="bg-white text-slate-600 border border-slate-200 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm active:scale-95"
                        >
                            <Edit3 className="w-4 h-4" />
                            Edit Profile
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left: Products IN group */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            Current Members ({currentProducts.length})
                        </h3>
                    </div>
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden min-h-[460px] flex flex-col">
                        <div className="flex-1 divide-y divide-slate-50">
                            {currentProducts.map(product => (
                                <div key={product.id} className="p-4 flex items-center justify-between hover:bg-slate-50 group">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-slate-100 rounded-lg border border-slate-200 flex-shrink-0" />
                                        <div>
                                            <p className="text-sm font-bold text-slate-900 group-hover:text-red-600 transition-colors uppercase">{product.name}</p>
                                            <p className="text-[10px] font-bold text-slate-400">ID: #{product.id} | Price: ${product.price}</p>
                                        </div>
                                    </div>
                                    <button
                                        disabled={actionLoading !== null}
                                        onClick={() => handleRemove(product.id)}
                                        className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                    >
                                        {actionLoading === product.id ? (
                                            <RefreshCw className="w-5 h-5 animate-spin" />
                                        ) : (
                                            <X className="w-5 h-5" />
                                        )}
                                    </button>
                                </div>
                            ))}
                            {currentProducts.length === 0 && (
                                <div className="py-32 text-center">
                                    <AlertCircle className="w-10 h-10 text-slate-100 mx-auto mb-2" />
                                    <p className="text-sm font-bold text-slate-300">Empty Group.</p>
                                    <p className="text-xs text-slate-300 mt-1 uppercase tracking-tighter">Add products from the right panel.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right: Add new products */}
                <div className="space-y-4">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Available Selection</h3>
                    <div className="bg-slate-900 p-8 rounded-3xl space-y-6 shadow-2xl">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search inventory..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full bg-slate-800 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white shadow-sm focus:ring-4 focus:ring-red-500/10 outline-none transition-all"
                            />
                        </div>

                        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            {filteredProducts.map(product => (
                                <div key={product.id} className="bg-slate-800 p-4 rounded-2xl flex items-center justify-between group hover:bg-slate-700 transition-all border border-slate-700">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                                            <Package className="w-4 h-4 text-slate-600" />
                                        </div>
                                        <p className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors">{product.name}</p>
                                    </div>
                                    <button
                                        disabled={actionLoading !== null}
                                        onClick={() => handleAdd(product.id)}
                                        className="bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-500 transition-all shadow-lg active:scale-90 disabled:bg-slate-600"
                                    >
                                        {actionLoading === product.id ? (
                                            <RefreshCw className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <Plus className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>
                            ))}
                            {filteredProducts.length === 0 && search && (
                                <p className="text-center text-xs font-bold text-slate-500 py-4 italic">No matches for "{search}"</p>
                            )}
                            {filteredProducts.length === 0 && !search && (
                                <p className="text-center text-xs font-bold text-slate-500 py-4 italic">Everything is grouped.</p>
                            )}
                        </div>

                        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-2xl flex items-start gap-4">
                            <Info className="w-5 h-5 text-red-500/50 flex-shrink-0" />
                            <p className="text-[11px] font-bold text-slate-500 leading-relaxed uppercase tracking-tighter">
                                Warning: Actions here are immediate. Adding a product will sync it to the group in the database instantly.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
