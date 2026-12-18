# Portfolio: Guru Prasad M

Next.js 14 + Tailwind CSS. Dark, formal theme.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Edit your content
Everything lives in `data/site.ts`:
- `site`: name, role, GitHub, LinkedIn, email, resume (leave "" to hide)
- `projects`: add objects; put images in `public/projects/`
- `certificates`: add objects; put images in `public/certificates/`
- `achievements`: add entries

Resume: save your PDF as `public/resume.pdf` and set `resume: "/resume.pdf"`.

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose Add New, then Project, and import the repository.
3. Keep the defaults (Framework: Next.js) and press Deploy.

Every later `git push` redeploys automatically.
