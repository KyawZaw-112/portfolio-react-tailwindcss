import React from 'react';
import { MdOutlineArrowOutward } from "react-icons/md";

const socials = [
    { label: "Facebook", href: "https://web.facebook.com/ho.leo.716" },
    { label: "GitHub", href: "https://github.com/KyawZaw-112" },
];

const credentials = [
    {
        title: "Bachelor Of Science in Computer Science",
        meta: "N.A / Kasem Bundit University",
    },
    {
        title: "Certification of The Perfect 404 Frontend Developer 2024",
        meta: "2024 / Perfect 404 Training Center",
    },
    {
        title: "Certification of Web Developer",
        meta: "2023 / Fairway Technology Training Center",
    },
];

const Info = () => {
    return (
        <div className="w-full max-w-2xl ml-auto flex flex-col gap-10">
            <section className="flex flex-col gap-3">
                <p className="font-share text-[11px] tracking-widest uppercase text-zinc-400 dark:text-zinc-500">
                    Socials
                </p>
                <div className="flex flex-wrap gap-6">
                    {socials.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200 hover:text-zinc-500 dark:hover:text-zinc-400 transition-colors"
                        >
                            <span className="font-raleway font-semibold text-xs tracking-widest uppercase">
                                {item.label}
                            </span>
                            <MdOutlineArrowOutward className="text-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    ))}
                </div>
            </section>

            <section className="flex flex-col gap-3">
                <p className="font-share text-[11px] tracking-widest uppercase text-zinc-400 dark:text-zinc-500">
                    Education & Certifications
                </p>
                <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 border-t border-b border-zinc-200 dark:border-zinc-800/80">
                    {credentials.map((item) => (
                        <div key={item.title} className="py-4 flex flex-col gap-1.5">
                            <p className="text-sm sm:text-base font-neue tracking-widest font-thin text-zinc-900 dark:text-zinc-100">
                                {item.title}
                            </p>
                            <p className="font-raleway text-xs tracking-wider text-zinc-500 dark:text-zinc-400">
                                {item.meta}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Info;
