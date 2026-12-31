# www.naweed.dev

My personal site. Plain HTML, CSS and a small script on GitHub Pages, with no build step.

| To change | Edit |
|---|---|
| Home page | `index.html` |
| Colors, fonts, header, footer | `assets/css/site.css` |
| Home page layout | `assets/css/home.css` |
| Writing list and articles | `blog/index.html`, `assets/css/writing.css` |
| Icons | `assets/icons.svg` |
| CV | `cv/index.html`, then make the PDF again (below) |

The header and footer are repeated in `index.html`, `blog/index.html`, `404.html` and each article, so change them in all of those.

**Preview:** run `python -m http.server 8000` in this folder, then open http://localhost:8000. Opening `index.html` directly won't load the styles.

**Publish an article:**

1. Copy `templates/blog-post.html` to `blog/your-article-name/index.html`.
2. Replace the title, description, address and date, then write the article. The template shows a code block, table, note and image. To color code, generate the HTML with [Pygments](https://pygments.org/) and paste it in; the styles are already there.
3. In `blog/index.html`, link the title to `/blog/your-article-name/` and replace "In preparation" with the date.
4. Add its address to `sitemap.xml`.

**Update courses:** in the Education section of `index.html`, move a course from Planned to the commented In progress or Completed list.

**Make the CV PDF:** with the preview running, open http://localhost:8000/cv/ in Chrome, print to PDF with headers and footers off, and save it as `Naweed_Ahmadi_CV.pdf` in this folder.

**Publish the site:** push to `main`. Keep the `CNAME` file, because it holds the custom domain.
