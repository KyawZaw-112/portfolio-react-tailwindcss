import React from 'react';
import { MdOutlineArrowOutward } from "react-icons/md";

const links = [
    {
        label: "Download CV",
        description: "Resume / PDF",
        href: "cv.pdf",
    },
    {
        label: "About me",
        description: "Self Introduction / Notion",
        href: "https://pale-begonia-993.notion.site/Self-Introduction-1e3cd129fdb780708049fb9e32fd3ef1",
    },
];

const Contact = () => {
    return (
        <section className="w-full max-w-md ml-auto flex flex-col">
            <p className="font-share text-[11px] tracking-widest uppercase text-zinc-400 dark:text-zinc-500 mb-4">
                Links & Resources
            </p>
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 border-t border-b border-zinc-200 dark:border-zinc-800/80">
                {links.map((item) => (
                    <a
                        key={item.label}
                        target="_blank"
                        rel="noopener noreferrer"
                        href={item.href}
                        className="group flex items-center justify-between py-4 transition-colors"
                    >
                        <div className="flex flex-col gap-1">
                            <span className="font-raleway font-semibold text-xs tracking-widest uppercase text-zinc-900 dark:text-zinc-100 group-hover:text-zinc-500 dark:group-hover:text-zinc-400 transition-colors">
                                {item.label}
                            </span>
                            <span className="font-share text-[11px] tracking-wider text-zinc-500 dark:text-zinc-500">
                                {item.description}
                            </span>
                        </div>
                        <MdOutlineArrowOutward className="text-base text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>
                ))}
            </div>
        </section>
    );
};

export default Contact;
