import { Router, Request, Response } from 'express';
import { Publication, Service, Testimonial, SiteSettings, Contact } from '../models';
import { sendContactEmail } from '../utils/mailer';
import path from 'path';
import fs from 'fs';

const router = Router();

// Helper: get all site settings as key-value object
async function getSettings(): Promise<Record<string, string>> {
  const settings = await SiteSettings.find({});
  return settings.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {} as Record<string, string>);
}

// ── HOME ──────────────────────────────────────────────────────────────────────
router.get('/', async (req: Request, res: Response) => {
  try {
    const [featuredPubs, testimonials, settings] = await Promise.all([
      Publication.find({ featured: true }).sort({ order: 1 }).limit(7),
      Testimonial.find({ featured: true }).sort({ order: 1 }),
      getSettings(),
    ]);
    res.render('pages/home', { featuredPubs, testimonials, settings, page: 'home' });
  } catch (err) {
    console.error(err);
    res.status(500).render('pages/error', { message: 'Something went wrong.' });
  }
});

// ── ABOUT ─────────────────────────────────────────────────────────────────────
router.get('/about', async (req: Request, res: Response) => {
  try {
    const settings = await getSettings();
    res.render('pages/about', { settings, page: 'about' });
  } catch (err) {
    res.status(500).render('pages/error', { message: 'Something went wrong.' });
  }
});

// ── PUBLICATIONS ──────────────────────────────────────────────────────────────
router.get('/publications', async (req: Request, res: Response) => {
  try {
    const { category, tag } = req.query;
    const filter: Record<string, unknown> = {};
    if (category) filter.category = category;
    if (tag) filter.tags = tag;

    const [publications, settings] = await Promise.all([
      Publication.find(filter).sort({ date: -1 }),
      getSettings(),
    ]);

    const categories = ['article', 'essay', 'report', 'feature', 'column', 'brand-strategy'];
    const allTags = [...new Set(publications.flatMap(p => p.tags))].sort();

    res.render('pages/publications', {
      publications, settings, page: 'publications',
      categories, allTags,
      activeCategory: category || '',
      activeTag: tag || '',
    });
  } catch (err) {
    res.status(500).render('pages/error', { message: 'Something went wrong.' });
  }
});

// ── SERVICES ──────────────────────────────────────────────────────────────────
router.get('/services', async (req: Request, res: Response) => {
  try {
    const [services, settings] = await Promise.all([
      Service.find({}).sort({ order: 1 }),
      getSettings(),
    ]);
    res.render('pages/services', { services, settings, page: 'services' });
  } catch (err) {
    res.status(500).render('pages/error', { message: 'Something went wrong.' });
  }
});

// ── CONTACT ───────────────────────────────────────────────────────────────────
router.get('/contact', async (req: Request, res: Response) => {
  const settings = await getSettings();
  res.render('pages/contact', { settings, page: 'contact', success: false, error: null });
});

router.post('/contact', async (req: Request, res: Response) => {
  const settings = await getSettings();
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.render('pages/contact', {
      settings, page: 'contact', success: false,
      error: 'All fields are required.',
    });
  }

  try {
    await Contact.create({ name, email, subject, message });
    await sendContactEmail({ name, email, subject, message });
    return res.render('pages/contact', { settings, page: 'contact', success: true, error: null });
  } catch (err) {
    console.error(err);
    return res.render('pages/contact', {
      settings, page: 'contact', success: false,
      error: 'Message could not be sent. Please try again or email directly.',
    });
  }
});

// ── RESUME DOWNLOAD ───────────────────────────────────────────────────────────
router.get('/resume', (req: Request, res: Response) => {
  const resumePath = path.join(__dirname, '../../public/resume.pdf');
  if (fs.existsSync(resumePath)) {
    res.download(resumePath, 'Gift_Davies_Resume.pdf');
  } else {
    res.status(404).send('Resume not available. Please check back later.');
  }
});

export default router;
