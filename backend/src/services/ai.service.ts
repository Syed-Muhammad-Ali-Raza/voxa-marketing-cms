import { z } from 'zod';
import { env, llmEnabled } from '../config/env';
import { prisma } from '../lib/prisma';
import { getLlmModel } from './llm.service';
import { slugify } from '../validators/blog.validator';

export type ContactIntent = 'sales' | 'support' | 'general';
export type ContactUrgency = 'low' | 'medium' | 'high';
export type AiSource = 'generated' | 'rules';

export interface ContactAnalysis {
  intent: ContactIntent;
  urgency: ContactUrgency;
  suggestedReply: string;
  source: AiSource;
}

export interface BlogIdeas {
  description: string;
  slug: string;
  slugs: string[];
  tags: string[];
  summary: string;
  source: AiSource;
}

const contactAnalysisSchema = z.object({
  intent: z.enum(['sales', 'support', 'general']),
  urgency: z.enum(['low', 'medium', 'high']),
  suggestedReply: z.string().trim().min(10).max(600),
});

const blogIdeasSchema = z.object({
  description: z.string().trim().min(10).max(180),
  slugs: z.array(z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).min(1).max(4),
  tags: z.array(z.string().trim().min(2).max(30)).min(1).max(8),
  summary: z.string().trim().min(20).max(400),
});

async function callLlmJson<T>(system: string, user: string): Promise<T | null> {
  if (!llmEnabled) return null;

  try {
    const response = await fetch(`${env.llmBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${env.llmApiKey}`,
        ...(env.llmProvider === 'openrouter'
          ? { 'HTTP-Referer': env.clientUrl, 'X-Title': 'Voxa admin automation' }
          : {}),
      },
      body: JSON.stringify({
        model: await getLlmModel(),
        temperature: 0.2,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) return null;
    const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    const raw = data.choices?.[0]?.message?.content ?? '';
    const cleaned = raw
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
    return JSON.parse(cleaned) as T;
  } catch {
    return null;
  }
}

const salesPattern = /\b(pricing|price|plan|plans|cost|quote|demo|trial|buy|purchase|subscription|enterprise|features?|integrat(e|ion))\b/i;
const supportPattern = /\b(bug|error|issue|problem|broken|refund|cancel|failed|fail|access|login|password|payment|help|stuck|unable|can't|cannot)\b/i;
const urgentPattern = /\b(urgent|urgently|asap|immediately|right now|today|critical|outage|down|deadline|blocked|can't wait)\b/i;
const mediumPattern = /\b(soon|this week|follow up|priority|important|quickly)\b/i;

const replyByIntent: Record<ContactIntent, string> = {
  sales:
    'Thanks for reaching out. I will share the right plan details and a short demo option based on your call volume. A Voxa specialist will follow up shortly.',
  support:
    'Thanks for the report. I have flagged this for our support team. If you can share the affected phone number and approximate time, we can trace the call faster.',
  general:
    'Thanks for your message. I have passed it to the Voxa team. We will review the details and get back to you shortly.',
};

/** Deterministic fallback used when no LLM key is configured or the LLM call fails. */
export function classifyContactRules(message: string): ContactAnalysis {
  const text = message.toLowerCase();
  const salesScore = (text.match(salesPattern) ?? []).length;
  const supportScore = (text.match(supportPattern) ?? []).length;

  let intent: ContactIntent = 'general';
  if (salesScore > supportScore) intent = 'sales';
  else if (supportScore > salesScore) intent = 'support';

  let urgency: ContactUrgency = 'low';
  if (urgentPattern.test(text)) urgency = 'high';
  else if (mediumPattern.test(text)) urgency = 'medium';

  return { intent, urgency, suggestedReply: replyByIntent[intent], source: 'rules' };
}

/** Classify a contact submission. Generated answers fall back to keyword rules. */
export async function analyzeContact(message: string): Promise<ContactAnalysis> {
  const generated = await callLlmJson<Partial<ContactAnalysis>>(
    'You classify inbound SaaS contact messages. Reply with JSON only, with keys intent (sales, support, or general), urgency (low, medium, or high), and suggestedReply (2 sentences max). The reply must be warm, specific, and must not invent customer data.',
    `Message:\n${message}`,
  );

  const parsed = contactAnalysisSchema.safeParse(generated);
  if (parsed.success) return { ...parsed.data, source: 'generated' };
  return classifyContactRules(message);
}

const tagPatterns: Array<[string, RegExp]> = [
  ['voice agents', /voice agents?|ai agents?/i],
  ['customer support', /support|help desk|customer service|cx/i],
  ['sales', /sales|lead|conversion|pipeline/i],
  ['automation', /automat|workflow|efficien/i],
  ['call center', /call center|contact center|inbound call|phone call/i],
  ['pricing', /pricing|price|plan|cost/i],
  ['product', /product|feature|platform/i],
];

const firstSentences = (text: string, max: number): string => {
  const sentences = text.replace(/\r\n/g, '\n').split(/(?<=[.!?])\s+/).filter(Boolean);
  return sentences.slice(0, 2).join(' ').slice(0, max).trim();
};

/** Deterministic fallback for the blog publishing assistant. */
export function generateBlogIdeasRules(input: {
  title: string;
  description?: string;
  content: string;
}): BlogIdeas {
  const summary = firstSentences(input.content, 240) || input.title;
  let description = (input.description || summary || input.title).trim().slice(0, 160);
  if (description.length < 10) description = `${description} Voxa guide`.trim();

  const base = (slugify(input.title) || 'voxa-post').slice(0, 54);
  const slugs = Array.from(new Set([base, `${base}-guide`, `${base}-insights`]))
    .map((slug) => slug.slice(0, 60))
    .slice(0, 3);

  const haystack = `${input.title} ${input.description ?? ''} ${input.content}`;
  const tags = tagPatterns.filter(([, pattern]) => pattern.test(haystack)).map(([tag]) => tag);
  if (tags.length === 0) tags.push('voice agents', 'automation');

  return { description, slug: slugs[0], slugs, tags: tags.slice(0, 5), summary, source: 'rules' };
}

/** Generate editable publishing suggestions from a blog draft. */
export async function generateBlogIdeas(input: {
  title: string;
  description?: string;
  content: string;
}): Promise<BlogIdeas> {
  const generated = await callLlmJson<{
    description?: string;
    slug?: string;
    slugs?: string[];
    tags?: string[];
    summary?: string;
  }>(
    'You are a helpful editor for Voxa, an AI voice agent platform. Reply with JSON only, with keys description (a 120 to 160 character meta description), slugs (3 lowercase hyphenated URL suggestions), tags (3 to 5 short topic tags), and summary (a 1 or 2 sentence neutral summary). Use only the supplied draft. Do not invent statistics or claims.',
    `Title: ${input.title}\nDescription: ${input.description ?? ''}\n\nDraft:\n${input.content.slice(0, 8000)}`,
  );

  const normalized = {
    description: generated?.description,
    slugs: generated?.slugs ?? (generated?.slug ? [generated.slug] : []),
    tags: generated?.tags,
    summary: generated?.summary,
  };
  const parsed = blogIdeasSchema.safeParse(normalized);
  if (parsed.success) {
    return {
      description: parsed.data.description,
      slug: parsed.data.slugs[0],
      slugs: parsed.data.slugs,
      tags: parsed.data.tags,
      summary: parsed.data.summary,
      source: 'generated',
    };
  }

  return generateBlogIdeasRules(input);
}

const readJson = async <T>(key: string): Promise<T | null> => {
  const setting = await prisma.setting.findUnique({ where: { key } });
  if (!setting) return null;
  try {
    return JSON.parse(setting.value) as T;
  } catch {
    return null;
  }
};

const writeJson = async (key: string, value: unknown): Promise<void> => {
  await prisma.setting.upsert({
    where: { key },
    update: { value: JSON.stringify(value) },
    create: { key, value: JSON.stringify(value) },
  });
};

const removeJson = async (key: string): Promise<void> => {
  await prisma.setting.deleteMany({ where: { key } });
};

const contactMetaKey = (id: number) => `ai.contact.${id}`;
const blogMetaKey = (id: number) => `ai.blog.${id}`;

export const aiStore = {
  getContactAnalysis: (id: number) => readJson<ContactAnalysis>(contactMetaKey(id)),
  saveContactAnalysis: (id: number, analysis: ContactAnalysis) =>
    writeJson(contactMetaKey(id), analysis),
  deleteContactAnalysis: (id: number) => removeJson(contactMetaKey(id)),

  async getContactAnalyses(): Promise<Map<number, ContactAnalysis>> {
    const settings = await prisma.setting.findMany({
      where: { key: { startsWith: 'ai.contact.' } },
    });
    const result = new Map<number, ContactAnalysis>();
    for (const setting of settings) {
      const id = Number(setting.key.slice('ai.contact.'.length));
      if (!Number.isInteger(id)) continue;
      try {
        result.set(id, JSON.parse(setting.value) as ContactAnalysis);
      } catch {
        continue;
      }
    }
    return result;
  },

  getBlogIdeas: (id: number) => readJson<BlogIdeas>(blogMetaKey(id)),
  saveBlogIdeas: (id: number, ideas: BlogIdeas) => writeJson(blogMetaKey(id), ideas),
  deleteBlogIdeas: (id: number) => removeJson(blogMetaKey(id)),
};
