# Wira portfolio — Pages CMS edition

The original portfolio layout, photographs, project filters, case studies and SVG line arrows are retained. The hosted website now reads editable JSON content. You do not have to edit HTML or CSS to update your portfolio.

## Publish on GitHub Pages
1. Extract this archive. Upload **the contents** of the folder to the root of your GitHub repository (not a nested folder, and not the ZIP). For a free user site use a public repository named `YOURUSERNAME.github.io`.
2. Include `.pages.yml` (the CMS configuration) and `.nojekyll` (empty file). These are hidden in some file managers. If they were skipped, create them with GitHub's Add file > Create new file. Copy the complete config into `.pages.yml` from the supplied configuration; `.nojekyll` can be empty. Avoid adding `.txt` extensions.
3. Settings > Pages > Deploy from a branch > main > /(root) > Save. Wait for deployment and visit the URL shown in Pages settings.

## Edit your website
1. Visit https://app.pagescms.org/ and sign in with GitHub.
2. Install/authorize the Pages CMS GitHub App, limiting access to the portfolio repository.
3. Select the repository and its publishing branch (main). The supplied `.pages.yml` should load the content menus automatically.
4. Edit Homepage, About Wira, Contact, or Selected work — projects. Save changes in the CMS. It writes them to GitHub; the published website will use the new content after the Pages deployment completes.
5. To add a project, add an item to the project list; use a unique lowercase ID containing letters, numbers and hyphens, fill in the title, category, role, description and cover. Add gallery images and captions. Keep IDs unchanged when editing existing projects to preserve links. Reorder items to change the gallery order. Uploaded assets are stored in `assets/`.

## Files
- `home.json`, `about.json`, `contact.json`: editable site copy.
- `projects.json`: ordered case studies, tags, images, captions, roles and figures.
- `.pages.yml`: configuration for Pages CMS; keep it at repository root.
- `index.html`, `styles.css`, `content.js`, `script.js`: presentation and interactions.
- `assets/`: original image files.

For local preview with current JSON, serve the folder over HTTP (e.g. `python -m http.server 8000`). Opening index.html directly as a file displays the original snapshot; it does not load later CMS edits. The snapshot is also the fallback if content cannot be fetched. To remove material permanently, remove it from the repository and static snapshot too; remember public Git history may still contain it. Only upload photos and project information you have permission to publish, especially photos of children. Do not store private data or access tokens here.

## Verification
JSON and YAML parse successfully, existing image references were checked, and browser tests using simulated CMS JSON responses verified edits, adding a project, filters, navigation, image viewer and mobile overflow. The actual authenticated Pages CMS connection and deployment have not been tested, because no GitHub repository/account is connected. Direct local HTTP navigation was blocked in the testing environment. Pages CMS is a third-party service; review its access permissions and current terms before authorizing it.
