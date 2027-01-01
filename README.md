<img src="./docs/readme/banner.svg" alt="Nishad Kindre. Portfolio, blog and Break Room" width="100%" />

<p align="center">
<a href="https://nishadkindre.vercel.app"><img alt="Live: site" src="https://img.shields.io/badge/Live-site-FFE500?style=for-the-badge&logo=vercel&logoColor=white" /></a>
<a href="https://nishadkindre.vercel.app/blog"><img alt="Read: the blog" src="https://img.shields.io/badge/Read-the%20blog-F94A14?style=for-the-badge" /></a>
<a href="https://nishadkindre.vercel.app/play"><img alt="Play: a game" src="https://img.shields.io/badge/Play-a%20game-4AAE08?style=for-the-badge" /></a>
</p>

My portfolio, drawn like a comic: thick outlines, hard shadows, halftone dots and the occasional **POW!** It has a blog that writes its own pages and a Break Room with four games.

<a href="https://nishadkindre.vercel.app"><img src="./docs/readme/home.webp" alt="The home page" width="100%" /></a>

<img src="./docs/readme/h1.svg" alt="What's inside" />

<table>
<tr>
<td width="50%" valign="top">

<img src="./docs/readme/about.webp" alt="About section with the developer ID card" width="100%" />

**A developer ID card** that swings on its lanyard. Flip it for skills and a LinkedIn QR code.

</td>
<td width="50%" valign="top">

<img src="./docs/readme/work.webp" alt="Selected work section" width="100%" />

**Work and experience**, with featured projects and a grid of smaller ones.

</td>
</tr>
</table>
<table>
<tr>
<td width="50%" valign="top">

<a href="https://nishadkindre.vercel.app/blog"><img src="./docs/readme/blog.webp" alt="The blog page" width="100%" /></a>

**A blog written in Markdown.** Add one file and the card, page, link preview and sitemap entry follow.

</td>
<td width="50%" valign="top">

<a href="https://nishadkindre.vercel.app/play"><img src="./docs/readme/jigsaw.webp" alt="A half-finished jigsaw of the desk illustration" width="100%" /></a>

**The Break Room:** a desk jigsaw, a visitor pass, bug squashing and a sticker desk.

</td>
</tr>
</table>

<p align="center"><img src="./docs/readme/phones.webp" alt="The home, blog and Break Room pages on a phone" width="720" /></p>

<img src="./docs/readme/h2.svg" alt="Built with" />

| Part | Made with |
|---|---|
| **App** | React 19, React Router 7 |
| **Build** | Vite 7, with a small custom plugin for the blog |
| **Style** | Tailwind CSS 3, Space Grotesk and DM Mono |
| **Fun** | Matter.js, canvas-confetti, ZzFX, Rough Notation, NumberFlow |
| **Hosting** | Vercel, with Vercel Analytics and Microsoft Clarity |

<img src="./docs/readme/h3.svg" alt="Run it" />

```bash
git clone https://github.com/nishadkindre/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173). You need Node 24 or newer (`.nvmrc` pins 24.15.0).

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Serve the built site |
| `npm run lint` | Check the code with ESLint |
| `npm run format` | Format with Prettier |

<details>
<summary><b>Optional: the Visitor Pass sign-in</b></summary>

The Visitor Pass can email you when someone chooses to say they stopped by. It stays switched off until you add a [Web3Forms](https://web3forms.com) access key:

```bash
# .env.local
VITE_WEB3FORMS_KEY=your-access-key
```

</details>

<details>
<summary><b>Make it yours</b></summary>

| Change | Where |
|---|---|
| Links, skills, work history, projects | `src/utils/constants.js` |
| Hero, About, Contact and footer wording | `src/components/sections/`, `src/components/layout/Footer.jsx` |
| Resume | Put the PDF in `public/` and update its name in `Header.jsx` |
| Blog posts and blog page wording | `src/content/blogs/`, `src/content/blog-page.js` |
| Break Room wording, pass footer, stickers | `src/content/play.js`, `components/play/drawPass.js`, `StickerDesk.jsx` |
| Site address and link previews | `vite.config.js`, `index.html`, `public/sitemap.xml`, `public/robots.txt`, `public/manifest.json` |
| Analytics | Replace or remove the Microsoft Clarity ID in `index.html` |

The Clarity ID matters: leave it in and your visitors are recorded in my account. Please swap in your own name, words, photos and artwork too.

</details>

<details>
<summary><b>Deploying</b></summary>

The live site runs on [Vercel](https://vercel.com). `vercel.json` sends unknown addresses to `index.html` so React Router can handle them; any other static host needs the same rule.

</details>

<details>
<summary><b>Older looks</b></summary>

[Version 1](https://github.com/user-attachments/assets/9648c8e2-8da3-40d6-8e56-58ce03a820c9), the dark one, and [version 2](https://github.com/user-attachments/assets/934679a4-d4f9-4365-8af9-ac31506264bc), before the comic touches. The previous README is kept as [README-v1.md](README-v1.md).

</details>

## License and credits

The code is under the [MIT License](LICENSE.md).

- Design inspiration from [Brittany Chiang](https://brittanychiang.com)
- Built with [React](https://react.dev) and [Tailwind CSS](https://tailwindcss.com)
- Icons from [Heroicons](https://heroicons.com)

<div align="center">

[Email](mailto:nishadkindre@gmail.com) · [LinkedIn](https://linkedin.com/in/nishad-kindre) · [GitHub](https://github.com/nishadkindre) · [Live site](https://nishadkindre.vercel.app)

</div>
