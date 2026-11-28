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

export interface ContactAnalysis {
  intent: 'sales' | 'support' | 'general';
  urgency: 'low' | 'medium' | 'high';
  suggestedReply: string;
  source: 'generated' | 'rules';
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  company: string | null;
  message: string;
  read: boolean;
  createdAt: string;
  analysis?: ContactAnalysis;
}

export interface BlogIdeas {
  description: string;
  slug: string;
  slugs: string[];
  tags: string[];
  summary: string;
  source: 'generated' | 'rules';
}

export interface AiStatus {
  enabled: boolean;
  llmEnabled: boolean;
  model: string;
  chunks: number;
  lastIndexedAt: string | null;
}

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  message: string;
  history?: ChatTurn[];
}

export interface ChatSource {
  title: string;
  url: string;
  source: string;
  score: number;
}

export interface ChatResponse {
  answer: string;
  mode: 'generated' | 'retrieval';
  sources: ChatSource[];
}

export interface ReindexResponse {
  ok: boolean;
  chunks: number;
}

export interface LlmModelInfo {
  id: string;
  name: string;
  context: number;
  free: boolean;
}

export interface LlmModelsResponse {
  current: string;
  enabled: boolean;
  models: LlmModelInfo[];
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