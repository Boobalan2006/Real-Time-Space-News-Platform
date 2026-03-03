import Image from "next/image";
import { Article } from "@/types/article";

interface CardProps {
    article: Article;
}

function truncate(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trimEnd() + "…";
}

export default function Card({ article }: CardProps) {
    return (
        <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-900/60 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/30 hover:shadow-cyan-500/10">
            {/* Image */}
            <div className="relative aspect-video w-full overflow-hidden">
                <Image
                    src={article.image_url}
                    alt={article.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-medium text-cyan-300 backdrop-blur-sm">
                    {article.news_site}
                </span>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-white">
                    {article.title}
                </h3>

                <p className="flex-1 text-sm leading-relaxed text-gray-400">
                    {truncate(article.summary, 120)}
                </p>

                <div className="flex items-center justify-between pt-2">
                    <time className="text-xs text-gray-500">
                        {new Date(article.published_at).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                        })}
                    </time>

                    <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-400 transition-all duration-200 hover:bg-cyan-500/20 hover:text-cyan-300"
                    >
                        Read More
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        >
                            <path
                                fillRule="evenodd"
                                d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </a>
                </div>
            </div>
        </article>
    );
}
