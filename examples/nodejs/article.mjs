// Los Angeles Times Article API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node article.mjs

const params = new URLSearchParams({
  "query": "https://www.latimes.com/world-nation/story/2026-12-06/senate-democratic-leader-chuck-schumer-wont-run-in-2028-ending-career-thats-shaped-his-party",
});

const response = await fetch(`https://api.piloterr.com/v2/latimes/article?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
