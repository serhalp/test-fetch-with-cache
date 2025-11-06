import type { Config } from "@netlify/edge-functions";
import { fetchWithCache } from "@netlify/cache";

export default async function handler(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");
  if (!query) {
    return new Response('Query parameter "q" is required.', { status: 400 });
  }

  const googleRes = await fetchWithCache(
    `https://www.google.com/search?q=${encodeURIComponent(query)}`,
  );
  const googleHtml = await googleRes.text();

  return new Response(googleHtml, {
    headers: {
      "Content-Type": "text/html",
      "x-fetch-with-cache-status": "todo",
    },
  });
}

export const config: Config = {
  path: "/google-search",
};
