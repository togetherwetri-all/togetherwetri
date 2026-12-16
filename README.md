# TogetherWeTri website (English · 日本語 · 한국어)

One site for TogetherWeTri and its Japan, Korea and U.S. branches.
Live at https://togetherwetri-all.github.io/togetherwetri/

## Pages

| Menu | Address | Contents |
|---|---|---|
| Home | `#home` | Introduction, the three branches |
| About us | `#about` / `#about-aeif` | Two tabs: "About us" and "AEIF Project" |
| Japan Branch | `#japan` | Overview, Events (`#japan-events`), News (`#japan-news`), Members (`#japan-members`) |
| Korea Branch | `#korea` | Overview, Events (`#korea-events`), News (`#korea-news`), Members (`#korea-members`) |
| U.S. Branch | `#us` | Overview, Events (`#us-events`), News (`#us-news`), Members (`#us-members`) |
| Contact | `#contact` | Contact form, branch email addresses, ways to get involved, FAQ |

Old addresses such as `#aeif`, `#events` and `#news` still work and open the matching page.

## Updating content

For everyday updates, edit **data.js only**. Instructions are written at the top of the file.

Every branch has the same three lists, one per tab on its page:

| Branch | Events | News | Members |
|---|---|---|---|
| Japan | `JAPAN_EVENTS` | `JAPAN_POSTS` | `JAPAN_MEMBERS` |
| Korea | `KOREA_EVENTS` | `KOREA_POSTS` | `KOREA_MEMBERS` |
| U.S. | `US_EVENTS` | `US_POSTS` | `US_MEMBERS` |


- Email addresses, form, social media: `SITE` (`email` general, `japanEmail` Japan Branch, `koreaEmail` Korea Branch)
- Japan Branch events, news and members: `JAPAN_EVENTS`, `JAPAN_POSTS`, `JAPAN_MEMBERS`
- Korea Branch events, news and members: `KOREA_EVENTS`, `KOREA_POSTS`, `KOREA_MEMBERS`
- U.S. Branch events, news and members: `US_EVENTS`, `US_POSTS`, `US_MEMBERS`
- AEIF activities with a detail pop-up (Tokyo program): `AEIF_EVENTS`
- Contact form topics: `TOPICS` (`to: "japan"` goes to the Japan Branch address, `to: "korea"` to the Korea Branch address)

Text can be written in `en` (English), `ja` (Japanese) and `ko` (Korean). If `ko` is missing, the Korean version shows the English text.

Upload photos and PDFs to the top level of the repository (next to index.html) and write only the file name in data.js.
GitHub's browser upload accepts files up to 25 MB, so compress large PDFs before uploading.

**General email address:** while `SITE.email` is empty, general questions (general, partnership, media, etc.) go to the Japan Branch address. Add the general address when you have one.

## Adding a news post (press release, article) yourself

1. **Prepare the photos.** Give each file a short name in lowercase letters, numbers and hyphens, with no spaces,
   e.g. `kr-news-20261215-1.jpg`. Use `.jpg` or `.png`. Photos about 1600 px wide are plenty.
2. **Upload the photos.** On the repository page: **Add file → Upload files**, drag the photos in, then **Commit changes**.
   They must sit at the top level, next to `index.html`.
3. **Add the post.** Open `data.js`, click the pencil icon, and press Ctrl+F (⌘+F on Mac) to find `const KOREA_POSTS`.
   Copy the EXAMPLE lines just above it, paste them on the line right after `const KOREA_POSTS = [`,
   delete the `//` at the start of each pasted line, and replace the text, file names and link.
   (For the other branches, do the same in `const JAPAN_POSTS` or `const US_POSTS`.)
4. **Save.** Click **Commit changes**. After 1–2 minutes, reload the site (Ctrl+Shift+R / ⌘+Shift+R) and open
   Korea Branch → News.

Rules that keep the site working:
- Every text stays on **one line** between "double quotes". Do not press Enter inside a text.
- Each post ends with `},` (closing brace and comma).
- File names in data.js must match the uploaded files exactly, including upper/lower case and `.jpg` / `.png`.
- If the site goes blank or shows a red bar, it names the line with the mistake. You can also open `data.js` →
  **History**, pick the previous version, and restore it.

## Files

- `index.html` — page layout and fixed text (in three languages)
- `app.js` — site logic (normally no need to edit)
- `data.js` — content you update regularly
- images (`.jpg`, `.png`, `.webp`) and reports (`.pdf`)

## Publishing (GitHub Pages, free)

1. Upload or edit files in the repository (Add file → Upload files, or the pencil icon to edit).
2. Settings → Pages → Branch: `main`, folder: `/ (root)` → Save (only needed once).
3. Changes appear on the live site within a few minutes.

## Redirect from the old Japan Branch site

To send visitors of the old site (togetherwetri-japan repository) to this site, replace the `index.html` of the old repository with `redirect-for-old-japan-site/index.html`. The destination is already set. Each old page opens the matching Japan Branch page here.
