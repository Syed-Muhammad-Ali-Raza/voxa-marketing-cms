export type Role = 'ADMIN' | 'EDITOR';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export interface Blog {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  image: string | null;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string | null;
  order: number;
}

export interface PricingPlan {
  id: number;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string | null;
  rating: number;
}

export interface Faq {
  id: number;
  question: string;
  answer: string;
  order: number;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  company: string | null;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface DashboardStats {
  blogs: number;
  features: number;
  pricing: number;
  testimonials: number;
  faqs: number;
  messages: number;
  unread: number;
}

export type FieldType = 'text' | 'textarea' | 'lines' | 'number' | 'checkbox';

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  rows?: number;
}

export interface ResourceColumn {
  key: string;
  label: string;
}

export interface ResourceConfig {
  label: string;
  singular: string;
  apiPath: string;
  columns: ResourceColumn[];
  fields: FieldConfig[];
}

export type ResourceRecord = Record<string, unknown> & { id: number };