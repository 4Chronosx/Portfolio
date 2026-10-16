export const DATA_PATH = "./src/data/portfolio.json";

export async function loadPortfolioData() {
  const response = await fetch(DATA_PATH, { cache: "no-cache" });

  if (!response.ok) {
    throw new Error(`Failed to load portfolio data: ${response.status}`);
  }

  return response.json();
}

// Resolves ?id= by slug, falling back to a numeric index so old links keep working.
export function findItem(items, id) {
  if (!Array.isArray(items) || id == null) return null;

  const bySlug = items.findIndex((item) => item.slug === id);
  if (bySlug !== -1) return { item: items[bySlug], index: bySlug };

  if (/^\d+$/.test(id) && items[Number(id)]) {
    return { item: items[Number(id)], index: Number(id) };
  }

  return null;
}

export function getImages(item) {
  if (!item) return [];
  if (Array.isArray(item.images)) return item.images.filter(Boolean);
  return item.image ? [item.image] : [];
}

export function getNeighbors(items, index) {
  if (!Array.isArray(items) || items.length < 2) return { prev: null, next: null };

  const total = items.length;
  return {
    prev: items[(index - 1 + total) % total],
    next: items[(index + 1) % total],
  };
}
