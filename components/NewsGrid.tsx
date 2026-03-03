"use client";

import { useState, useTransition } from "react";
import { Article } from "@/types/article";
import Card from "@/components/Card";
import { HiArrowPath } from "react-icons/hi2";

interface NewsGridProps {
    initialArticles: Article[];
}

export default function NewsGrid({ initialArticles }: NewsGridProps) {
    const [articles, setArticles] = useState<Article[]>(initialArticles);
    const [isPending, startTransition] = useTransition();

    function handleRefresh() {
        startTransition(async () => {
            try {
                // Generate a random offset to get a different batch of articles
                const randomOffset = Math.floor(Math.random() * 200);
                const res = await fetch(
                    `https://api.spaceflightnewsapi.net/v4/articles/?limit=12&offset=${randomOffset}`
                );
                if (!res.ok) throw new Error("Failed to fetch");
                const data = await res.json();
                setArticles(data.results);
                // Scroll to top of the news grid
                document.getElementById("news")?.scrollIntoView({ behavior: "smooth" });
            } catch (err) {
                console.error("Refresh failed:", err);
            }
        });
    }

    return (
        <>
            <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {articles.map((article) => (
                    <Card key={article.id} article={article} />
                ))}
            </section>

            {/* Refresh Button */}
            <div className="mt-12 flex justify-center">
                <button
                    onClick={handleRefresh}
                    disabled={isPending}
                    id="refresh-news"
                    className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-cyan-500/30 bg-cyan-500/10 px-8 py-3.5 text-sm font-semibold text-cyan-400 shadow-lg shadow-cyan-500/5 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-500/20 hover:text-cyan-300 hover:shadow-cyan-500/15 disabled:pointer-events-none disabled:opacity-50"
                >
                    {/* Glow effect */}
                    <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <HiArrowPath
                        className={`relative h-5 w-5 transition-transform duration-500 ${isPending ? "animate-spin" : "group-hover:rotate-180"
                            }`}
                    />
                    <span className="relative">
                        {isPending ? "Loading..." : "Refresh News"}
                    </span>
                </button>
            </div>
        </>
    );
}
