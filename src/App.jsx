import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Home from "./page/Home.jsx";
import Projects from "./page/Projects.jsx";
import Contact from "./page/Contact.jsx";
import Info from "./page/Info.jsx";
import Navbar from "./component/Navbar.jsx";
import LoadingPage from "./page/LoadingPage.jsx";

const App = () => {
    const [theme, setTheme] = useState("dark");
    const location = useLocation();

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) {
            setTheme(savedTheme);
        } else {
            setTheme("dark");
        }
    }, []);

    useEffect(() => {
        const html = document.documentElement;
        html.setAttribute('data-theme', theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-[#0a0a0b] text-zinc-900 dark:text-zinc-100 p-4 sm:p-6 md:p-8 flex flex-col">
            <LoadingPage />

            {/* Vertical Theme Switcher */}
            <div className="fixed left-1 sm:left-2.5 bottom-12 z-20 flex flex-row gap-6 -rotate-90 origin-bottom-left">
                <button
                    onClick={() => setTheme("dark")}
                    aria-label="Dark theme"
                    className={`font-share text-xs tracking-widest uppercase transition-colors cursor-pointer ${
                        theme === "dark"
                            ? "text-zinc-900 dark:text-zinc-100 font-bold"
                            : "text-zinc-400 dark:text-zinc-600 hover:text-zinc-700 dark:hover:text-zinc-300"
                    }`}
                >
                    Dark
                </button>
                <button
                    onClick={() => setTheme("light")}
                    aria-label="Light theme"
                    className={`font-share text-xs tracking-widest uppercase transition-colors cursor-pointer ${
                        theme === "light"
                            ? "text-zinc-900 dark:text-zinc-100 font-bold"
                            : "text-zinc-400 dark:text-zinc-600 hover:text-zinc-700 dark:hover:text-zinc-300"
                    }`}
                >
                    Light
                </button>
            </div>

            {/* Editorial Frame */}
            <main className="relative flex-1 border border-zinc-300 dark:border-zinc-800/90 bg-white/60 dark:bg-[#0e0e10]/80 p-6 sm:p-10 md:p-12 flex flex-col justify-between gap-12 select-none overflow-hidden">
                <Navbar />

                <div className="flex-1 flex flex-col justify-end">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="w-full"
                        >
                            <Routes location={location}>
                                <Route path="/" element={<Home />} />
                                <Route path="/projects" element={<Projects />} />
                                <Route path="/contact" element={<Contact />} />
                                <Route path="/info" element={<Info />} />
                            </Routes>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};

export default App;
