import { Article, ArticleResponse } from "@/types/article";

const BASE_URL = "https://api.spaceflightnewsapi.net/v4/articles/";

export async function fetchNews(offset: number = 0): Promise<Article[]> {
    try {
        const url = `${BASE_URL}?limit=12&offset=${offset}`;
        const response = await fetch(url, { next: { revalidate: 300 } });

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const data: ArticleResponse = await response.json();
        return data.results;
    } catch (error) {
        console.error("Failed to fetch space news:", error);
        throw error;
    }
}
