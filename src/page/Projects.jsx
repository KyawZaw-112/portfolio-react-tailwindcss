import React from 'react';
import { MdOutlineArrowOutward } from "react-icons/md";

const projects = [
    {
        title: "Integrated Builder",
        meta: "24.4.2025 / Design & Dev",
        href: "https://kyawzaw-112.github.io/Integrated-builder/",
    },
    {
        title: "Weather App",
        meta: "3.2.2024 / Design & Dev",
        href: "https://weather-app-ten-inky-42.vercel.app",
    },
    {
        title: "I Drink",
        meta: "30.5.2023 / Dev",
        href: "https://boisterous-madeleine-3a0fb4.netlify.app/",
    },
    {
        title: "Everything",
        meta: "22.12.2023 / Dev",
        href: "https://everything-eight.vercel.app/",
    },
    {
        title: "Foodie",
        meta: "17.11.2023 / Design & Dev",
        href: "https://foodie-liard.vercel.app/",
    },
    {
        title: "Travesties",
        meta: "28.11.2022 / Design & Dev",
        href: "https://joyful-vacherin-e22ee2.netlify.app/",
    },
];

const Projects = () => {
    return (
        <section className="w-full max-w-2xl ml-auto flex flex-col">
            <p className="font-share text-[11px] tracking-widest uppercase text-zinc-400 dark:text-zinc-500 mb-4">
                Selected Works ({projects.length})
            </p>
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 border-t border-b border-zinc-200 dark:border-zinc-800/80">
                {projects.map((project, index) => (
                    <a
                        key={project.title}
                        target="_blank"
                        rel="noopener noreferrer"
                        href={project.href}
                        className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-4 transition-colors"
                    >
                        <div className="flex items-baseline gap-4">
                            <span className="font-share text-xs text-zinc-400 dark:text-zinc-600">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-neue tracking-widest font-thin text-zinc-900 dark:text-zinc-100 group-hover:text-zinc-500 dark:group-hover:text-zinc-400 transition-colors">
                                {project.title}
                            </h2>
                        </div>
                        <div className="flex items-center gap-2 pl-8 sm:pl-0">
                            <span className="font-raleway text-xs font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
                                {project.meta}
                            </span>
                            <MdOutlineArrowOutward className="text-sm text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
};

export default Projects;
