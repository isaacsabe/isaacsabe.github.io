# Isaac Oliveira de Araújo — personal website

A static personal academic website built with plain HTML, CSS and a small amount of JavaScript. It is designed for GitHub Pages and requires no build tools or dependencies.

## Files

- `index.html`: home page
- `about.html`, `news.html`, `projects.html`, `research.html`, `blog.html`, `cv.html`: site sections
- `assets/css/styles.css`: visual design and responsive layout
- `assets/js/main.js`: mobile navigation and page filters
- `assets/docs/Isaac_Oliveira_de_Araujo_Academic_CV.pdf`: downloadable academic CV

## Publish on GitHub Pages

1. Sign in to GitHub as `isaacsabe`.
2. Create a new **public** repository named exactly `isaacsabe.github.io`.
3. Open the repository and choose **Add file → Upload files**.
4. Extract this ZIP on your computer. Upload the *contents* of the extracted folder, including `index.html`, `about.html`, `assets/` and the other HTML files. Do not upload only the ZIP file or an enclosing folder.
5. Commit the upload to the `main` branch.
6. Open **Settings → Pages**. Under **Build and deployment**, set the source to **Deploy from a branch**, choose branch **main** and folder **/(root)**, then save.
7. After GitHub finishes publishing, visit `https://isaacsabe.github.io`.

## Before publishing

The homepage currently uses an initials-based portrait placeholder. To add a personal photograph, place a file named `profile.jpg` in the `assets/` folder and replace the `.portrait-placeholder` block in `index.html` with:

```html
<img class="profile-photo" src="assets/profile.jpg" alt="Portrait of Isaac Oliveira de Araújo">
```

Then add this CSS rule to `assets/css/styles.css`:

```css
.profile-photo { width:176px; height:176px; object-fit:cover; border-radius:50%; border:7px solid #fbf9fc; box-shadow:0 0 0 1px var(--line), var(--shadow); }
```

The public CV PDF is a copy of the academic Europass CV. Its phone number has been redacted for privacy before publication. The original uploaded PDF was not changed. The professional CV text was used to complement the teaching experience section.

## Updating the website

To change text, edit the relevant `.html` file directly on GitHub using the pencil icon, then commit the change. GitHub Pages republishes the site automatically.

## Notes

- No passwords or access tokens are included in this package.
- No third-party JavaScript or build step is required.
- The profile photo is intentionally left as a placeholder until an actual portrait is supplied.
