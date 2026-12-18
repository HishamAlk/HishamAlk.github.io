# Hisham Mousa Alkathiri

Bilingual Applied Computer Science portfolio featuring my Network Delivery internship at Diriyah Company, the NMPAS team capstone, and verified Cisco and Juniper credentials.

- Explore the NMPAS interface and try a simulated latency spike.
- Select a skill to see where I used it.
- Open **Recruiters** for my background, credential verification links and downloadable CV.
- Ask **NEXO**, a local guide that matches Arabic and English keywords to prepared answers. It does not send prompts to an AI service.

## Run locally

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open [the local site](http://127.0.0.1:8000/). No build step or API key is required.

## Structure

| File | Purpose |
| --- | --- |
| index.html | English copy, Arabic translations, navigation, recruiter overview and social metadata |
| index.html (style block) | Responsive layout, local font declarations and motion preferences |
| assets/portfolio.js | Motion, gallery, skill map and language switch |
| assets/nexo.js | Assistant content, 3D character, intro and recruiter dialog |
| assets/share.jpg | 1200 × 630 social preview |
| assets/Hisham_Alkathiri_CV.pdf | Public CV |

## Publishing

This static site targets the root of the GitHub Pages user site at `https://hishamalk.github.io/`. Keep index.html and assets/ together. Update the absolute social preview URL if hosting elsewhere. Keep the NMPAS website and demo in their separate project repository.

## Credits

NMPAS is a team project at King Saud University. Project screenshots and the poster acknowledge the team. Organization names and marks belong to their respective owners. NEXO uses a dedicated WebGL renderer and falls back to a static icon when WebGL is unavailable. Font licenses for Manrope and Noto Sans Arabic are included in the stylesheet.
