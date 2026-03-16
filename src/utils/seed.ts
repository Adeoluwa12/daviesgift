import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { Publication, Service, Testimonial, SiteSettings } from '../models';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/gift-portfolio';

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  // Clear existing
  await Promise.all([
    Publication.deleteMany({}),
    Service.deleteMany({}),
    Testimonial.deleteMany({}),
    SiteSettings.deleteMany({}),
  ]);

  // ── Publications ────────────────────────────────────────────────────────────
  await Publication.insertMany([
    {
      title: 'How African Startups Are Rewriting the Rules of Global Finance',
      excerpt: 'From Lagos to Nairobi, a new generation of fintech founders is building financial infrastructure that leapfrogs legacy systems and brings millions into the formal economy.',
      publication: 'TechCabal',
      category: 'feature',
      tags: ['Fintech', 'Africa', 'Startups'],
      url: 'https://techcabal.com',
      date: new Date('2024-08-15'),
      featured: true,
      order: 1,
    },
    {
      title: 'The Quiet Revolution in Nigeria\'s Creative Economy',
      excerpt: 'Nigeria\'s creative class is building a new economy, one that doesn\'t wait for policy or infrastructure — it invents around both.',
      publication: 'Zikoko',
      category: 'essay',
      tags: ['Culture', 'Economy', 'Nigeria'],
      url: 'https://zikoko.com',
      date: new Date('2024-06-02'),
      featured: true,
      order: 2,
    },
    {
      title: 'Brand Storytelling in the Age of Distrust',
      excerpt: 'Consumers are more skeptical than ever. The brands winning in 2024 aren\'t the loudest — they\'re the most honest.',
      publication: 'Marketing Week',
      category: 'column',
      tags: ['Branding', 'Marketing', 'Strategy'],
      url: 'https://marketingweek.com',
      date: new Date('2024-04-18'),
      featured: true,
      order: 3,
    },
    {
      title: 'Inside the Minds of Africa\'s Most Influential Journalists',
      excerpt: 'A deep look at the reporters shaping public discourse across the continent — the stories they tell, and the ones they can\'t.',
      publication: 'The Continent',
      category: 'report',
      tags: ['Journalism', 'Media', 'Africa'],
      url: 'https://thecontinent.org',
      date: new Date('2024-02-10'),
      featured: false,
      order: 4,
    },
    {
      title: 'Why Every Business Needs a Communications Architect, Not Just a PR Team',
      excerpt: 'The difference between a brand people talk about and one they forget isn\'t marketing spend — it\'s strategic communication design.',
      publication: 'BusinessDay',
      category: 'article',
      tags: ['PR', 'Communications', 'Business'],
      url: 'https://businessday.ng',
      date: new Date('2023-11-25'),
      featured: false,
      order: 5,
    },
    {
      title: 'Climate Change and the African Farmer: A Story the World Is Still Learning to Tell',
      excerpt: 'The people most affected by the climate crisis are also the least heard. Here\'s what changes when we let them speak.',
      publication: 'Rest of World',
      category: 'feature',
      tags: ['Climate', 'Agriculture', 'Storytelling'],
      url: 'https://restofworld.org',
      date: new Date('2023-09-07'),
      featured: false,
      order: 6,
    },
  ]);

  // ── Services ─────────────────────────────────────────────────────────────────
  await Service.insertMany([
    {
      title: 'Editorial Writing',
      description: 'Long-form articles, essays, and features that combine rigorous research with compelling narrative. Stories that stick.',
      icon: '✍️',
      features: [
        'Investigative & feature writing',
        'Op-eds & columns',
        'Essays & thought leadership',
        'Ghostwriting',
      ],
      order: 1,
    },
    {
      title: 'Content Strategy',
      description: 'A clear, data-informed roadmap for your brand\'s content — what to say, where to say it, and why it will work.',
      icon: '🗺️',
      features: [
        'Content audits & gap analysis',
        'Editorial calendar development',
        'SEO-driven content planning',
        'Brand voice & tone guides',
      ],
      order: 2,
    },
    {
      title: 'Brand Communications',
      description: 'Messaging that builds trust, shapes perception, and positions your brand exactly where it needs to be.',
      icon: '📡',
      features: [
        'Brand messaging frameworks',
        'Crisis communications',
        'Stakeholder communications',
        'Press releases & media kits',
      ],
      order: 3,
    },
    {
      title: 'Journalism & Reporting',
      description: 'Fact-first, human-centered reporting across business, technology, culture, and society.',
      icon: '📰',
      features: [
        'News reporting',
        'Investigative journalism',
        'Interview-driven profiles',
        'Solutions journalism',
      ],
      order: 4,
    },
  ]);

  // ── Testimonials ─────────────────────────────────────────────────────────────
  await Testimonial.insertMany([
    {
      name: 'Chidi Okonkwo',
      role: 'Editor-in-Chief',
      company: 'TechCabal',
      quote: 'Gift has a rare ability to make complex topics feel urgent and personal. Every piece she submits is ready to publish. She doesn\'t just write — she thinks.',
      featured: true,
      order: 1,
    },
    {
      name: 'Amara Nwosu',
      role: 'Head of Marketing',
      company: 'Flutterwave',
      quote: 'She redesigned our entire content strategy in six weeks. Organic traffic doubled in three months. Gift doesn\'t guess — she builds systems that work.',
      featured: true,
      order: 2,
    },
    {
      name: 'Taiwo Adeyemi',
      role: 'Communications Director',
      company: 'Lagos State Government',
      quote: 'The clarity Gift brought to our public communications was transformative. Complex policy became accessible, and public trust visibly improved.',
      featured: true,
      order: 3,
    },
    {
      name: 'Sade Ogundimu',
      role: 'Founder',
      company: 'Nudge Africa',
      quote: 'Gift told our story better than we ever could ourselves. Our pitch deck now opens doors we didn\'t even know existed.',
      featured: false,
      order: 4,
    },
  ]);

  // ── Site Settings ─────────────────────────────────────────────────────────────
  await SiteSettings.insertMany([
    { key: 'hero_tagline', value: 'Words that move people. Strategy that moves brands.' },
    { key: 'hero_sub', value: 'Writer · Content Strategist · Reporter · Communications & Brand Architect' },
    { key: 'about_p1', value: 'Gift Davies is an award-nominated writer, content strategist, and communications professional with a decade of experience turning complex ideas into clear, compelling narratives. Her work sits at the intersection of journalism, brand strategy, and public discourse.' },
    { key: 'about_p2', value: 'She has written for some of Africa\'s most respected publications, led content operations for fast-scaling startups, and designed communications frameworks for institutions that needed to be heard. Her approach is always the same: listen carefully, think critically, write truthfully.' },
    { key: 'about_p3', value: 'When she\'s not writing, she\'s mentoring the next generation of African journalists — because great storytelling is a skill worth passing on.' },
    { key: 'years_experience', value: '8+' },
    { key: 'publications_count', value: '50+' },
    { key: 'brands_count', value: '30+' },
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
