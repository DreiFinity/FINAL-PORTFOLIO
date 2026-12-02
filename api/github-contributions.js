export function parseGithubContributionsHtml(html) {
  const countById = new Map();
  const tooltipRegex = /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/gi;
  let tipMatch;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    const targetId = tipMatch[1];
    const text = tipMatch[2].trim();
    const numMatch = text.match(/^([\d,]+)\s+contribution/i);
    const count = numMatch ? Number(numMatch[1].replace(/,/g, '')) : 0;
    countById.set(targetId, count);
  }

  const contributions = [];
  const tdRegex = /<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/gi;
  let tdMatch;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const date = tdMatch[1];
    const idMatch = tag.match(/\bid="([^"]+)"/i);
    const levelMatch = tag.match(/\bdata-level="([0-4])"/i);
    const id = idMatch ? idMatch[1] : '';
    const level = levelMatch ? Number(levelMatch[1]) : 0;
    const count = id && countById.has(id) ? countById.get(id) : 0;
    contributions.push({ date, count, level });
  }

  contributions.sort((a, b) => a.date.localeCompare(b.date));

  const headerMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const sum = contributions.reduce((acc, day) => acc + day.count, 0);
  const lastYear = headerMatch ? Number(headerMatch[1].replace(/,/g, '')) : sum;

  return {
    total: { lastYear },
    contributions,
  };
}

export async function fetchLiveGithubContributions(username) {
  const safeUser = String(username || 'DreiFinity').replace(/[^a-zA-Z0-9-]/g, '');
  const response = await fetch(`https://github.com/users/${safeUser}/contributions`, {
    headers: {
      'User-Agent': 'portfolio-github-activity',
      Accept: 'text/html',
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub contributions fetch failed (${response.status})`);
  }

  const html = await response.text();
  return parseGithubContributionsHtml(html);
}

export default async function handler(req, res) {
  try {
    const username = req.query?.username || 'DreiFinity';
    const data = await fetchLiveGithubContributions(username);
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    res.status(200).json(data);
  } catch (err) {
    res.status(502).json({
      error: err instanceof Error ? err.message : 'Failed to fetch GitHub contributions',
    });
  }
}
