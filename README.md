# Lin Lae Moe Htet — Personal Profile & Credentials Website

A modern personal portfolio and verified credentials hub built for **Lin Lae Moe Htet**, featuring direct GitHub access, academic score breakdowns, an inline PDF certificate viewer, future HealthTech ambitions, community volunteering highlights, and direct email contact.

---

## Overview (Project ဘာပြဿနာကို ဖြေရှင်းလဲ)

Sharing academic achievements, verified test scores, certificates, and personal activities across university applications or engineering opportunities often means sending scattered PDFs, broken links, or separate social profiles. Furthermore, standard browser `<iframe>` PDF embeds are frequently blocked by Chrome inside hosted preview frames.

This application solves these problems by providing:
- **A Single Verified Profile Hub**: Combines personal identity, **GED® Official Transcript & Diploma** subject scores, **Duolingo English Test (115 / CEFR B2)**, **ASEAN Data Science Explorers 2024**, and **Saylor University CS105: Introduction to Python** in one structured interface.
- **Direct Social & Contact Reach**: Connects visitors directly to [`github.com/linLaeMoeHtet`](https://github.com/linLaeMoeHtet) and opens direct email communication (`linlaemoehtet@gmail.com`) without unnecessary intermediaries.
- **Zero-Block Inline PDF Certificate Viewer**: Powered by **PDF.js (`pdfjs-dist`)** canvas rendering so official transcripts, diplomas, and certificates open smoothly in-app across desktop, mobile, and iframe environments with zoom and download support.
- **Future Vision & Community Story**: Highlights future goals in healthcare technology (**Diagnostic X-Ray Imaging Systems** & **Health-Tracking Smartwatches**) alongside real photos of earthquake relief volunteering, orphanage donations, Girl Scouts, cooking, and swimming.

---

## Tech Stack (သုံးထားသော နည်းပညာများ)

- **Frontend Framework**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool & Dev Server**: [Vite 8](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) with Light & Dark mode support
- **PDF Canvas Rendering**: [PDF.js (`pdfjs-dist`)](https://mozilla.github.io/pdf.js/) with bundled standard fonts (`/public/pdfjs/standard_fonts/`)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## App Screenshots

### 1. Profile Hero, Credential Summary & Direct GitHub Link
![Profile Hero and GitHub Section](docs/screenshots/hero-github.jpg)

### 2. Education & Official GED® Score Breakdown
![Education and Official Credentials](docs/screenshots/education-credentials.jpg)

### 3. Future Vision in HealthTech, Python Certificate & Volunteering
![Future Vision, Skills, and Volunteering](docs/screenshots/future-vision-skills.jpg)

---

## Running Locally (ကိုယ့်စက်ထဲမှာ Run နည်း)

### 1. Prerequisites
- **Node.js** `v20+` (recommended `v22`)
- **npm** `v10+`

### 2. Clone the Repository
```bash
git clone https://github.com/linLaeMoeHtet/Personal-Website-.git
cd Personal-Website-
```

### 3. Install Dependencies
```bash
npm install
```
> Note: The repository includes `.npmrc` with `legacy-peer-deps=true` for clean installation across local machines and Vercel deployments.

### 4. Environment Variables (`.env` Setup)
Copy the example environment file to create your local `.env`:
```bash
cp .env.example .env
```

Update `.env` with your local configuration if needed:
```env
# Optional: Required only if extending with Gemini server-side features
GEMINI_API_KEY="MY_GEMINI_API_KEY"

# Local or deployed application URL
APP_URL="http://localhost:3000"
```

### 5. Start the Development Server
```bash
npm run dev
```
Open your browser and visit **[http://localhost:3000](http://localhost:3000)**.

### 6. Build & Type Check for Production
```bash
npm run lint     # TypeScript type check (tsc --noEmit)
npm run build    # Builds production bundle into dist/
npm run preview  # Preview the production build locally
```

---

## Project Structure

```text
├── docs/screenshots/        # README screenshots
├── public/
│   ├── assets/              # Profile photo, official PDF certificates, and volunteering photos
│   └── pdfjs/               # Standard PDF fonts for accurate PDF.js canvas rendering
├── src/
│   ├── components/          # Header, ContactSection, PdfViewerModal, ShareModal, SocialCard, etc.
│   ├── data/                # Profile, scores, certificates, future vision, and interests data
│   ├── types/               # TypeScript interfaces
│   ├── App.tsx              # Main application layout
│   └── index.css            # Tailwind CSS v4 & typography setup
├── .env.example             # Environment variables template
├── package.json
└── vite.config.ts
```

---

## Contact

- **Email**: [linlaemoehtet@gmail.com](mailto:linlaemoehtet@gmail.com)
- **GitHub**: [https://github.com/linLaeMoeHtet](https://github.com/linLaeMoeHtet)
