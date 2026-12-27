# Chakali Bharath — Personal Developer Portfolio

A clean, modern, minimalist personal developer portfolio built with pure **HTML, CSS, and Vanilla JavaScript**.

## Folder Structure

```text
portfolio/
├── index.html          # Complete semantic HTML structure
├── style.css           # Responsive minimalist design & animations
├── script.js           # Interactivity, filters, modal, scroll progress & config
├── README.md           # Deployment & customization guide
└── assets/
    ├── profile.jpg     # Your profile photograph (included!)
    └── Chakali_Bharath_Resume.pdf   # (Add your resume PDF here)
```

## Quick Customization Checklist

1. **Add your Resume PDF**
   - Save your resume as `assets/Chakali_Bharath_Resume.pdf`.
   - Open `script.js` and change `resumeUploaded: false` to `resumeUploaded: true`.

2. **Add your AI Resume Screening System links**
   - Open `script.js` and fill in `CONFIG.projectLinks.github` and `CONFIG.projectLinks.demo`.
   - Once set, the buttons automatically open those live links and remove the `(Placeholder)` label.

3. **Add your actual project screenshot (optional)**
   - Save your screenshot as `assets/ai-resume-screening.png`.
   - In `index.html`, uncomment the `<img>` inside `.project-visual` and remove/comment the `.mockup-window` block.

4. **Fill in remaining placeholders**
   - Education years for Intermediate and Class X in `index.html` (`[Years]` / `[Year]`).
   - Issue dates / credential verification links on the three certification cards.

## Publish to GitHub Pages (Free)

1. Go to [GitHub](https://github.com/new) and create a new **public** repository (e.g., `bharath-portfolio` or `bharathram-21.github.io`).
2. Upload the contents of this `portfolio/` folder (`index.html`, `style.css`, `script.js`, and the `assets/` folder) to the repository root — **make sure `index.html` is at the top level of the repo**.
3. Open the repository **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait ~1–2 minutes and open your live URL:
   - `https://bharathram-21.github.io/<repo-name>/` (or `https://bharathram-21.github.io/` if named `bharathram-21.github.io`).
