import Link from "next/link";

const links = [
    { name: "Hjem", href: "/" },
    { name: "Om oss", href: "/about" },
    { name: "Booking", href: "/booking" },
];

export default function NavBar() {
    return (
        // Changed w-screen to w-full for better browser compatibility
        <nav className="p-4 bg-white border-b w-full">
            <ul className="flex gap-6 max-w-7xl mx-auto"> {/* Added mx-auto to center content if needed */}
                {links.map((link) => (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
                        >
                            {link.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}