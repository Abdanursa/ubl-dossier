# Usama bin Laden: Deceased

An independent memorial dossier about the man behind 9/11 and the 2,977 people killed that morning.

His face is drawn with 2,977 lights, one for each person killed. As visitors scroll, the face burns apart. Later, the same number of lights rises to form the Twin Towers.

It is a plain website: HTML, CSS and JavaScript, with no framework, database or build step. **Everything visitors need is in the `site/` folder.** Upload the contents of that folder to any web host and it works.

> This is not a website of the FBI or the U.S. government. Keep the notices that say so.

## Contents

- [Preview it](#preview-it)
- [What is in each folder](#what-is-in-each-folder)
- [Change things](#change-things)
- [Put it online](#put-it-online)
- [Before you publish](#before-you-publish)
- [Check your changes](#check-your-changes)
- [Fix common problems](#fix-common-problems)
- [How it works](#how-it-works)
- [Make a different version with AI](#make-a-different-version-with-ai)
- [Licences](#licences)

## Preview it

Double-click `site/index.html` for a quick look.

To preview it the way a real host serves it, install [Python](https://www.python.org/downloads/) 3.9 or later and run this in the project folder:

```
python tools/serve.py
```

Then open http://localhost:8000. Press Ctrl+C to stop. On Mac or Linux the command may be `python3`.

## What is in each folder

```
ubl-dossier/
├── site/                     The website. Only this goes online.
│   ├── index.html            The dossier
│   ├── legal.html            Legal notice, sources, family statement, image credits
│   ├── 404.html              "Page not found"
│   ├── robots.txt            Lets search engines read the site
│   ├── .htaccess             Settings for Hostinger, GoDaddy and other Apache hosts
│   ├── _headers              Settings for Netlify and Cloudflare Pages
│   ├── .nojekyll             Tells GitHub Pages to publish the files as they are
│   └── assets/
│       ├── css/style.css     Colours, fonts and layout
│       ├── img/              Photographs
│       └── js/
│           ├── config.js     Animation settings you can safely change
│           ├── portrait.js   The 2,977 lights of the portrait (generated)
│           └── main.js       Animation code
├── tools/
│   ├── serve.py              Previews the site
│   ├── check.py              Finds mistakes before you publish
│   ├── package.py            Makes a zip to upload
│   └── make_portrait.py      Makes portrait.js from a photo
├── .github/workflows/        Publishes to GitHub Pages
├── .gitlab-ci.yml            Publishes to GitLab Pages
├── netlify.toml              Tells Netlify to publish site/
├── vercel.json               Tells Vercel to publish site/
├── AI_PROMPTS.md             Prompts for making new versions with AI
└── LICENSE                   Licence for the code
```

You can delete the settings files of hosts you don't use. If you delete `vercel.json`, `.htaccess` or `_headers`, also remove its line from the `policies` check in `tools/check.py`.

## Change things

| To change | Edit |
|---|---|
| Any words on the main page | `site/index.html` |
| Legal text, sources, charities, credits | `site/legal.html` |
| Colours, fonts, page margins | The top of `site/assets/css/style.css` |
| Portrait position, speed, sound | `site/assets/js/config.js` |
| A photograph | Replace the file in `site/assets/img/` and keep its name, then update its `alt` text and its credit in `legal.html` |
| The closing buttons | The section marked "7. Closing screen" in `index.html` |
| The timeline | The section marked "4. The morning" in `index.html` |

### Move or remove a section

Each section in `index.html` starts with a numbered comment. Move or delete the whole `<section>…</section>` block. The animations adapt.

### Add a moment to the timeline

Add a line to the list in section 4:

```html
<li data-t="9:37"><span class="sr">9:37 a.m. </span>The Pentagon is hit.</li>
```

`data-t` sets the clock. Each photograph has a `data-s` value listing the moments that show it, counting from 0. If you add a moment in the middle, update the `data-s` numbers after it. Moments with no photograph have a dark background.

### Use another portrait photo

```
python -m pip install pillow
python tools/make_portrait.py photo.jpg --crop 522 452 718 660
```

The crop numbers are left, top, right and bottom, in pixels. This replaces `site/assets/js/portrait.js`.

### Move files around

You can rename or move files inside `site/`. Update the paths in the HTML files, then run `python tools/check.py`, which lists any path that no longer works. Write paths without a leading `/`, so the site also works in a subfolder. If you move `site/` itself, update `netlify.toml`, `vercel.json`, both pipeline files and the scripts in `tools/`.

## Put it online

For any host that takes uploads, first make the package:

```
python tools/package.py
```

This checks the site and creates `dist/site.zip`.

### Hostinger

1. In hPanel, open your website's **File Manager**.
2. Open `public_html`. If it holds an old website, download a copy before you remove anything.
3. Upload `dist/site.zip` and extract it there.
4. Check that `index.html` is directly inside `public_html`, not in a subfolder.
5. Delete the uploaded zip.
6. Turn on SSL for the domain, and the option that forces HTTPS.

This needs a web hosting plan. Hostinger's Website Builder does not take your own files.

### GoDaddy

1. Open **My Products**, then your **Web Hosting** plan, then **cPanel Admin**.
2. Open **File Manager**, then `public_html`. For an extra domain, open that domain's own folder.
3. Upload `dist/site.zip`, select it and choose **Extract**.
4. In File Manager's settings, turn on **Show Hidden Files** and check that `.htaccess` is there.
5. Delete the uploaded zip.
6. Check that the SSL certificate is active.

This needs a cPanel hosting plan. GoDaddy's Websites + Marketing builder does not take your own files. If you only have the domain at GoDaddy, host the site on another service below and point the domain's DNS records there.

### Any other host with FTP or a file manager

Upload everything **inside** `site/`, including the hidden files, to the public web folder. It is usually called `public_html`, `www` or `htdocs`.

### Put the project in Git

GitHub, GitLab and the services below read the project from a Git repository. Create an empty repository on the website first, then run these commands one at a time in the project folder:

```
git init -b main
git add .
git commit -m "Add memorial dossier website"
git remote add origin YOUR-REPOSITORY-ADDRESS
git push -u origin main
```

### GitHub Pages

1. Push the project to GitHub.
2. Open **Settings**, then **Pages**. Under **Source**, choose **GitHub Actions**.
3. Open the **Actions** tab and run **Check and publish** again if its first run failed because Pages was off.
4. To use your domain, enter it under **Settings**, then **Pages**, and follow the DNS instructions there.

Later pushes to `main` publish automatically. Private repositories need a paid plan for Pages. GitHub Pages cannot send the security headers; the site works without them.

### GitLab Pages

1. Push the project to GitLab. The pipeline in `.gitlab-ci.yml` starts by itself.
2. When it finishes, open **Deploy**, then **Pages** for the address and domain settings.

GitLab may ask you to verify your account before it runs pipelines.

### Netlify, Vercel and Cloudflare Pages

Import the Git repository.

- **Netlify** and **Vercel** read their settings from this project. Change nothing.
- **Cloudflare Pages**: leave the build command empty and set the output directory to `site`.

On Netlify you can also drag the `site` folder onto the manual deploy page.

### Amazon S3, Azure, Firebase and others

Any service that hosts static websites works. Publish the contents of `site/`, with `index.html` as the index page and `404.html` as the error page.

## Before you publish

- [ ] Ask a lawyer to read `legal.html`, especially if your domain name contains the family's name.
- [ ] Decide whether to add the site owner's name and a contact address to `legal.html`. Some countries require them.
- [ ] Keep the opening notice and the line "Not a government site".
- [ ] Do not add FBI or other government seals. U.S. law restricts their use.
- [ ] Keep the image credits. The South Tower photo's licence requires them.
- [ ] Run `python tools/check.py --links`.
- [ ] Open the live site on a phone and a computer, over `https://`.

Search engines and social networks can show a preview image if you add this inside `<head>` in `index.html`, with your real address:

```html
<meta property="og:title" content="Usama bin Laden: Deceased">
<meta property="og:image" content="https://YOUR-DOMAIN/assets/img/tribute.jpg">
```

## Check your changes

```
python tools/check.py
python tools/check.py --links
```

The first command looks for missing files, images without alt text, duplicate ids, unsafe links, a wrong number of lights, and missing notices or credits. The second also opens every external link. GitHub and GitLab run the first check on every push, and stop publishing if it fails.

It does not judge how the site looks, so open the page as well.

## Fix common problems

| Problem | Try this |
|---|---|
| The site shows a list of files, or a 403 error | `index.html` is in a subfolder. Move the contents up into the public folder. |
| Error 500 after uploading to shared hosting | Rename `.htaccess` to `htaccess.txt`. If that fixes it, ask your host which setting it blocks. |
| Old version still showing | Press Ctrl+F5, then clear the host's cache or CDN. |
| Images missing online but fine locally | Online file names are case-sensitive. `Photo.jpg` and `photo.jpg` are different files. |
| A script, font or image you added is blocked | Add its address to the security policy in `_headers`, `.htaccess` and `vercel.json`. All three must match. |
| The portrait turned a strange colour | `--red` and `--light` must be six-digit colours such as `#e0161b`. |
| The animations do not move | The device may be set to reduce motion. The site respects that and shows still scenes. |
| "Go to the home page" on the 404 page goes to the wrong place | The site is in a subfolder. Change `href="/"` in `404.html` to that folder. |

## How it works

- **Portrait.** `make_portrait.py` shrinks a photo to 57 by 60 cells and keeps the 2,977 brightest. `main.js` draws each as a dot on a canvas. Brighter cells make bigger dots.
- **Scroll scenes.** The three animated sections are several screens tall, with one screen pinned inside. How far you have scrolled sets the position of the animation, so it also runs backwards.
- **Sound.** The browser generates the low drone. It is off until the visitor turns it on.
- **Accessibility.** The site has text alternatives, works with a keyboard, has no flashing effects and shows still scenes to people who prefer reduced motion.
- **Privacy.** No cookies, forms or analytics. Fonts load from Google Fonts, which receives visitors' IP addresses. To avoid that, download the two fonts, add `@font-face` rules to `style.css`, remove the Google links from both HTML files, change `font-src` to `'self'` in the security policies, and update the privacy text in `legal.html`.

The animations need JavaScript and a browser from 2022 or later.

## Make a different version with AI

[AI_PROMPTS.md](AI_PROMPTS.md) has prompts to give to other AI tools. They fix the facts and safety rules, and ask the AI to invent its own concept and design instead of copying this one.

## Licences

The code is under the [MIT licence](LICENSE). You can change this.

The photographs are not covered by it. Most are U.S. government works in the public domain. The South Tower photograph is by Robert J. Fisch under [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/), which requires credit and the same licence for adapted versions. `site/legal.html` lists the source of every image.
