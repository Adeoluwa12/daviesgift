# Gift Davies — Portfolio

A production-ready portfolio for **Gift Davies** — Writer, Content Strategist, Reporter, and Communications & Brand Architect.

Built with **Express.js + EJS + MongoDB + TypeScript + Nodemailer**.

---

## Stack

| Layer | Tech |
|-------|------|
| Server | Express.js (TypeScript) |
| Templates | EJS |
| Database | MongoDB + Mongoose |
| Email | Nodemailer (Gmail) |
| Styles | Vanilla CSS (Beige & Deep Navy) |
| Fonts | Playfair Display, Cormorant Garamond, DM Sans |

---

## Project Structure

```
gift-portfolio/
├── src/
│   ├── index.ts              # App entry point
│   ├── routes/
│   │   └── index.ts          # All page routes
│   ├── models/
│   │   └── index.ts          # Mongoose models
│   └── utils/
│       ├── mailer.ts         # Nodemailer setup
│       └── seed.ts           # DB seeder
├── views/
│   ├── partials/
│   │   ├── header.ejs        # Nav + <head>
│   │   └── footer.ejs        # Footer + scripts
│   └── pages/
│       ├── home.ejs
│       ├── about.ejs
│       ├── publications.ejs
│       ├── services.ejs
│       ├── contact.ejs
│       └── error.ejs
├── public/
│   ├── css/main.css
│   ├── js/main.js
│   ├── babe.jpg              # ← ADD THIS (Gift's photo)
│   └── resume.pdf            # ← ADD THIS (her resume)
├── .env.example
├── package.json
└── tsconfig.json
```

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env`:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/gift-portfolio
SESSION_SECRET=change-this-to-something-long-and-random
NODEMAILER_EMAIL=your-gmail@gmail.com
NODEMAILER_PASSWORD=your-gmail-app-password
CONTACT_RECIPIENT=giftdavies@email.com
```

> **Gmail App Password**: Go to Google Account → Security → 2-Step Verification → App Passwords. Generate one for "Mail".

### 3. Add assets

Place these files in `/public/`:
- `babe.jpg` — Gift's portrait photo
- `resume.pdf` — Her downloadable resume (named anything, served as `Gift_Davies_Resume.pdf`)

### 4. Seed the database

```bash
npm run seed
```

This populates:
- 6 sample publications (across TechCabal, Zikoko, Marketing Week, etc.)
- 4 services (Writing, Content Strategy, Brand Comms, Journalism)
- 4 testimonials
- All site settings (bio, stats, social links, etc.)

### 5. Run in development

```bash
npm run dev
```

Visit `http://localhost:3000`

### 6. Build for production

```bash
npm run build
npm start
```

---

## Pages

| Route | Page |
|-------|------|
| `/` | Home — hero, featured work, testimonials |
| `/about` | About — bio, expertise, values |
| `/publications` | All publications with category/tag filters |
| `/services` | Services + process breakdown |
| `/contact` | Contact form (saves to DB + sends emails) |
| `/resume` | Downloads `public/resume.pdf` |

---

## Customising Content

### Update bio / stats / links
Edit site settings in the DB directly, or re-run seed after modifying `src/utils/seed.ts`.

### Add a publication
```ts
await Publication.create({
  title: 'Your Article Title',
  excerpt: 'Short summary...',
  publication: 'Publication Name',
  category: 'feature', // article | essay | report | feature | column
  tags: ['Tag1', 'Tag2'],
  url: 'https://link-to-article.com',
  date: new Date('2025-01-15'),
  featured: true, // shows on homepage
  order: 1,
});
```

### Add a testimonial
```ts
await Testimonial.create({
  name: 'Jane Doe',
  role: 'Editor',
  company: 'Some Publication',
  quote: 'Gift is exceptional...',
  featured: true,
  order: 1,
});
```

---

## Email Flow

When someone submits the contact form:
1. Message is saved to MongoDB (`Contact` collection)
2. Notification email is sent to Gift's inbox
3. Auto-reply is sent to the sender

---

## Design

- **Colors**: Deep Navy (`#0d2240`) + Warm Beige (`#f5f0e8`) + Gold accents (`#c9a96e`)
- **Typography**: Playfair Display (headings) · Cormorant Garamond (body) · DM Sans (UI)
- **Aesthetic**: Editorial luxury — think *The Atlantic* meets *Kinfolk*
- Fully responsive (mobile nav, fluid layouts)
- Scroll-triggered fade-in animations
- Animated marquee ticker

---

## Deployment

Works on any Node.js host:
- **Railway** — connect repo, set env vars, deploy
- **Render** — same
- **DigitalOcean App Platform** — same
- **VPS** — `npm run build && npm start`, use PM2 + Nginx

Make sure MongoDB is accessible (MongoDB Atlas recommended for production).
