import type { ResourceConfig } from '../types';

export const resourceConfigs: Record<string, ResourceConfig> = {
  blogs: {
    label: 'Blog Posts',
    singular: 'Blog Post',
    apiPath: 'blogs',
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'title', label: 'Title' },
      { key: 'published', label: 'Status' },
    ],
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'slug', label: 'Slug', type: 'text', placeholder: 'Auto-generated from title' },
      { name: 'description', label: 'Description', type: 'textarea', rows: 3, required: true },
      { name: 'content', label: 'Content', type: 'textarea', rows: 8, required: true },
      { name: 'image', label: 'Image URL', type: 'text', placeholder: 'https://…' },
      { name: 'published', label: 'Published', type: 'checkbox' },
    ],
  },
  features: {
    label: 'Features',
    singular: 'Feature',
    apiPath: 'features',
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'order', label: 'Order' },
    ],
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'textarea', rows: 3, required: true },
      { name: 'icon', label: 'Icon', type: 'text', placeholder: 'e.g. BarChart3' },
      { name: 'order', label: 'Order', type: 'number' },
    ],
  },
  pricing: {
    label: 'Pricing Plans',
    singular: 'Plan',
    apiPath: 'pricing',
    columns: [
      { key: 'name', label: 'Plan' },
      { key: 'price', label: 'Price' },
      { key: 'popular', label: 'Popular' },
    ],
    fields: [
      { name: 'name', label: 'Plan name', type: 'text', required: true },
      { name: 'price', label: 'Price (USD)', type: 'number', required: true },
      { name: 'period', label: 'Billing period', type: 'text', placeholder: 'month' },
      { name: 'description', label: 'Description', type: 'textarea', rows: 2 },
      { name: 'features', label: 'Features (one per line)', type: 'lines', rows: 6 },
      { name: 'popular', label: 'Popular plan', type: 'checkbox' },
    ],
  },
  testimonials: {
    label: 'Testimonials',
    singular: 'Testimonial',
    apiPath: 'testimonials',
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'company', label: 'Company' },
      { key: 'rating', label: 'Rating' },
    ],
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'role', label: 'Role', type: 'text', required: true },
      { name: 'company', label: 'Company', type: 'text', required: true },
      { name: 'quote', label: 'Quote', type: 'textarea', rows: 4, required: true },
      { name: 'avatar', label: 'Avatar URL', type: 'text', placeholder: 'https://…' },
      { name: 'rating', label: 'Rating (1–5)', type: 'number' },
    ],
  },
  faqs: {
    label: 'FAQs',
    singular: 'FAQ',
    apiPath: 'faqs',
    columns: [
      { key: 'question', label: 'Question' },
      { key: 'order', label: 'Order' },
    ],
    fields: [
      { name: 'question', label: 'Question', type: 'text', required: true },
      { name: 'answer', label: 'Answer', type: 'textarea', rows: 4, required: true },
      { name: 'order', label: 'Order', type: 'number' },
    ],
  },
};