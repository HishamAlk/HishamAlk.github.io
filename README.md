<p align="center">
  <a href="https://hishamalk.github.io/"><img src="./assets/share.jpg" width="100%" alt="Hisham Mousa Alkathiri — Applied Computer Science, Riyadh. Open my bilingual portfolio with NEXO."></a>
</p>

<p align="center">
  <a href="https://hishamalk.github.io/"><strong>Visit my portfolio ↗</strong></a> &nbsp; · &nbsp;
  <a href="https://hishamalk.github.io/#profile">Recruiter overview</a> &nbsp; · &nbsp;
  <a href="./assets/Hisham_Alkathiri_CV.pdf">View CV</a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/hishamalkathiri">LinkedIn</a>
</p>

## From fieldwork to software

I’m Hisham Mousa Alkathiri, an Applied Computer Science student at King Saud University. At Diriyah Company, I mapped Wi-Fi coverage across five buildings. For my capstone, my team and I built software to help people spot changes in network performance.

This portfolio brings both sides of my work together in English and Arabic.

| Explore | What to try |
| --- | --- |
| [NMPAS](https://hishamalk.github.io/#work) | Drag the latency slider to see how a single slow response changes the chart. Then [try our interactive demo](https://hishamalk.github.io/NMPAS-Website/demo/). |
| [Field experience](https://hishamalk.github.io/#field) | See how I investigated weak Wi-Fi coverage and tracked equipment during a data center move. |
| [Skills](https://hishamalk.github.io/#skills) | Pick a skill to see where I used it and what I contributed. |
| [Credentials](https://hishamalk.github.io/#certs) | Verify my Cisco CCNA and Juniper JNCIA-Junos credentials. |

## Meet NEXO

NEXO is the small WebGL guide who pushes the logo into place when you arrive. Try asking **“What did Hisham study?”** or **“وش تخصص هشام؟”**. NEXO matches keywords to prepared answers and links to the relevant section. Questions stay in your browser.

## Performance

<p align="center">
  <a href="https://pagespeed.web.dev/analysis/https-hishamalk-github-io/ha92dqwsu42i2lif4ox1q2?form_factor=mobile"><img src="https://img.shields.io/badge/Performance-100-76E5E7?labelColor=141B32" alt="Performance 100"></a>
  <a href="https://pagespeed.web.dev/analysis/https-hishamalk-github-io/ha92dqwsu42i2lif4ox1q2?form_factor=mobile"><img src="https://img.shields.io/badge/Accessibility-100-8DCCFF?labelColor=141B32" alt="Accessibility 100"></a>
  <a href="https://pagespeed.web.dev/analysis/https-hishamalk-github-io/ha92dqwsu42i2lif4ox1q2?form_factor=mobile"><img src="https://img.shields.io/badge/Best%20Practices-100-A7ADFF?labelColor=141B32" alt="Best Practices 100"></a>
  <a href="https://pagespeed.web.dev/analysis/https-hishamalk-github-io/ha92dqwsu42i2lif4ox1q2?form_factor=mobile"><img src="https://img.shields.io/badge/SEO-100-B69BFF?labelColor=141B32" alt="SEO 100"></a>
</p>

Google PageSpeed Insights recorded these scores on both devices on **18 December 2026**. These are lab results for one run. Real visitor experience can vary.

| Lighthouse 13.8 | Largest Contentful Paint | Total Blocking Time | Layout shift (CLS) |
| --- | ---: | ---: | ---: |
| [Mobile · Slow 4G](https://pagespeed.web.dev/analysis/https-hishamalk-github-io/ha92dqwsu42i2lif4ox1q2?form_factor=mobile) | 1.2 s | 0 ms | 0.007 |
| [Desktop](https://pagespeed.web.dev/analysis/https-hishamalk-github-io/ha92dqwsu42i2lif4ox1q2?form_factor=desktop) | 0.4 s | 10 ms | 0 |

## How it works

- [HTML and CSS](./index.html) handle the responsive layout, right-to-left Arabic text, local fonts and reduced motion preferences.
- [JavaScript and Canvas](./assets/portfolio.js) power the animated background, language switch, skill map and project gallery.
- [WebGL](./assets/nexo.js) renders NEXO. Where supported, Web Workers move rendering off the main thread so the page stays responsive.

### Run locally

From the repository root, run the following command and open [localhost](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

The site runs on GitHub Pages without a build step or API key. Keep `index.html` and `assets/` together. If you host a copy elsewhere, update the social preview URL in `index.html`.

### Credits

[NMPAS](https://github.com/HishamAlk/NMPAS) is a team project at King Saud University. The [project site](https://hishamalk.github.io/NMPAS-Website/) and poster credit the team. Organization names and marks belong to their respective owners. The Manrope and Noto Sans Arabic font licenses are included in the style block in `index.html`.
