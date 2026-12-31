# www.naweed.dev

My personal site. Plain HTML and CSS on GitHub Pages, with no build step.

| To change | Edit |
|---|---|
| Home page | `index.html` |
| Colors, fonts, layout | `assets/style.css` |
| Blog list | `blog/index.html` |
| CV | `cv/index.html`, then make the PDF again (below) |
| Neural network demo | `demos/neural-network/` |

**Preview:** run `python -m http.server 8000` in this folder, then open http://localhost:8000. Opening `index.html` directly won't load the styles.

**Write a blog post:**

1. Copy `templates/blog-post.html` to `blog/your-post-name/index.html`.
2. Replace the title, description, link and date, then write the post. The template shows a code block, table, note and image.
3. In `blog/index.html`, link the post's "Read more" to `/blog/your-post-name/`. For a new topic, copy one of the entries there.
4. Add its address to `sitemap.xml`.

**Make the CV PDF:** with the preview running, open http://localhost:8000/cv/ in Chrome, print to PDF with headers and footers off, and save it as `Naweed_Ahmadi_CV.pdf` in this folder.

**Publish:** push to `main`. Keep the `CNAME` file, because it holds the custom domain.
