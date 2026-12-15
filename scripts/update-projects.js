// Saves the public repository list to projects.json, so the page does not depend on GitHub's
// unauthenticated rate limit. Run by .github/workflows/update-projects.yml, or locally with GITHUB_TOKEN set.
const fs = require("fs");
const path = require("path");

const headers = { Accept: "application/vnd.github+json", "User-Agent": "kamalsoft-site" };
if (process.env.GITHUB_TOKEN) headers.Authorization = "Bearer " + process.env.GITHUB_TOKEN;

(async () => {
  const res = await fetch("https://api.github.com/users/kamalsoft/repos?per_page=100&type=public&sort=updated", { headers });
  if (!res.ok) throw new Error("GitHub API returned " + res.status);
  const repos = (await res.json())
    .filter(r => !r.private)
    .map(r => ({
      name: r.name,
      description: r.description || "",
      language: r.language || null,
      stargazers_count: r.stargazers_count,
      html_url: r.html_url,
      homepage: r.homepage || ""
    }));
  if (repos.length === 0) throw new Error("No repositories returned; keeping the existing file.");
  fs.writeFileSync(path.join(__dirname, "..", "projects.json"), JSON.stringify(repos, null, 2) + "\n");
  console.log("Saved " + repos.length + " repositories.");
})().catch(err => { console.error(err.message); process.exit(1); });
