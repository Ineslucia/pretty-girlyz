# Pretty GirlyZ — Far but Near

A static multi-page website made for GitHub Pages. No build step or server is required.

## Customize it

- Replace the illustrated emoji art with your own images in `assets/` and update the matching `.art` elements in each HTML page.
- Edit names, songs, lyrics, dates, and the secret letter directly in the HTML files.
- Update colours at the top of `css/style.css`.
- Optional music: add an MP3 in `assets/` and set its filename on the `<audio id="site-audio">` element in `index.html`.

## Publish on GitHub Pages

1. Create a repository and upload the *contents* of this folder.
2. In the repository, go to **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. GitHub will provide a public link you can turn into a QR code.

The guestbook sends submissions through Formspree to the email address configured for the supplied form, and also keeps a local copy in the visitor's browser.
