# Whitney Izogie — Portfolio

A responsive static portfolio built with HTML, CSS and vanilla JavaScript. No build step, package manager, backend or framework is required.

## Files
- `index.html` — page structure and editable content sections
- `style.css` — visual design, responsive layout and interactions
- `script.js` — project detail data, filters, navigation and small interactions

## Preview locally
Open `index.html` in a browser. For best results, use a local static server or VS Code Live Server, but neither is required for GitHub Pages.

## Publish
1. Create a public GitHub repository, for example `whitney-portfolio`.
2. Upload `index.html`, `style.css` and `script.js` to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish. Your site URL will be shown in the Pages settings.

## Updating the portfolio
- Edit wording and sections directly in `index.html`.
- Edit colours, spacing and typography in `style.css` (the main colour variables are near the top).
- Add or edit project details in the `projects` object at the top of `script.js`.
- To add a project card, duplicate an existing `.project-card` in `index.html`, give it a unique `data-project` key and category, then add a matching entry in the `projects` object in `script.js`.
- Add image files to a repository folder such as `assets/` and reference them with relative paths, e.g. `assets/begin-demo.png`.
- Replace evidence placeholders only with real URLs or files you have checked.

## Accuracy notes
The portfolio uses the information supplied in the profile document. No certification, lab-completion count, project repository, demo URL or evidence URL has been invented. Add those when you have them. The profile's target roles are represented as AI product management, product development and software engineering rather than cybersecurity, because the supplied career profile focuses on those areas.
