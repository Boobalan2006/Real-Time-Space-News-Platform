import { fetchNews } from "@/lib/fetchNews";
import NewsGrid from "@/components/NewsGrid";
import { HiExclamationTriangle } from "react-icons/hi2";
import { LuSatellite } from "react-icons/lu";

export default async function HomePage() {
  let articles;
  let error = false;

  try {
    articles = await fetchNews();
  } catch {
    error = true;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="mb-16 text-center" id="news">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Aeroin Space Research Technology
        </p>
        <h1 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Space News{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Module
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-gray-400">
          Stay informed with the latest launches, discoveries, and breakthroughs
          from the world of spaceflight and beyond.
        </p>
      </section>

      {/* Error State */}
      {error && (
        <div className="flex flex-col items-center gap-4 py-20 text-center">
          <div className="rounded-full bg-red-500/10 p-4">
            <HiExclamationTriangle className="h-8 w-8 text-red-400" />
          </div>
          <h2 className="text-xl font-semibold text-white">
            Failed to load articles
          </h2>
          <p className="max-w-md text-sm text-gray-400">
            We couldn&apos;t fetch the latest space news. Please check your
            connection and try again later.
          </p>
        </div>
      )}

      {/* Empty State */}
      {!error && articles && articles.length === 0 && (
        <div className="flex flex-col items-center gap-4 py-20 text-center">
          <div className="rounded-full bg-blue-500/10 p-4">
            <LuSatellite className="h-8 w-8 text-blue-400" />
          </div>
          <h2 className="text-xl font-semibold text-white">
            No articles found
          </h2>
          <p className="text-sm text-gray-400">
            There are no space news articles available right now.
          </p>
        </div>
      )}

      {/* Articles Grid with Refresh */}
      {!error && articles && articles.length > 0 && (
        <NewsGrid initialArticles={articles} />
      )}
    </div>
  );
}
