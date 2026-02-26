export default function Webheader() {
    return (
        <div className="border-b border-gray-300">
            <div className="flex justify-between py-3 px-8">
                <div className="flex gap-10">
                    <p className="text-gray-800 text-xs">Call us now:
                        <span className="text-red-600 text-xs ps-1">+1(800) 123 4567</span>
                    </p>
                    <p className="text-gray-800 text-xs">Free Shipping on Orders
                        <span className="text-black font-bold text-xs ps-1">$50+</span>
                    </p>
                </div>
                <div>
                    <ul className="flex gap-5">
                        <li>
                            <a className="text-sm text-gray-800">USD</a>
                        </li>
                        <li>
                            <a className="text-sm text-gray-800">English</a>
                        </li>
                        <li>
                            <a className="text-sm text-gray-800">My account:</a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}