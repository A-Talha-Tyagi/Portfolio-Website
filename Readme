# Cell biology portfolio

A static portfolio site — plain HTML, CSS and JavaScript, no build step and no
dependencies. Open the files, edit the text, push to GitHub.

## Files

```
index.html                 Home — bio + index of sections
projects.html              Lab work and independent projects
articles.html              Writing and paper breakdowns
certificates.html          Training and certifications
independent-learning.html  Self-directed courses
volunteer.html             Outreach and service
css/style.css              All styling
js/main.js                 Hero animation + scroll reveals
assets/                    Your images, CV, certificate scans
```

> **New to Git or VS Code?** Start with **SETUP-GUIDE.md** in this folder — it
> walks through installing everything, editing the content, and publishing to
> GitHub Pages from scratch. The sections below are the short version.

## Run it on your computer

1. Install [VS Code](https://code.visualstudio.com/) and open this folder
   (**File → Open Folder**).
2. Install the **Live Server** extension (Extensions sidebar, search
   "Live Server" by Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**.

The page opens in your browser and reloads every time you save. You can also
just double-click `index.html`, but Live Server saves you a refresh.

## Editing

Every spot that needs your own content is marked `<!-- EDIT: ... -->` in the
HTML. The placeholder text is written to be realistic so the layout looks right
while you work — replace all of it.

**Do this first — find and replace across the whole folder** (Ctrl/Cmd + Shift + F
in VS Code, then the replace arrow):

| Find | Replace with |
| --- | --- |
| `Your Name` | your actual name |
| `you@example.com` | your email |
| `yourusername` | your GitHub and LinkedIn handles |
| `University Name` / `Institution name` | your school |

**Adding an entry** to any section — copy one `<li class="entry">` block and
change the text inside:

```html
<li class="entry">
  <p class="eyebrow">A3 &nbsp;·&nbsp; Course project</p>
  <h3>Your project title</h3>
  <p>Two or three sentences: the question, what you did, what came out.</p>
  <ul class="tags">
    <li>Technique</li>
    <li>Tool</li>
  </ul>
</li>
```

To make the title a link, wrap it: `<h3><a href="...">Your title</a></h3>`.

**Adding a whole section** — copy an existing `<section class="panel reveal">`
block, give it the next letter, and add a nav link. The nav is duplicated in all
six files, so update it in all six (find and replace handles this).

**Colours** live at the top of `css/style.css` under `:root`. The palette is a
two-channel fluorescence merge — magenta `--mag` and cyan `--cyan` on a dark
specimen field. Change those two values and the whole site follows.

**Images and PDFs** go in `assets/`, then link them:
`<a href="assets/cv.pdf">CV</a>` or `<img src="assets/figure.jpg" alt="...">`.
Always write real alt text — describe what the image shows.

## Put it on GitHub

In VS Code's terminal (**Terminal → New Terminal**), from this folder:

```bash
git init
git add .
git commit -m "Initial portfolio site"
```

Then create an empty repository on github.com — **no** README, .gitignore or
licence, since you already have files. Name it `yourusername.github.io` if you
want the site at `https://yourusername.github.io`, or anything else for
`https://yourusername.github.io/repo-name`.

```bash
git remote add origin https://github.com/yourusername/REPO-NAME.git
git branch -M main
git push -u origin main
```

## Publish with GitHub Pages

In the repository: **Settings → Pages → Build and deployment**. Set Source to
**Deploy from a branch**, branch `main`, folder `/ (root)`, and save. The site is
live in a minute or two at the URL shown on that page.

After that, every change is three commands:

```bash
git add .
git commit -m "Add thesis project"
git push
```

Or use VS Code's Source Control sidebar (the branch icon) — stage, write a
message, commit, sync.

## The animations

Six of them, each borrowed from something real rather than added as decoration.

| What you see | What it's from | Where to change it |
| --- | --- | --- |
| Title arrives blurred and split into blue/cyan copies that converge | Pulling focus on a scope, then merging fluorescence channels | `@keyframes focus-pull`, `channel-merge` |
| A cyan line sweeps down the hero once on load | A confocal laser scanning the field | `@keyframes scan` |
| Soft cells drift and change shape behind the hero | Out-of-focus cells in a live field; membranes aren't circles | `@keyframes drift`, `membrane` |
| Two cells swell, pinch and separate, about once a minute | Cytokinesis | `@keyframes cytokinesis` |
| Panel letters flare magenta as they scroll into view | A fluorophore lighting up under excitation | `@keyframes excite` |
| A vesicle walks a dashed track under the nav as you scroll | Kinesin carrying cargo along a microtubule; its position is your scroll position | `.microtubule`, `@keyframes step` |

All of it lives in section 14 of `css/style.css`, driven by `js/main.js`.

**Tuning it.** Animation speed is set by `animation-duration` on each rule —
raise the number to slow something down. The cells and mitosis events are
generated in JS, so their count and timing are in `seedField()` and
`seedMitosis()` in `js/main.js`. Cell count is currently 22 on desktop, 12 on
mobile.

**Turning one off.** Delete the `animation:` line from the rule, or set
`animation: none`. To drop the scroll indicator entirely, remove the
`<div class="microtubule">` line from all six HTML files.

**Accessibility.** Everything stops for visitors whose system is set to reduce
motion — the page renders in its finished state instead. That block is at the
bottom of `style.css` under section 14.6. If you add a new animation, add it
there too. To test it: macOS System Settings → Accessibility → Display → Reduce
motion; Windows Settings → Accessibility → Visual effects → Animation effects.

A word of caution, since this is going in front of admissions committees: the
motion is deliberately restrained and the reading experience works without it.
If you add more, keep it below the threshold where a reviewer notices the
animation instead of your work.

## Notes on the design

The layout borrows the structure of a journal figure, since that's the native
document of this field: sections are lettered panels (A, B, C) with a caption
underneath, and figure numbers run across the site rather than restarting per
page. The hero has a slow-drifting field of out-of-focus cells in DAPI blue,
magenta and cyan.

Type is Spectral for headings, IBM Plex Sans for body text, and IBM Plex Mono
for labels and metadata, loaded from Google Fonts.

The site is responsive, keyboard-navigable, and turns off both animations when
the visitor's system asks for reduced motion.