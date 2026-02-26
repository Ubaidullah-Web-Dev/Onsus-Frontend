"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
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
    code: number;
}

export default function NewProductPage() {
    const router = useRouter();
    const [units, setUnits] = useState<Unit[]>([]);
    const [allGroups, setGroups] = useState<ProductGroup[]>([]);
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
        status: "active"
    });

    const [assignedGroups, setAssignedGroups] = useState<ProductGroup[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [uRes, gRes] = await Promise.all([
                    fetch("http://127.0.0.1:8000/api/units"),
                    fetch("http://127.0.0.1:8000/api/product-groups")
                ]);
                const uData = await uRes.json();
                const gData = await gRes.json();
                setUnits(uData);
                setGroups(gData);
                if (uData.length > 0) setFormData(p => ({ ...p, unitId: uData[0].id.toString() }));
            } catch (err) {
                console.error("Failed to load dependency data", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const newData = { ...prev, [name]: value };
            if (name === "name") {
                newData.slug = value.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");
            }
            return newData;
        });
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
            // 1. Create Product
            const res = await fetch("http://127.0.0.1:8000/api/products", {
                method: "POST",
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
                const product = await res.json();

                // 2. Assign to Groups
                await Promise.all(assignedGroups.map(group =>
                    fetch(`http://127.0.0.1:8000/api/product-groups/${group.id}/products/${product.id}`, {
                        method: "POST"
                    })
                ));

                setSuccess(true);
                setTimeout(() => {
                    router.push("/admin/products");
                    router.refresh();
                }, 1500);
            } else {
                const error = await res.json();
                alert(`Error: ${error.error || 'Failed to save product'}`);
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
                <p className="text-slate-500 font-bold mt-4 uppercase tracking-widest text-xs">Preparing Workspace...</p>
            </div>
        );
    }

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <div className="bg-green-100 p-6 rounded-full mb-6 text-green-600">
                    <CheckCircle2 className="w-16 h-16 animate-bounce" />
                </div>
                <h2 className="text-3xl font-black text-slate-900">Success!</h2>
                <p className="text-slate-500 font-medium mt-2">New product added to inventory. Redirecting...</p>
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
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Create Product</h1>
                        <p className="text-slate-500 font-medium">Define your new inventory item.</p>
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
                                placeholder="Enter product name..."
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-base font-bold focus:border-red-500/50 transition-all outline-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <AtSign className="w-3 h-3 text-blue-500" />
                                slug (Auto-generated)
                            </label>
                            <input
                                required
                                name="slug"
                                value={formData.slug}
                                onChange={handleChange}
                                type="text"
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold text-slate-500 font-mono outline-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe the product details..."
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
                                Initial Quantity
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
                                Assign Initial Groups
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
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <Tag className="w-3 h-3" />
                                Numeric Code
                            </label>
                            <input
                                required
                                name="code"
                                value={formData.code}
                                onChange={handleChange}
                                type="number"
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold outline-none"
                            />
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
                                    Save Product
                                </>
                            )}
                        </button>
                        <Link
                            href="/admin/products"
                            className="w-full bg-white text-slate-500 p-5 rounded-3xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 border border-slate-200 hover:bg-slate-50 transition-all active:scale-95"
                        >
                            <X className="w-5 h-5" />
                            Discard
                        </Link>
                    </div>
                </div>
            </form>
        </div>
    );
}
