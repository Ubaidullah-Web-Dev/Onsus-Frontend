export default function Webnavigation() {
    return (
        <div className="bg-gray-300">
            <div className="flex justify-between px-8 py-2">
                <ul className="flex gap-5">
                    <li>
                        <a className="text-sm text-gray-800 font-semibold">Home</a>
                    </li>
                    <li>
                        <a className="text-sm text-gray-800 font-semibold">Shop</a>
                    </li>
                    <li>
                        <a className="text-sm text-gray-800 font-semibold">Product</a>
                    </li>
                    <li>
                        <a className="text-sm text-gray-800 font-semibold">Blog</a>
                    </li>
                    <li>
                        <a className="text-sm text-gray-800 font-semibold">Page</a>
                    </li>
                </ul>
            </div>
        </div>
    );
}