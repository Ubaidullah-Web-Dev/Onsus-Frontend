import React from 'react';
import Categories from './Categories';
import Imageoverview from './Imageoverview';

export default function Herolayout() {
    return (
        <div className="max-w-[1440px] mx-auto px-8 py-6">
            <div className="flex gap-6 h-[500px]">
                <div className="hidden lg:block shrink-0">
                    <Categories />
                </div>
                <div className="flex-1 min-w-0">
                    <Imageoverview />
                </div>
            </div>
        </div>
    );
}
