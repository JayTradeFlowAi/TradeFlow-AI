# TradeFlow AI website

A static website: plain HTML, CSS and JavaScript. No framework, no `package.json`, no build step.

## Folder structure

```
tradeflow-ai-website/
├── index.html          The landing page
├── 404.html            "Page not found" page
├── favicon.ico
├── site.webmanifest
├── robots.txt
├── vercel.json         Basic security headers
├── README.md
├── css/styles.css
├── js/config.js        YOUR DETAILS: edit this file
├── js/main.js          Page interactions
└── assets/
    ├── fonts/          Manrope and Space Grotesk, with licences
    └── images/         Icons, social share image, logo/ (SVG logos)
```

The dashboard, icons and workflow graphics are built from HTML, CSS and inline SVG, so they have no image files.

## 1. Put it on GitHub
1. Unzip the download.
2. On GitHub, create a new repository (private is fine for Vercel).
3. Choose **uploading an existing file** (or **Add file > Upload files**).
4. Open the `tradeflow-ai-website` folder, select everything **inside** it, and drag it all in. Keep the folders.
5. Click **Commit changes**. `index.html` must be visible at the top level of the repository.

## 2. Deploy on Vercel
Vercel's free Hobby plan is for non-commercial use only. A business website needs the Pro plan.

1. Sign in at https://vercel.com with your GitHub account.
2. Click **Add New > Project** and import the repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty. Root Directory: `./`.
4. Click **Deploy**.

Every later commit to the main branch redeploys the site automatically.

## 3. Add your domain
In the Vercel project open **Settings > Domains**, add your domain, and create the DNS records Vercel shows at your domain provider.

## 4. After your first deployment
In `index.html`, change the `og:image` value to the full address, for example `https://yourdomain.co.uk/assets/images/og-image.png`, so link previews show the image.

## Editing your details
Open `js/config.js`:

| Setting | Effect when filled | While empty |
|---|---|---|
| `bookingUrl` | All demo and Get started buttons open your calendar | Buttons say booking is opening soon |
| `email` | Shown in the footer | Hidden |
| `socialUrl`, `socialLabel` | Shown in the footer | Hidden |
| `vatNote` | Shown under the price | Hidden |

To embed the GoHighLevel calendar in the page, paste its embed code inside `<div id="calendar-embed">` in `index.html`.

Prices appear twice in `index.html`: the pricing card and the FAQ. Change both together.

## Before you promote the site
- Add your booking link.
- Replace the "being finalised" text in the Privacy Policy and Terms (search `index.html` for `being finalised`).
- State whether VAT applies to your prices.
- The dashboard figures and conversations are labelled as illustrative sample data. Keep that label.
