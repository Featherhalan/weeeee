export interface Anime {
  id: number;
  title: {
    romaji: string;
    english: string;
    native: string;
  };
  coverImage: {
    extraLarge: string;
    large: string;
  };
  averageScore: number;
  episodes: number;
  status: string;
}

export async function fetchTrendingAnime(): Promise<Anime[]> {
  const query = `
    query {
      Page(page: 1, perPage: 24) {
        media(type: ANIME, sort: TRENDING_DESC) {
          id
          title {
            romaji
            english
            native
          }
          coverImage {
            extraLarge
            large
          }
          averageScore
          episodes
          status
        }
      }
    }
  `;

  try {
    const response = await fetch("https://graphql.anilist.co", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ query }),
      next: { revalidate: 3600 }, 
    });

    if (!response.ok) {
      throw new Error("Failed to fetch from AniList");
    }

    const data = await response.json();
    return data.data.Page.media;
  } catch (error) {
    console.error("Error fetching trending anime:", error);
    return [];
  }
}
