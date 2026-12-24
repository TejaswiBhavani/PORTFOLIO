# Portfolio

Six pages (Home, About, Projects, Skills, Education, Contact) with one shared 3D scene. Plain HTML, CSS and JavaScript with three.js. Nothing to install.

## Change the content

Edit `src/data.mjs`, then run:

    node src/build.mjs

This rewrites the HTML pages. Commit those too, because Vercel serves them as they are.

| To change | Where |
|---|---|
| Photo | Save it in `assets/img/`, then set `photo` |
| Résumé | Save it in `assets/`, then set `resume` |
| Projects, skills, journey, interests | The lists in `src/data.mjs` |
| Page layout | `src/build.mjs` |
| Colours and spacing | `assets/style.css` |
| 3D objects | `OBJECTS` in `assets/scene.js` |

## Preview

    python -m http.server 4173

Then open http://localhost:4173

## Connect h.tejaswibhavani.dev

1. Buy `tejaswibhavani.dev` from Vercel or any registrar that sells `.dev`. The `h.` part is a subdomain, so it costs nothing extra.
2. In Vercel, open the project, then Settings, then Domains. Add `h.tejaswibhavani.dev`.
3. If the domain was bought outside Vercel, add this record at the registrar:

   | Type | Name | Value |
   |---|---|---|
   | CNAME | `h` | The target shown on the Vercel domain card |

   On Cloudflare, set it to "DNS only".
4. Optional: also add `tejaswibhavani.dev` in Vercel and redirect it to `h.tejaswibhavani.dev`, so the short address works too. Outside Vercel this needs an A record for `@` with the IP shown on its domain card.
5. Wait for Vercel to show the domain as valid. It creates the HTTPS certificate by itself. Browsers only open `.dev` sites over HTTPS, so the site will not load until this is done.
6. Set `SITE` in `src/data.mjs` to `https://h.tejaswibhavani.dev`, run `node src/build.mjs` and push. This updates the sitemap and share links. Do it only after step 5.
