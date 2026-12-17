// Builds one page per shoe project (for example florida-frost.html) from the photos in img/<slug>/.
// Photos are grouped by the date in their file name (20240128_124518.jpg -> Jan 28, 2024).
// Run from the repo root after resizing photos with tools/resize-photos.sh:  node tools/gen-projects.js
const fs = require("fs");

// Newest first, the same order as the cards on projects.html.
const projects = [
  { slug: "florida-frost", title: "Florida Frost (Brooks)" },
  { slug: "moms-butterfly-kicks", title: "Moms Butterfly Kicks" },
  { slug: "jordan-12-restore", title: "A$ Jordan 12 Restore" },
  { slug: "baby-gator", title: "BabyGator" },
  { slug: "miami-vibes", title: "Miami Vibes" },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const root = __dirname + "/..";

// "20240128_124518.jpg" -> { key: "2024-01-28", label: "Jan 28, 2024" }. Files with no date go under "Undated".
function dateOf(file) {
  const m = file.match(/(\d{4})(\d{2})(\d{2})/);
  if (!m) return { key: "0000", label: "Undated" };
  const month = months[Number(m[2]) - 1];
  return { key: m[1] + "-" + m[2] + "-" + m[3], label: month + " " + Number(m[3]) + ", " + m[1] };
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

function page(project, files) {
  // Group files by date. Sorting the names puts them in the order they were taken.
  const groups = [];
  files.sort().forEach((file) => {
    const d = dateOf(file);
    let g = groups[groups.length - 1];
    if (!g || g.key !== d.key) { g = { key: d.key, label: d.label, files: [] }; groups.push(g); }
    g.files.push(file);
  });

  let n = 0;
  const sections = groups.map((g) => {
    const shots = g.files.map((file) => {
      n++;
      const alt = esc(project.title) + ", photo " + n + " of " + files.length + ", " + g.label;
      return '          <a href="img/' + project.slug + "/" + file + '"><img src="img/' + project.slug +
        "/thumb/" + file + '" alt="' + alt + '" loading="lazy"></a>';
    });
    return '      <h3 class="year">' + g.label + '</h3>\n      <div class="post-photos">\n' + shots.join("\n") + "\n      </div>";
  });

  const title = esc(project.title);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Nick Ross</title>
  <meta name="description" content="Photos of the custom shoes project ${title}, in the order they were made.">
  <meta property="og:title" content="${title} | Nick Ross">
  <meta property="og:description" content="How the custom shoes ${title} were made, in photos.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://neuronickross.github.io/${project.slug}.html">
  <meta property="og:image" content="https://neuronickross.github.io/img/${project.slug}.jpg">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%23142235'/%3E%3Cpath d='M7 9 Q16 34 25 9' fill='none' stroke='%23e0564c' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Space+Grotesk:wght@500;700&display=swap">
  <link rel="stylesheet" href="style.css">
  <script>
    try { var t = localStorage.getItem("theme"); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
  </script>
</head>
<body>
  <a class="skip" href="#photos">Skip to content</a>

  <header class="site-header">
    <div class="inner">
      <a class="brand" href="./">Nick Ross</a>
      <nav aria-label="Sections">
        <a href="./#research">Research</a>
        <a href="./#publications">Publications</a>
        <a href="projects.html" aria-current="page">Projects</a>
        <a href="alex.html">Alex</a>
        <a href="./#news">News</a>
        <a href="./#contact">Contact</a>
        <button id="theme" type="button" aria-label="Switch between light and dark mode">&#9680;</button>
      </nav>
    </div>
  </header>

  <main id="top">
    <section class="page-intro inner">
      <p class="eyebrow"><a href="projects.html">&larr; All projects</a></p>
      <h1>${title}</h1>
      <p class="lede">${files.length} photos, in the order they were taken. Click a photo to see it larger.</p>
    </section>

    <section id="photos" class="inner">
${sections.join("\n\n")}
    </section>
  </main>

  <footer class="inner">
    <span>&copy; <span id="year">2026</span> Nick Ross</span>
  </footer>
  <script src="script.js"></script>
</body>
</html>
`;
}

projects.forEach((project) => {
  const dir = root + "/img/" + project.slug;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".jpg"));
  fs.writeFileSync(root + "/" + project.slug + ".html", page(project, files));
  console.log(project.slug + ".html: " + files.length + " photos");
});
