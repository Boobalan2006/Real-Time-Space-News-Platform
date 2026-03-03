"use client";

import { useState } from "react";
import Link from "next/link";
import { HiRocketLaunch } from "react-icons/hi2";
import { HiHome, HiNewspaper, HiInformationCircle, HiEnvelope } from "react-icons/hi2";

const navLinks = [
    { label: "Home", href: "/", icon: HiHome },
    { label: "News", href: "#news", icon: HiNewspaper },
    { label: "About", href: "/about", icon: HiInformationCircle },
    { label: "Contact", href: "/contact", icon: HiEnvelope },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-gray-950/80 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <HiRocketLaunch className="h-6 w-6 text-cyan-400" />
                    <span className="text-xl font-bold tracking-tight text-white">
                        Aeroin{" "}
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                            Space Module
                        </span>
                    </span>
                </Link>

                {/* Desktop Menu */}
                <ul className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <Link
                                href={link.href}
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-300 transition-colors duration-200 hover:text-cyan-400"
                            >
                                <link.icon className="h-4 w-4" />
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Hamburger Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
                    aria-label="Toggle menu"
                >
                    <span
                        className={`h-0.5 w-6 rounded-full bg-white transition-all duration-300 ${isOpen ? "translate-y-2 rotate-45" : ""
                            }`}
                    />
                    <span
                        className={`h-0.5 w-6 rounded-full bg-white transition-all duration-300 ${isOpen ? "opacity-0" : ""
                            }`}
                    />
                    <span
                        className={`h-0.5 w-6 rounded-full bg-white transition-all duration-300 ${isOpen ? "-translate-y-2 -rotate-45" : ""
                            }`}
                    />
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`overflow-hidden transition-all duration-500 ease-in-out md:hidden ${isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <ul className="flex flex-col gap-1 border-t border-white/10 px-4 py-4">
                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <Link
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-300 transition-colors duration-200 hover:bg-white/5 hover:text-cyan-400"
                            >
                                <link.icon className="h-4 w-4" />
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
