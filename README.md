# Qi Cheng · 成麒

A bilingual, static academic homepage for GitHub Pages. The default language is English. Language and color preferences are stored in the visitor’s browser. Fonts, paper figures and scripts load locally. The site uses no analytics.

## Layout

The profile, education, research experience and honors share the left column. The right column presents research interests, four expandable topics, the interactive illustration and selected publications. Below 651 pixels, the profile is followed by research, publications and the background sections. A question below the illustration links to the relevant topic and opens its text.

## Preview

Open `index.html` in a browser. No build step, package manager, or API key is required. The page also works under a repository subpath. A paper thumbnail opens a full framework figure, with a zoom control and a link to its PDF page. Press Escape to return.

## Publish to GitHub Pages

1. Review the biography, paper attribution, and outbound links before making the site public.
2. Use the personal site repository `qicheng04ruogu.github.io` on the `qicheng04ruogu` account. Check for an existing site and preserve any unrelated content. On GitHub Free the source repository must be public.
3. Put `index.html`, `assets/` and the empty `.nojekyll` file at the top level of the `main` branch. Keep the directory structure intact. Upload the extracted files, not the ZIP or a wrapper directory.
4. Under **Settings → Pages → Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then select **Save**.
5. Check the deployment in **Actions**, then open the URL shown in **Settings → Pages**. Verify the language switch, narrow-screen layout, PDF and code links. Later pushes to the configured branch update the site.

The site is designed for public access. Never put private documents, contact details you do not intend to publish, or secrets in the repository. Git history can retain files after removal.

[Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) · [Publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Maintenance

Search for `<!-- EDIT` in `index.html` to find the eight editable sections. These comments do not appear on the page. Edit both languages, preview the result locally, and check the diff before committing.

- `index.html` contains both languages. Edit the paired `.en` and `.zh` elements together. The browser title is also set in `assets/site.js`. Education, research experience and honors have separate sections with permanent anchors `#education`, `#experience` and `#honors`.
- For a new paper, copy the `article` in the publications section. Give the article, heading and panels unique IDs. Match each button’s `aria-controls` to its new panel ID. Check the author order and equal contribution notes in the PDF, then update the title, summary, citation, links and framework thumbnail. Store a full-resolution copy in `assets/papers/`, with the correct intrinsic pixel dimensions. Set the image descriptions in both languages, the figure number, and the source PDF page.
- `assets/site.css` controls colors, typography, responsive layout and light/dark themes.
- The static photograph in `assets/portrait.webp` fills the top of the profile column above the name. Adjust `.portrait img` in `assets/site.css` to reframe the original without changing its pixels.
- Tap the illustration or its signal label to reveal one of four linked questions. Each tap starts a different branch animation. Native radio inputs and CSS handle clicks, question selection, and animation even if scripts are blocked. Reduced motion displays the path immediately.
- Keep each branch path, caption link, and input in the same order when updating `index.html`. The paths and hover coordinates use the drawing's 1536 × 1024 coordinate system.
- `assets/site.js` adds node highlighting, keyboard shortcuts, scrolling to the new question on small screens, language, theme, navigation and citation copying. Use the arrow keys to select questions or press Enter or Space to advance.
- `assets/brain-network.png` is an AI-generated illustration for the homepage. A single path links a branching neuron with three layers of artificial neurons. The paper figures have separate sources below.

## Publication and figure sources

The thumbnails and large views use the original framework images in the authors’ code repositories. The paper links below open the corresponding PDF pages. Original credit and rights remain with the respective authors and rights holders.

| Project | Paper | Framework image | Code |
| --- | --- | --- | --- |
| MOSAIC-CLIP | [arXiv:2612.05488, page 4](https://arxiv.org/pdf/2612.05488#page=4) | [Figure 3](https://github.com/qicheng04ruogu/MOSAIC-CLIP/blob/main/assets/architecture.png) | [Repository](https://github.com/qicheng04ruogu/MOSAIC-CLIP) |
| FlyGCL | [arXiv:2609.25146, page 4](https://arxiv.org/pdf/2609.25146#page=4) | [Figure 1](https://github.com/THU-NeuroML/FlyGCL/blob/main/assets/flygcl_overview.png) | [Repository](https://github.com/THU-NeuroML/FlyGCL) |
| MePo++ | [arXiv:2609.05075, page 5](https://arxiv.org/pdf/2609.05075#page=5) | [Figure 4](https://github.com/SunGL001/MePo_Plus/blob/main/docs/figure2.png) | [Repository](https://github.com/SunGL001/MePo_Plus) |
