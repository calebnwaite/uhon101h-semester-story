# My First Semester — UHON 101H story site

A one-page scrolling site (plain HTML/CSS/JS, no build step) for the Honors Peer Mentoring end-of-semester project.

## Where to put your text

Open **`content.js`** and replace each `PASTE CALEB'S TEXT HERE ...` with your own writing. Nothing else needs editing.

- `hero.name`, `hero.subtitle` — your name and subtitle
- `sections[0..4].text` — Purpose, Ownership, Wellbeing, Engagement, Relationships reflections
- `power.text` — the POWER reflection; `power.highlighted` — the letter that glows (`"P"`, `"O"`, `"W"`, `"E"` or `"R"`); `power.dimensions[].name` — type the official name for each letter
- `closing.text` — closing words
- `counters` — optional numbers in the hero (real numbers only; `null` hides one)

Tips: keep the quotes around each text; write `\n\n` for a paragraph break; write `\"` for a double quote inside your text. Your words are shown exactly as typed.

## Where to put photos

1. Copy images into `assets/photos/` (JPG, about 1600 px on the long side, under 500 KB each).
2. In `content.js`, edit the `photos` list: set `file` (e.g. `"me-and-mentor.jpg"`), `width` and `height` (the image's pixel size, optional but stops layout shift), `alt` (describes the photo for screen readers) and `caption`. Leave `file` as `""` to keep the placeholder tile. Add or remove entries freely.

## Preview on your computer

Python is not installed on this machine, so use Node (included). From this folder:

```
node serve.js 8000
```

Then open http://127.0.0.1:8000/ (it only listens on your own computer). Press Ctrl+C to stop. If you have Python instead: `python -m http.server 8000 --bind 127.0.0.1`.

Add `?shot=relationships` (or `power`, `closing`, ...) to the address to jump to a section with all animations already revealed.

## Publish on GitHub Pages

GitHub Pages on a free account needs a **public** repo, so publish only once you are happy with everything in the folder.

1. Sign in at github.com (as yourself) and click **New repository**. Name it (e.g. `semester-story`), choose **Public**, and create it empty.
2. In this folder run (replace `<username>` and `<repo>`):
   ```
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings › Pages › Build and deployment › Deploy from a branch**, pick branch `main`, folder `/ (root)`, **Save**.
4. Wait about a minute. The site appears at `https://<username>.github.io/<repo>/`.

After later edits: `git add -A`, `git commit -m "Update text"`, `git push`, then wait a minute.

## Submit on Canvas

Submit the Pages link. Optionally also upload a zip of the folder: right-click the folder › **Compress to ZIP file**, or run `git archive -o semester-story.zip HEAD`.
