# GitHub Pages Deployment Guide

## Your Website is Ready! 🎉

All files are in: `c:\Users\My Computer\Downloads\Project Chris\labumi-website\`

---

## Quick Deploy: Step-by-Step

### Step 1: Create GitHub Account (Skip if you have one)
1. Go to [github.com](https://github.com)
2. Click "Sign Up"
3. Create free account

### Step 2: Create New Repository
1. Click "+" icon (top right) → "New repository"
2. Name: `labumi-website` (or `labumi-philippines`)
3. Select: **Public** (required for free GitHub Pages)
4. Check: "Add a README file"
5. Click "Create repository"

### Step 3: Upload Your Website Files
1. In your new repository, click "Add file" → "Upload files"
2. Open `c:\Users\My Computer\Downloads\Project Chris\labumi-website\` in Windows Explorer
3. **Drag ALL files and folders** from that folder to GitHub:
   - `index.html`
   - `products.html`
   - `quiz.html`
   - `where-to-buy.html`
   - `faq.html`
   - `about.html`
   - `css/` folder (with style.css inside)
   - `js/` folder (with main.js inside)
4. Click "Commit changes"

### Step 4: Enable GitHub Pages
1. Go to repository **Settings** (gear icon)
2. Left sidebar: Click **Pages**
3. Under "Source": Select **main** branch
4. Click **Save**
5. Wait 1-2 minutes ⏳

### Step 5: Access Your Live Site! 🚀
Your website is now live at:
```
https://YOUR-USERNAME.github.io/labumi-website
```

Example: `https://masterchris.github.io/labumi-website`

---

## Website Structure

```
labumi-website/
├── index.html          (Home page)
├── products.html       (Products page)
├── quiz.html          (Product quiz)
├── where-to-buy.html  (Marketplace links)
├── faq.html           (FAQ page)
├── about.html         (About page)
├── css/
│   └── style.css      (All styling)
└── js/
    └── main.js        (Quiz logic, navigation)
```

---

## Forms Setup (Important!)

Your forms won't work until you set up Formspree:

1. Go to [formspree.io](https://formspree.io)
2. Create free account
3. Create new form
4. Copy your form endpoint (looks like: `https://formspree.io/f/xyzabc123`)
5. In `where-to-buy.html` and `about.html`, replace:
   ```
   action="https://formspree.io/f/YOUR-FORM-ID"
   ```
   with your actual form ID

---

## Optional: Custom Domain

To use `labumiphilippines.com` instead of GitHub URL:

1. Buy domain from Namecheap, GoDaddy, etc. (~$12-15/year)
2. In GitHub Pages settings, add custom domain
3. Configure DNS at your registrar:
   - Add CNAME record pointing to `YOUR-USERNAME.github.io`
4. Wait for DNS (up to 24 hours)

---

## Updating Your Website

To make changes:
1. Edit files locally in `labumi-website` folder
2. Go to GitHub repository
3. Click "Add file" → "Upload files"
4. Upload changed files (will overwrite)
5. Commit changes
6. Site updates in ~1 minute

---

## Need Help?

- **GitHub Pages Docs:** https://pages.github.com
- **Formspree Docs:** https://formspree.io/docs

**Your website is ready to go live!** 🎉
