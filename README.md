# Knotique

Handmade crochet shop website: Home, Shop, Custom Orders, About and Contact.
Plain HTML, CSS and JavaScript. No build step, no database, no outside services (fonts are bundled).

## Works on
iPhone / iPad (iOS 11 and newer, so iPhone 6 and up), Android phones and tablets (Chrome 57+, Samsung Internet 6+),
and Chrome, Edge, Firefox and Safari on computers. Images, fonts and the receipt all work offline-safe from this one folder.

## How orders work
1. A customer presses Buy, fills in the order form, then presses Get My Receipt.
2. The site makes a receipt picture (order number, date, item, quantity, total) they can save.
3. They email the receipt to the address in `script.js` (CONFIG). You reply to confirm and share payment details.

## What you can edit (top of `script.js`)
- `CONFIG`: your email, and Messenger / Instagram / TikTok links (empty links stay hidden)
- `CATS`: products and prices. Each item is `[price, "image-file-name"]`

## Uploading to GitHub Pages
Upload every file into ONE folder level (no sub-folders), next to `index.html`, then
Settings > Pages > Branch: main, Folder: / (root).

## If you change the repo name or add your own domain
Search the four `.html` files for `jhensalazarperez-lgtm.github.io/Knotique` and replace it with your new address.
This only affects the preview picture when the link is shared on Facebook or Messenger.

## Optional: Apricots font
Upload `Apricots.woff2` next to `index.html`, then follow the note near the top of `style.css`.
