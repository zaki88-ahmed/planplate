# PlanPlate - meal planning MVP (PWA)
Static web app, no build step, no backend. Data is stored on the device (localStorage).
Flow: Setup (household size, diet, skips, dislikes) -> 7-day plan (swap any meal) -> grocery list grouped by store section, scaled to household size, tickable, shareable.
## Run locally
    cd mealplan && python3 -m http.server 8000   # open http://localhost:8000
## Deploy (free, ~1 min)
Drag the folder to https://app.netlify.com/drop, or push to GitHub Pages / Vercel / Cloudflare Pages. HTTPS is required for install + offline.
## Install on phone
Open the deployed URL -> Share -> Add to Home Screen (iOS) / menu -> Install app (Android).
## Extend
Add recipes in recipes.js. Next: user accounts, pantry tracking, prices, AI recipe generation.
