# Pradeep Yadav — Portfolio Website

A responsive single-page portfolio built with plain HTML, CSS and JavaScript.

## Run locally
1. Extract the ZIP file.
2. Open the `pradeep-yadav-portfolio` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

## Where to put images

- Profile photo: `images/profile.png`
  - Use a PNG with a transparent background for the intended hero effect.
- Project thumbnails:
  - `images/projects/wastewatch-ai.jpg`
  - `images/projects/university-management.jpg`
  - `images/projects/sms-spam-detection.jpg`
- Certificate scans/photos:
  - `images/certificates/certificate-01.jpg` through `certificate-07.jpg`

If your image files have different names, update the corresponding paths in `js/script.js`.

## What to edit

### 1. Contact and social links
In `index.html`, search and replace:
- `YOUR-EMAIL@example.com`
- `YOUR-LINKEDIN-USERNAME`
- `YOUR-GITHUB-USERNAME`
- `[Your phone]` and `+910000000000`
- `[Your City, State]`

### 2. About section
Edit the introduction paragraphs and the Skills / Teaching Subjects cards in `index.html`.

### 3. Experience
The Sai Institute role uses the service period previously supplied: `6 October 2021 – Present`.
Replace the bracketed date placeholders for IQ Hub and Emparta Express Learning in `index.html`.

### 4. Projects
All project details are in one array named `projects` at the top of `js/script.js`.
For each project, update `title`, `description`, `technologies`, `image`, `live` and `github`.
Use an empty string for a link you do not yet have.

### 5. Qualifications
In `index.html`, replace the college/university, year and percentage/CGPA placeholders.

### 6. Certificates
All seven certificate entries are in the `certificates` array at the top of `js/script.js`.
Update title, issuing organization, year and image path.

## Notes
- The website uses Google Fonts and Font Awesome from CDNs, so an internet connection is needed for those icons/fonts.
- No backend or build tools are required.
- Replace all remaining `[placeholder]` values before publishing.
