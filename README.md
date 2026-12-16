# Backend Developer Portfolio

A responsive, dark-theme developer portfolio built with React, Vite and Tailwind CSS.

## 1. Run locally

Install Node.js (LTS), then open this folder in a terminal:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## 2. Customize before publishing

Open `src/App.jsx` and update the `profile` object near the top:

- `name`
- `email`
- `linkedin`
- `github`
- `resume`

Replace the generic recent-employer label and period in the `experience` array with the exact public details you want to share. Add your full, verified dates and job title.

Review the skills list. Remove any technology you have not used or cannot confidently discuss. In particular, Spring Boot is marked with an asterisk in the code as a reminder to verify it before publishing.

The homepage resume button expects a PDF at `public/resume.pdf`. Copy your latest PDF resume there. If you do not want to publish a resume PDF, remove that button or point it to another public document.

Review every project description and metric. The portfolio uses details from your supplied resume draft; publish only claims you can substantiate and are allowed to disclose. Do not include employer-confidential code, customer names, credentials, private architecture diagrams or proprietary information.

## 3. Build for production

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`.

## 4. Free hosting with Vercel

1. Create a GitHub repository and push this project.
2. Sign in to Vercel using GitHub.
3. Choose **Add New → Project** and import the repository.
4. Framework preset: **Vite**.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Select **Deploy**.

You can also deploy the same Vite project to Netlify or GitHub Pages. Vercel's free/Hobby plan is suitable for many personal portfolio projects; check its current terms and usage limits before publishing.

## 5. Suggested next improvements

- Add a real project architecture diagram that contains no confidential information.
- Link to public GitHub repositories or sanitized code samples.
- Add a contact form only if you connect it to a real form service or backend.
- Add a custom domain later if desired.

## Content notes

The first recent-employer entry is intentionally labeled `Product Engineering · SaaS Platform` because the exact title and dates were not available in the resume details used to draft this site. Update it before publishing.
# developer-portfolio
