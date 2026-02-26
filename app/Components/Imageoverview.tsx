import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function Imageoverview() {
    return (
        <div className="flex gap-4 w-full h-full">
            {/* Left Large Banner */}
            <div className="relative flex-1 rounded-lg overflow-hidden group">
                <Image
                    src="/images/hero_tv.png"
                    alt="The New Standard"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 flex flex-col justify-center p-12 text-white">
                    <h2 className="text-5xl font-bold mb-4 leading-tight">
                        The New <br /> Standard
                    </h2>
                    <p className="text-lg opacity-90 mb-6">Under favorable 360 cameras</p>
                    <div className="mb-8">
                        <span className="text-xl">From</span>
                        <div className="text-6xl font-black text-yellow-400">$287</div>
                    </div>
                    <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-6 py-3 rounded-full border border-white/30 transition-all w-fit group/btn font-medium">
                        <span>Shop now</span>
                        <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" />
                    </button>
                </div>
            </div>

            {/* Right Column with two smaller banners */}
            <div className="flex flex-col gap-4 w-[350px]">
                {/* Top Right Banner */}
                <div className="relative flex-1 rounded-lg overflow-hidden group">
                    <Image
                        src="/images/hero_360.png"
                        alt="360 Camera Deals"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-indigo-900/40 flex flex-col justify-center p-8 text-white">
                        <div className="absolute top-4 left-4 bg-[#ff4d4d] text-[10px] font-bold py-1 px-2 rounded-full uppercase tracking-wider">
                            SALE 17%
                        </div>
                        <p className="text-xs uppercase tracking-widest opacity-80 mb-2">CATCH BIG</p>
                        <h3 className="text-2xl font-bold mb-1">DEALS</h3>
                        <p className="text-xs opacity-80 mb-4">ON THE CAMERAS</p>
                        <button className="flex items-center gap-1 text-sm font-medium hover:underline group/btn">
                            <span>Shop now</span>
                            <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
                        </button>
                    </div>
                </div>

                {/* Bottom Right Banner */}
                <div className="relative flex-1 rounded-lg overflow-hidden group">
                    <Image
                        src="/images/hero_camera.png"
                        alt="Camera Deals"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-purple-900/40 flex flex-col justify-center p-8 text-white">
                        <div className="absolute top-4 left-4 bg-[#ff4d4d] text-[10px] font-bold py-1 px-2 rounded-full uppercase tracking-wider">
                            SALE 10%
                        </div>
                        <p className="text-xs uppercase tracking-widest opacity-80 mb-2">CATCH BIG</p>
                        <h3 className="text-2xl font-bold mb-1">DEALS</h3>
                        <p className="text-xs opacity-80 mb-4">ON THE CAMERAS</p>
                        <button className="flex items-center gap-1 text-sm font-medium hover:underline group/btn">
                            <span>Shop now</span>
                            <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
