# Pretty GirlyZ — Far but Near

This is a static website for the Pretty GirlyZ album project. It uses only HTML, CSS, JavaScript, images, and music files, so it works on GitHub Pages without a server.

## Where everything is

```text
pretty-girlyz-website/
├── index.html       Home page
├── album.html       Album cover, music player, tracklist, and album story
├── lyrics.html      Complete lyrics for every song
├── photobook.html   Click-through digital photobook
├── members.html     Iqra and Inés profiles
├── fandom.html      BestieZ fandom, colours, and lightstick
├── mascots.html     Twinklebun and Moonkitty profiles
├── gallery.html     Photo gallery and secret moon symbol
├── guestbook.html   Guest messages sent through Formspree
├── secret.html      Unlockable birthday letter
│
├── css/
│   └── style.css    All colours, layout, mobile styling, and animations
├── js/
│   └── main.js      All interactive features shared by the pages
└── assets/
    ├── audio/       Album MP3 files
    ├── gallery/     Gallery photos, named gallery-01 to gallery-13
    ├── Photobook/   Photobook pages, numbered 01 to 40
    └── ...          Logos, stickers, album cover, and member photos
```

## The three main files to edit

### 1. Page text and pictures — `*.html`

Each page has its own HTML file. This is where you change written text, headings, button names, image file names, and the order of sections.

Example: to change an image, find an image line such as:

```html
<img src="assets/1.cover.jpg" alt="Pretty GirlyZ — Far but Near album cover">
```

Only change the filename inside `src="..."` if your new image is stored in the `assets` folder.

### 2. Design and mobile layout — `css/style.css`

This file controls the colours, fonts, spacing, animations, buttons, gallery, and phone layout. It is grouped with headings such as `/* Album Layout */` and `/* Mobile Responsiveness */` so related styles stay together.

### 3. Interactions — `js/main.js`

This file controls the loading screen, Ruby mode button, mobile menu, music player, lyric display, photobook arrows, gallery pop-up, secret symbols, and guestbook.

The comments beginning with `//` explain what each part does. Avoid changing the code inside a section unless you want to change that feature.

## Adding new files

- Album music: put MP3 files in `assets/audio/`.
- Gallery photos: put them in `assets/gallery/` and name them `gallery-01.jpg`, `gallery-02.jpg`, and so on.
- Photobook pages: put them in `assets/Photobook/` and name them in order: `01-cover.png`, `02-page.png`, etc.
- Stickers and designs: put them directly in `assets/`.

Names are case-sensitive once the site is on GitHub Pages. For example, `Photobook` and `photobook` are different folders online.

## Updating the live GitHub website

After a change is saved, open the project folder in PowerShell and run:

```powershell
git add .
git commit -m "Describe your change here"
git push
```

Wait a minute or two, then refresh your GitHub Pages website.

## Guestbook note

The Guestbook sends messages through Formspree to the email connected to the configured Formspree form. It also saves a copy in the visitor's own browser, using local storage.
