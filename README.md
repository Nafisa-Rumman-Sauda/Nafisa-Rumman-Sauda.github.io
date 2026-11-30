# Nafisa Rumman Sauda academic website

A static academic portfolio with research, projects, leadership, volunteering, a printable web CV and 85 extracurricular photos, achievement images and media features. No paid service or build step is required. GitHub Pages can host this public static site; a custom domain is optional.

## Publish on GitHub Pages

1. Sign in to **Nafisa-Rumman-Sauda** on GitHub.
2. Create a **public** repository named **Nafisa-Rumman-Sauda.github.io**. If that repository already exists, use a new repository such as **academic-portfolio** rather than overwriting an existing site.
3. Unzip the supplied website package. Upload the files and the `assets` folder to the repository root. `index.html` must be at the top level, not inside another folder. Commit the upload to `main`.
4. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save.
5. GitHub will show the actual published URL when deployment completes. For the username repository, the expected address is `https://nafisa-rumman-sauda.github.io/`. For `academic-portfolio`, it is `https://nafisa-rumman-sauda.github.io/academic-portfolio/`. These addresses are examples until the repository is created and deployment succeeds.

## Edit your website without coding

Open `editor.html` on your published site, or use the local preview. Use the tabs to edit research, projects, activities, education, interviews, profile details and your portrait. Upload several photographs at once, edit captions and categories, and arrange entries with Move up / Move down. Text saves as you type. Use the Edit website link in the footer to return to the editor.

**The editor saves to your current browser, not directly to GitHub.** Use **Preview local draft** to review your changes. Click **Export updated website**, unzip the download, and upload the exported files to the same GitHub repository to publish them. The site updates after GitHub Pages deploys the commit. Removed photographs disappear from the gallery; old unused files may remain in the repository until you delete them there.

Use **Back up content** before switching browsers or clearing browsing data. Backups include photographs added through the editor. **Restore backup** restores them in another browser. The editor is not a protected server dashboard: visitors can create their own local drafts, but cannot change your public website or repository through it.

## Local preview

From this folder, run `python -m http.server 8765`, then open `http://localhost:8765`. Use the Python installation available on your computer. The main site also opens directly from `index.html`, but ZIP export needs the HTTP preview or GitHub Pages.

## Files

- `content-utils.js`: retains your saved draft and adds new supplied content once.
- `content.js`: biography, research, projects, activities, education and gallery captions.
- `index.html`, `styles.css`, `site.js`: public website.
- `cv.html`: public academic CV, with print/save-as-PDF.
- `editor.html`, `editor.css`, `editor.js`, `zip.js`: browser-based owner editing and export.
- `assets/`: optimized portrait and gallery images.
- `.nojekyll`: allows GitHub Pages to serve these static files directly.

No passport, medical record, financial document, transcript, recommendation letter or unpublished manuscript PDF is included. The portrait and 85 gallery images come from the supplied photo, extracurricular portfolio and 54 additional activity photographs. The additional set includes WorldSkills, cultural performances, community activities, volunteer recognition and a newspaper feature. Captions use conservative descriptions where an exact event or date was not established. No disputed award or journal acceptance is claimed. Review the images and captions before public publishing.

The site uses optional Google Fonts with local font fallbacks. No analytics, account tracking or third-party image hosting is included. Future file changes can also be made directly on GitHub by editing `content.js` and adding images to `assets/`.

## Featured interview

The Youth Shanghai News interview links to the Facebook post supplied by Nafisa. The credit to Youth Shanghai News and Donghua University is based on her description; the video itself has not been independently reviewed. The website opens the original post on Facebook; it does not download or rehost the recording. The link may require a Facebook sign-in. Change the title, credit and URL under Interviews & media.

## WorldSkills videos

Two supplied WorldSkills clips are included as browser-compatible MP4s, with sound and playback controls. Open the WorldSkills gallery category to find the 13 photographs and both videos, or use the WorldSkills link in the activities section. Videos load only when played. Under Videos in the editor, change titles, captions and categories, reorder or remove them. Export includes both videos and their poster images. Original recordings are preserved outside the public website; the site uses compressed copies with metadata stripped.

## Seven organised sections

1. WorldSkills Shanghai
2. Community Activities
3. Debates and MUNs
4. Awards and Achievements (including Certificates)
5. Events
6. Teaching Kids as ESL Teacher
7. Volunteering Activities

Each section has its own area in the gallery and an organised folder in assets/. The Awards folder separates certificate images from other photographs. The ESL section includes the teaching activity; add classroom photographs using the editor when you have them. Existing children’s cultural-exchange photos are not presented as ESL classroom work.

The activities area contains 19 entries, with the CPC memorial-site international docent role, WorldSkills service and CIIE opening speech featured first. The CIIE date is 3 November (year not specified). ESL work is described as teaching at different schools in Shanghai and Beijing. The projects area contains all eight course and engineering projects in the Academic CV 2026. The point-cloud thesis remains in the Research section.

In the editor, use Activities to change the text, select the related gallery section or turn Feature prominently on/off. Use Photographs to change the section for an image. The Videos tab edits the supplied WorldSkills video titles, captions and categories. Changes remain local until you export and upload the exported site files to GitHub.

## Additional debate and Model UN photographs

The Debates and MUNs section now contains 13 photographs, including eight additional supplied images. The new copies retain their original resolution and framing, with mild colour-noise reduction, tonal correction and sharpening. Faces, placards and photographer watermarks are preserved. No generative reconstruction or artificial enlargement was used. The full site contains 85 gallery photographs and two WorldSkills videos.

