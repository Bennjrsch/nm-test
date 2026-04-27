"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
    { name: "Hjem", href: "/" },
    { name: "Om oss", href: "/about" },
    { name: "Booking", href: "/booking" },
];

export default function NavBar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOverlay, setIsOverlay] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleOverlay = () => {
        if (isOverlay === true) {
            setIsOverlay(false)
        } else {
            setIsOverlay(true)
        }
    }

    return (
        <div>
            {isOverlay ? <MenuOverlay /> : <div />}
            <nav
                className={`w-full fixed top-0 left-0 z-10 transition-all duration-300 ${isScrolled ? "bg-white shadow-xl py-3" : "bg-[#edf5ff] py-4"
                    }`}
            >
                {/* The Centered Wrapper (max-w-6xl) */}
                <div className="max-w-6xl mx-auto px-4 md:px-8 flex items-center justify-between">

                    <ul className="flex gap-10 items-center">
                        <Link href={"/"}>
                            <img
                                src="/logo.svg"
                                alt="Tall ship races"
                                className={`transition-all duration-300 ${isScrolled ? "w-36" : "w-48"
                                    } h-auto`}
                            />
                        </Link>

                        {/* Hidden on mobile, flex on desktop */}
                        <div className="hidden md:flex gap-8">
                            {links.map((link) => (
                                <li key={link.href} className="list-none">
                                    <Link
                                        href={link.href}
                                        className="text-[#004eaa] text-xl font-bold hover:text-blue-800 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </div>
                    </ul>

                    <button className="cursor-pointer hover:opacity-70 transition-opacity z-30" onClick={toggleOverlay}>
                        <img src="/icon/hamburger.svg" alt="Meny" className="w-10 md:w-12" />
                    </button>
                </div>
            </nav>
        </div>
    );
}

export function MenuOverlay() {
    return (
        <div className="fixed w-screen bg-[#002657] h-screen m-0 p-0 z-20">
            <p>content</p>
        </div>
    )
}