"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    Save,
    X,
    Layers,
    Hash,
    Type,
    CheckCircle2,
    RefreshCw
} from "lucide-react";
import Link from "next/link";

export default function NewProductGroupPage() {
    const router = useRouter();
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        code: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        try {
            const res = await fetch("http://127.0.0.1:8000/api/product-groups", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: formData.name,
                    code: parseInt(formData.code)
                })
            });

            if (res.ok) {
                setSuccess(true);
                setTimeout(() => {
                    router.push("/admin/product-groups");
                    router.refresh();
                }, 1500);
            } else {
                const error = await res.json();
                alert(`Error: ${error.error || 'Failed to create group'}`);
            }
        } catch (err) {
            alert("Connection error. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <div className="bg-green-100 p-6 rounded-full mb-6 text-green-600">
                    <CheckCircle2 className="w-16 h-16 animate-bounce" />
                </div>
                <h2 className="text-3xl font-black text-slate-900">Group Created!</h2>
                <p className="text-slate-500 font-medium mt-2">Redirecting to group list...</p>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/product-groups"
                        className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all text-slate-500 hover:text-slate-900 group"
                    >
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">New Product Group</h1>
                        <p className="text-slate-500 font-medium">Create a category for your products.</p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <Type className="w-3 h-3 text-red-500" />
                            Group Name
                        </label>
                        <input
                            required
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            type="text"
                            placeholder="e.g. Bulk Grains, Dairy Products"
                            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-base font-bold focus:border-red-500/50 transition-all outline-none"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <Hash className="w-3 h-3 text-blue-500" />
                            Internal Code
                        </label>
                        <input
                            required
                            name="code"
                            value={formData.code}
                            onChange={handleChange}
                            type="number"
                            placeholder="e.g. 101"
                            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-base font-bold focus:border-red-500/50 transition-all outline-none"
                        />
                    </div>
                </div>

                <div className="flex gap-4">
                    <button
                        disabled={saving}
                        type="submit"
                        className="flex-1 bg-slate-900 text-white p-5 rounded-3xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 disabled:opacity-50"
                    >
                        {saving ? (
                            <RefreshCw className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                <Save className="w-5 h-5" />
                                Create Group
                            </>
                        )}
                    </button>
                    <Link
                        href="/admin/product-groups"
                        className="p-5 bg-white text-slate-500 border border-slate-200 rounded-3xl font-black text-sm uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
                    >
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
}
