#!/usr/bin/env bash
# Los Angeles Times Article API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./article.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/latimes/article" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://www.latimes.com/world-nation/story/2026-12-06/senate-democratic-leader-chuck-schumer-wont-run-in-2028-ending-career-thats-shaped-his-party
