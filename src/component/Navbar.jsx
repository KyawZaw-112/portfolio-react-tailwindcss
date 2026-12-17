import React from 'react';
import { Link, useLocation } from "react-router-dom";

const navItems = [
    { path: "/", label: "Home" },
    { path: "/projects", label: "Projects" },
    { path: "/info", label: "Info" },
    { path: "/contact", label: "Contact" },
];

const Navbar = () => {
    const location = useLocation();

    return (
        <header className="flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800/80 pb-6">
                <div className="flex flex-col gap-1.5">
                    <h1 className="font-neue tracking-widest text-3xl sm:text-4xl font-thin text-zinc-900 dark:text-zinc-100">
                        Kyaw Zaw Win
                    </h1>
                    <p className="font-share text-xs tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
                        Front End Developer
                    </p>
                </div>
                <span className="font-share text-xs tracking-widest uppercase text-zinc-400 dark:text-zinc-500">
                    Yangon, MM
                </span>
            </div>

            <nav className="flex flex-col gap-3 w-fit">
                {navItems.map(({ path, label }) => {
                    const isActive = location.pathname === path;
                    return (
                        <Link
                            key={path}
                            to={path}
                            className="group flex items-center gap-3 py-0.5"
                        >
                            <span
                                className={`h-1.5 w-1.5 rounded-full transition-all duration-200 ${
                                    isActive
                                        ? "bg-zinc-900 dark:bg-zinc-100 scale-100"
                                        : "bg-zinc-400 dark:bg-zinc-700 scale-0 group-hover:scale-75"
                                }`}
                            />
                            <span
                                className={`font-share tracking-widest text-xs uppercase transition-colors duration-200 ${
                                    isActive
                                        ? "text-zinc-900 dark:text-zinc-100 font-bold"
                                        : "text-zinc-500 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-200"
                                }`}
                            >
                                {label}
                            </span>
                        </Link>
                    );
                })}
            </nav>
        </header>
    );
};

export default Navbar;
