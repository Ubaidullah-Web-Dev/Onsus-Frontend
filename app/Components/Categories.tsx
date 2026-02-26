import React from 'react';
import { ChevronRight, Grid } from 'lucide-react';

const categories = [
    "Apparel",
    "Automotive parts",
    "Beauty & personal care",
    "Consumer Electronics",
    "Furniture",
    "Home products",
    "Machinery",
    "Timepieces, jewelry & eyewear",
    "Tool & hardware",
    "Bestseller"
];

export default function Categories() {
    return (
        <div className="w-full max-w-[280px] bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
            <div className="bg-[#ff4d4d] text-white p-3 flex items-center gap-2 font-medium">
                <Grid size={18} />
                <span>All departments</span>
            </div>
            <div className="divide-y divide-gray-100">
                {categories.map((category, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between p-3 hover:bg-gray-50 cursor-pointer transition-colors group"
                    >
                        <span className="text-gray-700 text-sm group-hover:text-[#ff4d4d]">{category}</span>
                        <ChevronRight size={16} className="text-gray-400 group-hover:text-[#ff4d4d]" />
                    </div>
                ))}
            </div>
        </div>
    );
}
