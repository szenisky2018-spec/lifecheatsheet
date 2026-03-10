# LifeCheatSheet — Deployment & Growth Guide

## Folder Structure

lifecheatsheet/
├── index.html
├── style.css
├── script.js
├── DEPLOYMENT.md
└── tools/
    ├── buy-calculator.html
    ├── workout-generator.html
    ├── excuse-generator.html
    ├── movie-picker.html
    └── side-hustle-generator.html

---

## Deploying to Netlify (Drag & Drop)

Step 1: Go to https://netlify.com and sign up for a free account.

Step 2: On your computer, right-click the lifecheatsheet folder:
  - Mac: "Compress lifecheatsheet"
  - Windows: "Send to > Compressed (zipped) folder"

Step 3: In Netlify dashboard:
  1. Click "Add new site" → "Deploy manually"
  2. Drag your zip file into the drop zone
  3. Netlify assigns a URL like cool-site-123.netlify.app

Step 4 — Connect your domain:
  1. Site settings → Domain management → Add custom domain → lifecheatsheet.com
  2. Update your domain registrar's nameservers to Netlify's (shown in dashboard)
  3. SSL is automatic — your site will be HTTPS within minutes

Updating the site: Re-compress the folder and drag-drop the new zip into Netlify Deploys.

---

## Adding Google AdSense

Ad placeholders are already in place on every page (class="ad-slot").

When approved:
1. Add to every page <head>:
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR_ID" crossorigin="anonymous"></script>

2. Replace each .ad-slot div with:
   <ins class="adsbygoogle" style="display:block"
        data-ad-client="ca-pub-YOUR_ID"
        data-ad-slot="YOUR_SLOT_ID"
        data-ad-format="auto"
        data-full-width-responsive="true"></ins>
   <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>

Approval tips: ~30 visitors/day, add a Privacy Policy page, submit to Google Search Console first.

---

## Adding Affiliate Links

Affiliate placeholders are in .affiliate-bar elements on each tool page.

Join programs: Amazon Associates, ShareASale, Impact, CJ Affiliate.

Replace placeholder anchors with:
  <a href="YOUR_AFFILIATE_LINK" target="_blank" rel="noopener nofollow sponsored">Product Name</a>

Always include rel="nofollow sponsored" — required by Google.

---

## Adding More Tools

1. Copy an existing tool page
2. Update title, meta description, h1, and intro paragraph
3. Replace the form inputs and JavaScript logic
4. Link to it from index.html tool cards
5. Add it to the nav-links in script.js

Ideas: Tip Calculator, Sleep Cycle Calculator, Habit Tracker, Resume Bullet Generator,
Date Night Generator, Financial Independence Calculator, Decision Maker.

---

## SEO Checklist

- Unique title tag: every page - DONE
- Unique meta description: every page - DONE
- One H1 per page - DONE
- Internal links between tools - DONE
- Canonical URLs - DONE
- Add Google Search Console and submit sitemap
- Create sitemap.xml listing all page URLs
- Create robots.txt (User-agent: * / Allow: /)
- Add Privacy Policy before AdSense application
