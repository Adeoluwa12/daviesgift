import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { Publication, Service, Testimonial, SiteSettings } from '../models';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/gift-portfolio';

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  await Promise.all([
    Publication.deleteMany({}),
    Service.deleteMany({}),
    Testimonial.deleteMany({}),
    SiteSettings.deleteMany({}),
  ]);

  await Publication.insertMany([
    {
      title: 'Anthony Azekwoh Is Painting the Internet\'s New Favourite Wedding',
      excerpt: 'Anthony Azekwoh\'s fictional wedding portrait series has Nigerians debating, interpreting, and co-writing the story online.',
      publication: 'Pulse Nigeria',
      category: 'feature',
      tags: ['Art', 'Culture', 'Nigeria'],
      url: 'https://www.pulse.ng/story/anthony-azekwoh-wedding-painting-2025100919293496782',
      date: new Date('2025-10-10'),
      featured: true,
      order: 1,
    },
    {
      title: 'What Happens When a Dancehall Lyricist Leans Into Love? Ask Masicka',
      excerpt: 'Masicka opens up about vulnerability, Afrobeats influence, and the softer side of dancehall on his EP Her Name Is Love.',
      publication: 'Pulse Nigeria',
      category: 'feature',
      tags: ['Music', 'Dancehall', 'Afrobeats'],
      url: 'https://www.pulse.ng/story/masicka-her-name-is-love-lagos-interview-dancehall-evolution-2026020509463642979',
      date: new Date('2026-02-24'),
      featured: true,
      order: 2,
    },
    {
      title: 'Esiri Brothers Secure Canex Partnership and Global Neon Deal for \'Clarissa\'',
      excerpt: 'Africa-backed financing and a NEON acquisition mark a new chapter for the Esiri brothers\' Lagos reimagining of Mrs Dalloway.',
      publication: 'Pulse Nigeria',
      category: 'report',
      tags: ['Film', 'Nollywood', 'Finance'],
      url: 'https://www.pulse.ng/story/esiri-brothers-secure-canex-partnership-and-global-neon-deal-for-clarissa-2026022415213959277',
      date: new Date('2026-02-24'),
      featured: true,
      order: 3,
    },
    {
      title: 'Why Many Nigerian Books Are Sad…and Why That\'s Okay',
      excerpt: 'Nigerian literature isn\'t just sad; it\'s honest. An essay on why our stories lean toward struggle, and what that says about us.',
      publication: 'Pulse Nigeria',
      category: 'column',
      tags: ['Literature', 'Culture', 'Nigeria'],
      url: 'https://www.pulse.ng/story/why-nigerian-books-are-sad-2025100610304852368',
      date: new Date('2025-10-06'),
      featured: true,
      order: 4,
    },
    {
      title: 'The "Sunglasses" Challenge Has The Internet Talking About Being Thin',
      excerpt: 'TikTok\'s viral waist challenge signals a quiet return to thinness as the body positivity era fades from the feed.',
      publication: 'Pulse Nigeria',
      category: 'essay',
      tags: ['Culture', 'Social Media', 'Fashion'],
      url: 'https://www.pulse.ng/story/sunglasses-on-waist-tiktok-trend-2025103000283364795',
      date: new Date('2025-10-30'),
      featured: true,
      order: 5,
    },
    {
      title: 'Genevieve Nnaji joins BBC\'s Wahala in her first TV role since Ripples',
      excerpt: 'The Nollywood icon returns to television in a BBC drama adapted from Nikki May\'s novel, directed by Theresa Ikoko.',
      publication: 'Pulse Nigeria',
      category: 'article',
      tags: ['Film', 'Nollywood', 'Television'],
      url: 'https://www.pulse.ng/story/genevieve-nnaji-cast-bbc-series-wahala-2026051309553439332',
      date: new Date('2026-05-13'),
      featured: true,
      order: 6,
    },
    {
      title: 'The SHE Initiative',
      excerpt: 'Brand strategy and communications framework for The SHE Initiative.',
      publication: 'Brand Strategy',
      category: 'brand-strategy',
      tags: ['Brand Strategy', 'Communications'],
      url: 'https://drive.google.com/file/d/1OubhkF7R_mrvLqTauJMkBDj5C8Axox5J/view',
      date: new Date('2025-01-01'),
      featured: true,
      order: 7,
    },
  ]);

  await Service.insertMany([
    {
      title: 'Editorial Writing',
      description: 'Long-form articles, essays, and features that combine rigorous research with compelling narrative. Stories that stick.',
      icon: '✍️',
      features: ['Feature writing', 'Op-eds & columns', 'Essays & thought leadership', 'Ghostwriting'],
      order: 1,
    },
    {
      title: 'Content Strategy',
      description: 'A clear, data-informed roadmap for your brand\'s content - what to say, where to say it, and why it will work.',
      icon: '🗺️',
      features: ['Content audits & gap analysis', 'Editorial calendar development', 'SEO-driven content planning', 'Brand voice & tone guides'],
      order: 2,
    },
    {
      title: 'Brand Communications',
      description: 'Messaging that builds trust, shapes perception, and positions your brand exactly where it needs to be.',
      icon: '📡',
      features: ['Brand messaging frameworks', 'Crisis communications', 'Press releases & media kits'],
      order: 3,
    },
    {
      title: 'Journalism',
      description: 'Fact-first, human-centered reporting across business, technology, culture, and society.',
      icon: '📰',
      features: ['News reporting', 'Features & profiles', 'Interview-driven reporting', 'Culture & society coverage'],
      order: 4,
    },
  ]);

  await Testimonial.insertMany([
    {
      name: 'Hillary Essien',
      role: 'Former Editor-in-Chief',
      company: 'Pulse Nigeria',
      quote: 'Gift delivers well on the job. She approaches her research and writing with patience, asks questions when she needs to and rarely needs a whole lot of supervising',
      featured: true,
      order: 1,
    },
  ]);

  await SiteSettings.insertMany([
    { key: 'hero_tagline', value: 'Writer and strategist working across creative spaces and media.' },
    { key: 'hero_sub', value: 'Writer · Content Strategist · Reporter · Communications & Brand Architect' },
    { key: 'about_p1', value: 'Gift Davies is a writer and communications professional with a background in editorial and creative work. Over the past decade, she has worked across journalism, brand strategy, and PR, helping organisations and individuals determine what they want to say and how to convey it effectively.' },
    { key: 'about_p2', value: 'She has written for Nigerian and Western publications, worked with startups on content and communications, and supported institutions in shaping how they show up publicly. Her work tends to sit somewhere between the editorial and the strategic, which is usually where the more interesting problems are.' },
    { key: 'about_p3', value: 'Outside of work, she writes fiction and posts her thoughts on Medium.' },
    { key: 'years_experience', value: '10+' },
    { key: 'publications_count', value: '10+' },
    { key: 'brands_count', value: '10+' },
    { key: 'email', value: 'giftdaviiiis@gmail.com' },
    { key: 'linkedin', value: 'https://linkedin.com/in/giftdavies' },
    { key: 'twitter', value: 'https://twitter.com/giftdavies' },
    { key: 'instagram', value: 'https://instagram.com/giftdavies' },
    { key: 'location', value: 'Lagos, Nigeria · Available Worldwide' },
  ]);

  console.log('✅ Seed complete');
  await mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
