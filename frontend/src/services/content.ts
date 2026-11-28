import type {
  AiStatus,
  Blog,
  BlogIdeas,
  ChatRequest,
  ChatResponse,
  ContactMessage,
  DashboardStats,
  Faq,
  Feature,
  LlmModelsResponse,
  PricingPlan,
  ReindexResponse,
  Testimonial,
  User,
} from '../types';
import { api } from '../lib/api';

/** Public marketing-site API. */
export const contentApi = {
  blogs: () => api.get<Blog[]>('/blogs').then((r) => r.data),
  blog: (slug: string) => api.get<Blog>(`/blogs/${slug}`).then((r) => r.data),
  features: () => api.get<Feature[]>('/features').then((r) => r.data),
  pricing: () => api.get<PricingPlan[]>('/pricing').then((r) => r.data),
  testimonials: () => api.get<Testimonial[]>('/testimonials').then((r) => r.data),
  faqs: () => api.get<Faq[]>('/faqs').then((r) => r.data),
  contact: (payload: { name: string; email: string; company?: string; message: string }) =>
    api.post('/contact', payload).then((r) => r.data),
  chat: ({ message, history = [] }: ChatRequest) =>
    api.post<ChatResponse>('/chat', { message, history }).then((r) => r.data),
  login: (payload: { email: string; password: string }) =>
    api.post<{ token: string; user: User }>('/auth/login', payload).then((r) => r.data),
};

/** Authenticated admin CMS API. `path` is a resource name like "features" or "blogs". */
export const adminApi = {
  stats: () => api.get<DashboardStats>('/admin/stats').then((r) => r.data),
  aiStatus: () => api.get<AiStatus>('/admin/ai/status').then((r) => r.data),
  reindex: () => api.post<ReindexResponse>('/admin/reindex').then((r) => r.data),
  generateBlogIdeas: (draft: { title: string; description: string; content: string }) =>
    api.post<BlogIdeas>('/admin/ai/blog-ideas', draft).then((r) => r.data),
  getBlogIdeas: (id: number) =>
    api.get<{ ideas: BlogIdeas | null }>(`/admin/ai/blog/${id}`).then((r) => r.data.ideas),
  generateSavedBlogIdeas: (id: number) =>
    api.post<BlogIdeas>(`/admin/ai/blog/${id}`).then((r) => r.data),
  saveBlogIdeas: (id: number, ideas: BlogIdeas) =>
    api.patch<BlogIdeas>(`/admin/ai/blog/${id}`, ideas).then((r) => r.data),
  llmModels: () => api.get<LlmModelsResponse>('/admin/llm/models').then((r) => r.data),
  setLlmModel: (model: string) => api.post('/admin/llm/model', { model }).then((r) => r.data),
  list: <T>(path: string) => api.get<T[]>(`/admin/${path}`).then((r) => r.data),
  create: (path: string, data: Record<string, unknown>) =>
    api.post(`/admin/${path}`, data).then((r) => r.data),
  update: (path: string, id: number, data: Record<string, unknown>) =>
    api.patch(`/admin/${path}/${id}`, data).then((r) => r.data),
  remove: (path: string, id: number) => api.delete(`/admin/${path}/${id}`),
  messages: () => api.get<ContactMessage[]>('/admin/messages').then((r) => r.data),
  toggleMessage: (id: number, read: boolean) =>
    api.patch(`/admin/messages/${id}`, { read }).then((r) => r.data),
  deleteMessage: (id: number) => api.delete(`/admin/messages/${id}`),
};