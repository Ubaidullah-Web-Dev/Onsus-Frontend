"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import {
    ArrowLeft,
    Save,
    X,
    AtSign,
    Tag,
    DollarSign,
    Type,
    Package,
    CheckCircle2,
    RefreshCw,
    Layers,
    Plus
} from "lucide-react";
import Link from "next/link";

interface Unit {
    id: number;
    name: string;
    symbol: string;
}

interface ProductGroup {
    id: number;
    name: string;
}

export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const productId = params.id;

    const [units, setUnits] = useState<Unit[]>([]);
    const [allGroups, setAllGroups] = useState<ProductGroup[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        description: "",
        price: "",
        quantity: "",
        unitId: "",
        code: "",
        status: ""
    });

    const [assignedGroups, setAssignedGroups] = useState<ProductGroup[]>([]);
    const [originalGroupIds, setOriginalGroupIds] = useState<number[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [uRes, gRes, pRes] = await Promise.all([
                    fetch("http://127.0.0.1:8000/api/units"),
                    fetch("http://127.0.0.1:8000/api/product-groups"),
                    fetch(`http://127.0.0.1:8000/api/products/${productId}`)
                ]);

                const unitsData = await uRes.json();
                const groupsData = await gRes.json();
                const productData = await pRes.json();

                if (pRes.ok) {
                    setFormData({
                        name: productData.name,
                        slug: productData.slug,
                        description: productData.description || "",
                        price: productData.price.toString(),
                        quantity: productData.quantity.toString(),
                        unitId: productData.baseUnit?.id.toString() || "",
                        code: productData.code.toString(),
                        status: productData.status
                    });

                    const prodGroups = productData.groups || [];
                    setAssignedGroups(prodGroups);
                    setOriginalGroupIds(prodGroups.map((g: any) => g.id));
                }
                setUnits(unitsData);
                setAllGroups(groupsData);
            } catch (err) {
                console.error("Failed to load data", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [productId]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const toggleGroup = (group: ProductGroup) => {
        setAssignedGroups(prev => {
            if (prev.find(g => g.id === group.id)) {
                return prev.filter(g => g.id !== group.id);
            } else {
                return [...prev, group];
            }
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        try {
            // 1. Update Product
            const res = await fetch(`http://127.0.0.1:8000/api/products/${productId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    price: parseFloat(formData.price),
                    quantity: parseInt(formData.quantity),
                    unitId: parseInt(formData.unitId),
                    code: parseInt(formData.code)
                })
            });

            if (res.ok) {
                // 2. Handle Group Changes
                const currentIds = assignedGroups.map(g => g.id);

                // Groups to add
                const toAdd = currentIds.filter(id => !originalGroupIds.includes(id));
                // Groups to remove
                const toRemove = originalGroupIds.filter(id => !currentIds.includes(id));

                await Promise.all([
                    ...toAdd.map(id => fetch(`http://127.0.0.1:8000/api/product-groups/${id}/products/${productId}`, { method: "POST" })),
                    ...toRemove.map(id => fetch(`http://127.0.0.1:8000/api/product-groups/${id}/products/${productId}`, { method: "DELETE" }))
                ]);

                setSuccess(true);
                setTimeout(() => {
                    router.push("/admin/products");
                    router.refresh();
                }, 1500);
            } else {
                const error = await res.json();
                alert(`Error: ${error.error || 'Failed to update product'}`);
            }
        } catch (err) {
            alert("Connection error. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <RefreshCw className="w-10 h-10 text-red-600 animate-spin" />
                <p className="text-slate-500 font-bold mt-4 uppercase tracking-widest text-xs">Loading Product...</p>
            </div>
        );
    }

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <div className="bg-green-100 p-6 rounded-full mb-6 text-green-600">
                    <CheckCircle2 className="w-16 h-16 animate-bounce" />
                </div>
                <h2 className="text-3xl font-black text-slate-900">Updated!</h2>
                <p className="text-slate-500 font-medium mt-2">Product changes saved. Redirecting...</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/products"
                        className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all text-slate-500 hover:text-slate-900 group"
                    >
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Edit Product</h1>
                        <p className="text-slate-500 font-medium">Update stock info or price for #{formData.code}.</p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12">
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <Type className="w-3 h-3 text-red-500" />
                                Product Name
                            </label>
                            <input
                                required
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                type="text"
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-base font-bold focus:border-red-500/50 transition-all outline-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <AtSign className="w-3 h-3 text-blue-500" />
                                slug (Immutable for SEO)
                            </label>
                            <input
                                readOnly
                                value={formData.slug}
                                type="text"
                                className="w-full bg-slate-100 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold text-slate-400 font-mono outline-none cursor-not-allowed"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={5}
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-medium focus:border-slate-300 transition-all outline-none resize-none"
                            />
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <DollarSign className="w-3 h-3 text-green-500" />
                                Price
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">$</span>
                                <input
                                    required
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    type="number"
                                    step="0.01"
                                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 pl-8 text-base font-bold transition-all outline-none"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <Package className="w-3 h-3 text-orange-500" />
                                Quantity
                            </label>
                            <input
                                required
                                name="quantity"
                                value={formData.quantity}
                                onChange={handleChange}
                                type="number"
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-base font-bold transition-all outline-none"
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Base Unit</label>
                            <select
                                required
                                name="unitId"
                                value={formData.unitId}
                                onChange={handleChange}
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold transition-all outline-none appearance-none cursor-pointer"
                            >
                                {units.map(unit => (
                                    <option key={unit.id} value={unit.id}>{unit.name} ({unit.symbol})</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-4">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <Layers className="w-3 h-3 text-red-500" />
                                Assigned Groups
                            </label>

                            {/* Selected Groups Tags */}
                            <div className="flex flex-wrap gap-2">
                                {assignedGroups.map(group => (
                                    <button
                                        key={group.id}
                                        type="button"
                                        onClick={() => toggleGroup(group)}
                                        className="bg-red-50 text-red-600 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 border border-red-100 hover:bg-red-100 transition-colors"
                                    >
                                        {group.name}
                                        <X className="w-3 h-3" />
                                    </button>
                                ))}
                                {assignedGroups.length === 0 && (
                                    <p className="text-[10px] text-slate-400 font-bold italic uppercase">No groups assigned</p>
                                )}
                            </div>

                            {/* Group Selection Dropdown/List */}
                            <div className="space-y-2 mt-4">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Add to group:</p>
                                <div className="grid grid-cols-1 gap-1 max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                                    {allGroups.map(group => {
                                        const isAssigned = assignedGroups.find(g => g.id === group.id);
                                        return (
                                            <button
                                                key={group.id}
                                                type="button"
                                                onClick={() => toggleGroup(group)}
                                                className={`text-left p-3 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${isAssigned
                                                        ? 'bg-slate-50 text-slate-400 opacity-50 cursor-default'
                                                        : 'bg-white border border-slate-100 hover:border-red-500/30 hover:bg-red-50/30 text-slate-600'
                                                    }`}
                                            >
                                                {group.name}
                                                {!isAssigned && <Plus className="w-3 h-3 text-red-500" />}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Status</label>
                            <div className="flex bg-slate-50 p-1.5 rounded-2xl gap-1">
                                <button
                                    type="button"
                                    onClick={() => setFormData(p => ({ ...p, status: 'active' }))}
                                    className={`flex-1 py-3 text-xs font-black uppercase tracking-wider rounded-xl transition-all ${formData.status === 'active' ? 'bg-white shadow text-green-600' : 'text-slate-400 hober:text-slate-600'}`}
                                >
                                    Active
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData(p => ({ ...p, status: 'inactive' }))}
                                    className={`flex-1 py-3 text-xs font-black uppercase tracking-wider rounded-xl transition-all ${formData.status === 'inactive' ? 'bg-white shadow text-slate-600' : 'text-slate-400 hober:text-slate-600'}`}
                                >
                                    Inactive
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <button
                            disabled={saving}
                            type="submit"
                            className="w-full bg-slate-900 text-white p-5 rounded-3xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95"
                        >
                            {saving ? (
                                <RefreshCw className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    <Save className="w-5 h-5" />
                                    Update Details
                                </>
                            )}
                        </button>
                        <Link
                            href="/admin/products"
                            className="w-full bg-white text-slate-500 p-5 rounded-3xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 border border-slate-200 hover:bg-slate-50 transition-all active:scale-95"
                        >
                            <X className="w-5 h-5" />
                            Cancel
                        </Link>
                    </div>
                </div>
            </form>
        </div>
    );
}
