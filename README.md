# Daksh Chauhan — Portfolio

Run `npm run dev` with Node.js 22 or newer. Open the URL printed in the terminal. The server starts at [127.0.0.1:5173](http://127.0.0.1:5173) and tries the next available port through 5183 if needed. Press Ctrl+C to stop it. The build and server have no package dependencies.

Run `npm run build` after editing, then refresh the preview. The nine HTML pages, styles, scripts, fonts, images and résumé are in `dist/`. You can also open `dist/index.html` directly or serve the directory from a static host. Deploy only the contents of `dist/`. The local server serves `404.html` for missing URLs with HTTP status 404.

## GitHub Pages

1. Create an empty public repository named `dakshchauhan2005.github.io` under `DakshChauhan2005` for a site at the account root. Any other available repository name gives the site a project subpath.
2. In the repository, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Push the portfolio source and `.github/workflows/pages.yml` to `main`. The workflow builds the site with Node.js 22, sets `PAGES_BASE_PATH` for the 404 page and publishes only `dist/`. Keep the résumé and public contact details up to date before pushing.
4. Open **Actions → Deploy portfolio to GitHub Pages** to check the deployment and find the published URL. Each push to `main` triggers a new deployment. You can also use **Run workflow** on that branch.

## Pages

The main navigation links to `index.html`, `about.html`, `projects.html` and `contact.html`. Each case study has a separate HTML file. On Projects, select a thumbnail, use the arrows above the preview or swipe horizontally across the featured project. The arrow controls also accept the left and right arrow keys. Navigation wraps at either end and saves the selection in the URL. The SnapSeek case study contains a diagram showing how replies stream from the server.

## Editing

- `content.js` contains the profile, timeline, projects and skills. Set `profile.availability` to an empty string to hide the availability indicator. The first featured project appears on Home. The IDs become filenames and connect skills to projects.
- Use `featured: false` to hide a project from the selector while retaining its case study. Keep at least one featured project.
- Each project’s `repo` is the repository name under `profile.github`. Set `live` to a working public demo URL to display its link beside the case study and GitHub links. Omit it for projects without a demo.
- Each project uses three 16:9 WebP previews named `assets/showcase-<id>-<width>.webp` at 480, 960 and 1672 pixels wide. The optional `screenshot` field adds a separate interface capture to a case study.
- Set `profile.resume` to a local PDF in `assets/`. An empty or missing file path switches the header action to Contact and the résumé section to an email request.
- `build.js` contains the page templates and homepage introduction. Treat content as trusted HTML. Use a fresh output directory when retiring pages or replacing private files because the build only overwrites current filenames.
- `style.css` controls the layout and motion. `app.js` handles navigation, project selection, skill disclosures, email drafts, the star field and the wireframe landscape.
- The homepage uses Water Brush for the role and a custom display font for the name. The display font contains only the uppercase letters in “Daksh Chauhan” and a space. For a different name, change the font in `.hero h1` or extend the character set.
- Page transitions use native cross-document view transitions in supporting browsers. The pause buttons on Home, About and in the wireframe contact section save the motion preference for all pages. The mountains and stars stop animating when offscreen. Magnetic links respond only to mouse movement.
- The contact action opens an email draft in the visitor’s mail app. The address is also visible for copying.

## Sources and review

Daksh supplied the illustrated portrait shared by Home and About. The profile information comes from [Daksh’s public GitHub profile](https://github.com/DakshChauhan2005). The résumé and desktop screenshot come from [the previous portfolio](https://github.com/DakshChauhan2005/Portfolio). The MacBook mockup uses the desktop screenshot as a reference. The other project previews illustrate sample workflows based on the public repositories. Codebase Chat shows a proposed interface for the API. The MacBook scene, wallpaper, eclipse and panoramic backgrounds are generated artwork. Font licenses are in `assets/`.

The case studies are new drafts based on [SnapSeek](https://github.com/DakshChauhan2005/SnapSeek), [RAG-Based-Chatbot](https://github.com/DakshChauhan2005/RAG-Based-Chatbot), [Fetch-n-Send](https://github.com/DakshChauhan2005/Fetch-n-Send--Agentic-Workflow) and [Desktop Portfolio](https://github.com/DakshChauhan2005/Portfolio). Review first-person wording, public contact details and the résumé before publication. No publication dates or performance figures were assumed.
