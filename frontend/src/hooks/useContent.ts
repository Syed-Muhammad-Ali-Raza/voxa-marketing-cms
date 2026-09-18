import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { ResourceRecord } from '../types';
import { adminApi, contentApi } from '../services/content';

const keys = {
  blogs: ['blogs'] as const,
  blog: (slug: string) => ['blogs', slug] as const,
  features: ['features'] as const,
  pricing: ['pricing'] as const,
  testimonials: ['testimonials'] as const,
  faqs: ['faqs'] as const,
  stats: ['stats'] as const,
  resource: (path: string) => ['admin', path] as const,
  messages: ['messages'] as const,
};

/** Public marketing content */
export const useBlogs = () => useQuery({ queryKey: keys.blogs, queryFn: contentApi.blogs });
export const useBlog = (slug: string) =>
  useQuery({ queryKey: keys.blog(slug), queryFn: () => contentApi.blog(slug), enabled: Boolean(slug) });
export const useFeatures = () => useQuery({ queryKey: keys.features, queryFn: contentApi.features });
export const usePricing = () => useQuery({ queryKey: keys.pricing, queryFn: contentApi.pricing });
export const useTestimonials = () =>
  useQuery({ queryKey: keys.testimonials, queryFn: contentApi.testimonials });
export const useFaqs = () => useQuery({ queryKey: keys.faqs, queryFn: contentApi.faqs });

export const useContactMutation = () =>
  useMutation({
    mutationFn: (payload: Parameters<typeof contentApi.contact>[0]) => contentApi.contact(payload),
  });

export const useChatMutation = () =>
  useMutation({ mutationFn: (message: string) => contentApi.chat(message) });

export const useReindexMutation = () =>
  useMutation({ mutationFn: () => adminApi.reindex() });

export const useLlmModels = () =>
  useQuery({ queryKey: ['llm-models'] as const, queryFn: adminApi.llmModels });

export const useSetLlmModel = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (model: string) => adminApi.setLlmModel(model),
    onSuccess: (result) => {
      queryClient.setQueryData(['llm-models'], (old: unknown) => {
        if (old && typeof old === 'object' && 'current' in old) return { ...old, current: result.current };
        return old;
      });
    },
  });
};

/** Admin CMS */
export const useStats = () => useQuery({ queryKey: keys.stats, queryFn: adminApi.stats });

export const useResourceList = <T>(path: string) =>
  useQuery({ queryKey: keys.resource(path), queryFn: () => adminApi.list<T>(path) });

export const useResourceMutations = (path: string) => {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: keys.resource(path) });

  return {
    create: useMutation({
      mutationFn: (data: Record<string, unknown>) => adminApi.create(path, data),
      onSuccess: invalidate,
    }),
    update: useMutation({
      mutationFn: ({ id, data }: { id: number; data: Record<string, unknown> }) =>
        adminApi.update(path, id, data),
      onSuccess: invalidate,
    }),
    remove: useMutation({
      mutationFn: (id: number) => adminApi.remove(path, id),
      onSuccess: invalidate,
    }),
  };
};

export const useMessages = () => useQuery({ queryKey: keys.messages, queryFn: adminApi.messages });

export const useMessageMutations = () => {
  const queryClient = useQueryClient();
  const invalidate = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: keys.messages }),
      queryClient.invalidateQueries({ queryKey: keys.stats }),
    ]);

  return {
    toggle: useMutation({
      mutationFn: ({ id, read }: { id: number; read: boolean }) => adminApi.toggleMessage(id, read),
      onSuccess: invalidate,
    }),
    remove: useMutation({
      mutationFn: (id: number) => adminApi.deleteMessage(id),
      onSuccess: invalidate,
    }),
  };
};

export type { ResourceRecord };