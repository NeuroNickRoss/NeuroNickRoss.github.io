// Checks that the pages and photo folders agree. Run from anywhere:  node tools/check-images.js
// Fails if a page points to a missing image, or a photo and its thumbnail are not both present.
const fs = require("fs");
process.chdir(__dirname + "/..");

const problems = [];

fs.readdirSync(".").filter((f) => f.endsWith(".html")).forEach((page) => {
  // Drop HTML comments first, so the card template in projects.html is not checked.
  const html = fs.readFileSync(page, "utf8").replace(/<!--[\s\S]*?-->/g, "");
  for (const m of html.matchAll(/(?:src|href)="([^":]+\.(?:jpg|jpeg|png))"/gi)) {
    if (!fs.existsSync(decodeURI(m[1]))) problems.push(page + " points to missing " + m[1]);
  }
});

fs.readdirSync("img", { withFileTypes: true }).filter((d) => d.isDirectory()).forEach((d) => {
  const full = fs.readdirSync("img/" + d.name).filter((f) => f.endsWith(".jpg"));
  const thumbs = fs.readdirSync("img/" + d.name + "/thumb");
  full.filter((f) => !thumbs.includes(f)).forEach((f) => problems.push("no thumbnail for " + d.name + "/" + f));
  thumbs.filter((f) => !full.includes(f)).forEach((f) => problems.push("thumbnail without a photo: " + d.name + "/" + f));
});

console.log(problems.length ? problems.join("\n") : "All images OK");
process.exit(problems.length ? 1 : 0);
