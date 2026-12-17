# Robert Ehimika, cybersecurity portfolio

My portfolio site, hosted free on GitHub Pages at **https://rehimikasec.github.io**.

It's plain HTML, CSS and JavaScript, with no frameworks, build step, trackers or third-party scripts.

## Files

| File | What it's for |
|---|---|
| `data.js` | **All the content.** Projects, jobs, certs, skills and the boxes on the network map. Edit this to update the site. |
| `index.html` | Page structure, security policy, and the LinkedIn link-preview tags |
| `styles.css` | The look. Colors and fonts are at the top. |
| `main.js` | Builds the page and the network map from `data.js` |
| `assets/` | Fonts, favicon and the LinkedIn preview image (`og-image.png`) |
| `robots.txt`, `noc/` | Part of the hidden flag (see below) |
| `.well-known/security.txt` | Tells people how to report a security issue with the site |
| `.nojekyll` | Makes GitHub Pages serve the `.well-known` folder. Don't delete it. |

## Put it online

1. On GitHub, create a new **public** repository named exactly **`RehimikaSec.github.io`**.
2. Upload everything in this folder, keeping the folders. The easiest way is **GitHub Desktop**: File > Add Local Repository, pick this folder, let it create the repository, then click Publish. (Dragging files into the browser can skip hidden files like `.nojekyll` and `.well-known`.)
3. In the repo, go to **Settings > Pages**. Set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
4. After a minute or two, the site is live at https://rehimikasec.github.io. Tick **Enforce HTTPS** in the same settings page once it appears.

## Add a new project

1. In `data.js`, copy a project entry, give it a new `id`, and edit the text.
2. Add a box for it in `nodes`, in the zone it belongs to (`lab`, `cloud`, `work`, `grc` or `tools`).
3. Commit and push. The map and the Projects section update on their own.

When a project's code is on GitHub, add the link to its `links` list.

## Sharing on LinkedIn

- Add the URL under **Contact info > Website** and in your **Featured** section.
- Before posting, paste the URL into LinkedIn's Post Inspector (linkedin.com/post-inspector) so it picks up the preview image.

## The hidden flag (spoilers)

<details>
<summary>How the trail works</summary>

1. A comment in the page source says there's a flag.
2. The browser console says to check what the robots were told not to read.
3. `robots.txt` disallows `/noc/shift-handoff.txt`.
4. That file has a base64 note. Decoded, it reads `flag{r3c0n_p4ys_0ff}` and asks the finder to message you on LinkedIn.

To change the flag, base64-encode a new message and replace the `note:` line.
</details>

## Security choices

- Strict Content-Security-Policy: only this site's own scripts, styles and fonts can load.
- All content is rendered with `textContent`, never `innerHTML`, so `data.js` can't inject markup.
- Links are checked against a scheme allowlist, and external links use `rel="noopener noreferrer"`.
- Fonts are self-hosted, so visitors aren't tracked by a font service.
- `security.txt` follows RFC 9116. Update `Expires` once a year.
- Limitation: GitHub Pages can't set custom HTTP headers, so headers like `X-Frame-Options` aren't possible here.

Fonts: Barlow, Barlow Semi Condensed and JetBrains Mono, under the SIL Open Font License (see `assets/fonts`).
