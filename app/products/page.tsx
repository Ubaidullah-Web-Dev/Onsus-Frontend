// app/products/page.tsx
// Fetches all products from the Symfony backend and displays them

interface UnitInfo {
    unitId: number;
    name: string;
    symbol: string;
    isPrimary: boolean;
}

interface Product {
    id: number;
    name: string;
    description: string | null;
    baseUnit: {
        id: number;
        name: string;
        symbol: string;
    };
    availableUnits: UnitInfo[];
    price: number;
    quantity: number;
    slug: string;
    code: number;
    status: string;
    createdAt: string;
    updatedAt: string;
}

async function getProducts(): Promise<Product[]> {
    try {
        const res = await fetch('http://127.0.0.1:8000/api/products', {
            cache: 'no-store',
        });
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
    } catch {
        return [];
    }
}

export default async function ProductsPage() {
    const products = await getProducts();

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-8 py-6">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Products</h1>
                        <p className="text-sm text-gray-500 mt-1">
                            {products.length} product{products.length !== 1 ? 's' : ''} found
                        </p>
                    </div>
                    <span className="bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full animate-pulse">
                        Live from API
                    </span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-8 py-8">
                {/* Empty state */}
                {products.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <div className="bg-gray-100 rounded-full p-6 mb-4">
                            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4" />
                            </svg>
                        </div>
                        <h2 className="text-lg font-semibold text-gray-700">No products yet</h2>
                        <p className="text-gray-400 text-sm mt-1">
                            Add your first product via <code className="bg-gray-100 px-1 rounded">POST /api/products</code>
                        </p>
                    </div>
                )}

                {/* Product Grid */}
                {products.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
                            >
                                {/* Top bar / status pill */}
                                <div className="bg-gradient-to-r from-red-600 to-red-400 h-1.5" />

                                <div className="p-5">
                                    {/* Name & status */}
                                    <div className="flex items-start justify-between gap-2 mb-3">
                                        <h2 className="text-base font-bold text-gray-900 leading-tight group-hover:text-red-600 transition-colors">
                                            {product.name}
                                        </h2>
                                        <span
                                            className={`shrink-0 text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md ${product.status === 'active'
                                                ? 'bg-green-100 text-green-700 border border-green-200'
                                                : 'bg-gray-100 text-gray-500 border border-gray-200'
                                                }`}
                                        >
                                            {product.status ?? 'N/A'}
                                        </span>
                                    </div>

                                    {/* Description */}
                                    <p className="text-sm text-gray-500 mb-4 line-clamp-2 min-h-[40px]">
                                        {product.description ?? 'No description provided.'}
                                    </p>

                                    {/* Stats row */}
                                    <div className="grid grid-cols-2 gap-3 mb-4">
                                        <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                                            <p className="text-[10px] uppercase font-bold text-gray-400 mb-0.5">Price</p>
                                            <p className="text-base font-black text-gray-900">${product.price}</p>
                                        </div>
                                        <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                                            <p className="text-[10px] uppercase font-bold text-gray-400 mb-0.5">Quantity</p>
                                            <p className="text-base font-black text-gray-900">
                                                {product.quantity}
                                                <span className="ml-1 text-xs font-bold text-red-500">{product.baseUnit?.symbol}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Available Units (Multi-unit support) */}
                                    <div className="mb-4">
                                        <p className="text-[10px] uppercase font-bold text-gray-400 mb-2">Available In</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {product.availableUnits?.map((unit) => (
                                                <span
                                                    key={unit.unitId}
                                                    title={unit.name}
                                                    className={`text-[10px] font-bold px-2 py-0.5 rounded border ${unit.isPrimary
                                                            ? 'bg-red-50 text-red-600 border-red-100'
                                                            : 'bg-white text-gray-600 border-gray-100 shadow-sm'
                                                        }`}
                                                >
                                                    {unit.symbol}
                                                </span>
                                            ))}
                                            {(!product.availableUnits || product.availableUnits.length === 0) && (
                                                <span className="text-[10px] text-gray-400 italic">No secondary units</span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Meta info */}
                                    <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 border-t border-gray-100 pt-3">
                                        <span className="bg-gray-100 px-2 py-0.5 rounded uppercase tracking-tighter">SKU #{product.code}</span>
                                        <span className="text-gray-300">{product.baseUnit?.name}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
