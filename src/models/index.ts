import mongoose, { Document, Schema } from 'mongoose';

// ─── Publication ───────────────────────────────────────────────────────────────
export interface IPublication extends Document {
  title: string;
  excerpt: string;
  publication: string; // where it was published e.g. "The Guardian", "Forbes"
  publicationLogo?: string;
  category: 'article' | 'essay' | 'report' | 'feature' | 'column' | 'brand-strategy';
  tags: string[];
  url: string;
  coverImage?: string;
  date: Date;
  featured: boolean;
  order: number;
}

const PublicationSchema = new Schema<IPublication>({
  title: { type: String, required: true },
  excerpt: { type: String, required: true },
  publication: { type: String, required: true },
  publicationLogo: { type: String },
  category: { type: String, enum: ['article', 'essay', 'report', 'feature', 'column', 'brand-strategy'], required: true },
  tags: [{ type: String }],
  url: { type: String, required: true },
  coverImage: { type: String },
  date: { type: Date, required: true },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, { timestamps: true });

// ─── Service ───────────────────────────────────────────────────────────────────
export interface IService extends Document {
  title: string;
  description: string;
  icon: string;
  features: string[];
  order: number;
}

const ServiceSchema = new Schema<IService>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true },
  features: [{ type: String }],
  order: { type: Number, default: 0 },
}, { timestamps: true });

// ─── Testimonial ───────────────────────────────────────────────────────────────
export interface ITestimonial extends Document {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar?: string;
  featured: boolean;
  order: number;
}

const TestimonialSchema = new Schema<ITestimonial>({
  name: { type: String, required: true },
  role: { type: String, required: true },
  company: { type: String, required: true },
  quote: { type: String, required: true },
  avatar: { type: String },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, { timestamps: true });

// ─── Contact Message ───────────────────────────────────────────────────────────
export interface IContact extends Document {
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

const ContactSchema = new Schema<IContact>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
}, { timestamps: true });

// ─── Site Settings ─────────────────────────────────────────────────────────────
export interface ISiteSettings extends Document {
  key: string;
  value: string;
}

const SiteSettingsSchema = new Schema<ISiteSettings>({
  key: { type: String, required: true, unique: true },
  value: { type: String, required: true },
});

export const Publication = mongoose.model<IPublication>('Publication', PublicationSchema);
export const Service = mongoose.model<IService>('Service', ServiceSchema);
export const Testimonial = mongoose.model<ITestimonial>('Testimonial', TestimonialSchema);
export const Contact = mongoose.model<IContact>('Contact', ContactSchema);
export const SiteSettings = mongoose.model<ISiteSettings>('SiteSettings', SiteSettingsSchema);
