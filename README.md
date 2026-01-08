# MJ - Portfolio Website

A modern, tech-noir inspired portfolio showcasing computer science and engineering projects.

## Features

- 🎨 Bold, brutalist design with tech-noir aesthetics
- 📱 Fully responsive (desktop, tablet, mobile)
- ⚡ Smooth scroll animations and interactions
- 🎯 Clean, semantic HTML5
- 🚀 Optimized for GitHub Pages deployment
- ♿ Accessible navigation and structure

## Tech Stack

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox, Animations)
- Vanilla JavaScript (ES6+)
- Google Fonts (Archivo Black, JetBrains Mono)

## Quick Start

### Local Development

1. Clone this repository
2. Open `index.html` in your browser
3. That's it! No build process required.

## Deploying to GitHub Pages

### Method 1: Repository Settings (Recommended)

1. Create a new repository on GitHub (e.g., `yourusername.github.io` or `portfolio`)

2. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit: Portfolio website"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo-name.git
git push -u origin main
```

3. Enable GitHub Pages:
   - Go to your repository settings
   - Navigate to "Pages" section
   - Under "Source", select "main" branch
   - Select "/" (root) folder
   - Click "Save"

4. Your site will be live at: `https://yourusername.github.io/your-repo-name/`
   (Or `https://yourusername.github.io/` if you named it `yourusername.github.io`)

### Method 2: Using gh-pages Branch

```bash
# Create and switch to gh-pages branch
git checkout -b gh-pages

# Push to gh-pages branch
git push origin gh-pages

# Go to repository settings and set Pages source to gh-pages branch
```

## Customization Guide

### 1. Personal Information

Update the following in `index.html`:

- **Name/Logo**: Line 26 - Change "MJ" to your name
- **Hero Title**: Lines 39-41 - Update your title/role
- **About Text**: Lines 78-80 - Write your bio
- **Projects**: Lines 92-174 - Add/edit your projects
- **Skills**: Lines 187-238 - Update your technical skills
- **Contact Info**: Lines 253-260 - Add your email and social links

### 2. Colors & Styling

Edit CSS variables in `styles.css` (Lines 1-14):

```css
:root {
    --bg-primary: #0a0a0a;        /* Main background */
    --accent-primary: #00ff88;     /* Primary accent color */
    --accent-secondary: #ff0055;   /* Secondary accent */
    /* ... more variables */
}
```

### 3. Fonts

Current fonts (in `<head>` of `index.html`):
- **Display**: Archivo Black (headings)
- **Body**: JetBrains Mono (code/text)

To change fonts:
1. Visit [Google Fonts](https://fonts.google.com)
2. Select your fonts
3. Replace the font link in `index.html`
4. Update CSS variables in `styles.css`

### 4. Projects

Each project card structure:

```html
<article class="project-card">
    <div class="project-header">
        <h3 class="project-title">Project Name</h3>
        <span class="project-category">Category</span>
    </div>
    <p class="project-description">Description here</p>
    <div class="project-tech">
        <span class="tech-tag">Tech 1</span>
        <span class="tech-tag">Tech 2</span>
    </div>
    <div class="project-links">
        <a href="#" class="project-link">View Details →</a>
    </div>
</article>
```

### 5. Contact Links

Update social media and contact links (lines 253-260 in `index.html`):

```html
<a href="mailto:your.email@example.com">Email Me</a>
<a href="https://github.com/yourusername">GitHub</a>
<a href="https://linkedin.com/in/yourprofile">LinkedIn</a>
```

## File Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # All styles and animations
├── script.js           # Interactive features
└── README.md          # This file
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- No external dependencies (except Google Fonts)
- Optimized animations using CSS
- Lazy loading for scroll animations
- Small file sizes for fast loading

## Tips for Success

1. **Use High-Quality Images**: Add project screenshots/images to `/images` folder
2. **Update Regularly**: Keep projects and skills current
3. **Add Analytics**: Consider adding Google Analytics to track visitors
4. **Custom Domain**: You can use a custom domain with GitHub Pages
5. **SEO**: Update meta tags in `<head>` for better search visibility

## Adding Project Images

1. Create an `images` folder in your repository
2. Add project screenshots
3. Update HTML:

```html
<div class="project-image">
    <img src="images/project-name.jpg" alt="Project Name">
</div>
```

4. Add CSS for image styling:

```css
.project-image img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    margin-bottom: 1rem;
}
```

## Troubleshooting

### Site not loading?
- Check that GitHub Pages is enabled in repository settings
- Ensure files are in the root directory or correct branch
- Wait a few minutes after pushing changes

### Fonts not loading?
- Check internet connection (Google Fonts requires online access)
- Verify font links in `<head>` section

### Animations not working?
- Ensure JavaScript is enabled in browser
- Check browser console for errors (F12)

## License

Free to use and modify for your personal portfolio. Please don't use as a template service.

## Credits

- Design & Development: MJ
- Fonts: Google Fonts (Archivo Black, JetBrains Mono)

## Contact

For questions or feedback, reach out via the contact form on the website.

---

**Made with 💚 and lots of ☕**
