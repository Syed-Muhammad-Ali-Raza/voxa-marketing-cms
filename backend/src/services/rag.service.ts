import { Prisma } from '@prisma/client';
import { env, llmEnabled } from '../config/env';
import { embed } from '../lib/embeddings';
import { getLlmModel } from './llm.service';
import { prisma } from '../lib/prisma';

export interface ChatSource {
  title: string;
  url: string;
  source: string;
  score: number;
}

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatResult {
  answer: string;
  mode: 'generated' | 'retrieval';
  sources: ChatSource[];
}

export interface AiStatus {
  enabled: boolean;
  llmEnabled: boolean;
  model: string;
  chunks: number;
  lastIndexedAt: string | null;
}

export type IndexableResource = 'blog' | 'faq' | 'feature' | 'pricing';

interface Block {
  title: string;
  content: string;
  source: string;
  sourceId?: number;
  url: string;
}

type ChunkRow = Prisma.ChunkGetPayload<Record<string, never>>;
type ScoredChunk = ChunkRow & { score: number };

const MAX_CHUNK_LEN = 600;
const MAX_PER_SOURCE = 2;
const INDEX_TIME_KEY = 'rag.lastIndexedAt';
const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'what', 'does', 'doesn', 'how', 'much', 'about',
  'your', 'you', 'are', 'can', 'was', 'have', 'has', 'they', 'their', 'there', 'here', 'will', 'would',
  'could', 'should', 'please', 'tell', 'give', 'know', 'voxa',
]);

let indexTask: Promise<void> = Promise.resolve();

/** Serialize index builds so syncs and chat-triggered rebuilds cannot race. */
function withIndexLock<T>(task: () => Promise<T>): Promise<T> {
  const result = indexTask.then(task, task);
  indexTask = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

/** Split text into roughly MAX_CHUNK_LEN character chunks on paragraph or sentence boundaries. */
function chunkText(text: string): string[] {
  const cleaned = text.replace(/\r\n/g, '\n').trim();
  const parts = cleaned.split(/\n{2,}/).flatMap((paragraph) => {
    if (paragraph.length <= MAX_CHUNK_LEN) return [paragraph.trim()];
    const sentences = paragraph.match(/[^.!?]+[.!?]*\s*/g) ?? [paragraph];
    const chunks: string[] = [];
    let current = '';
    for (const sentence of sentences) {
      if ((current + sentence).length > MAX_CHUNK_LEN && current) {
        chunks.push(current.trim());
        current = sentence;
      } else {
        current += sentence;
      }
    }
    if (current.trim()) chunks.push(current.trim());
    return chunks;
  });
  return parts.filter(Boolean);
}

type BlogRow = Prisma.BlogGetPayload<Record<string, never>>;
type FaqRow = Prisma.FaqGetPayload<Record<string, never>>;
type FeatureRow = Prisma.FeatureGetPayload<Record<string, never>>;
type PlanRow = Prisma.PricingPlanGetPayload<Record<string, never>>;

function blogBlocks(blog: BlogRow): Block[] {
  return chunkText(blog.content).map((piece) => ({
    title: blog.title,
    content: `${blog.description}\n\n${piece}`,
    source: 'blog',
    sourceId: blog.id,
    url: `/blog/${blog.slug}`,
  }));
}

function faqBlock(faq: FaqRow): Block {
  return {
    title: faq.question,
    content: `${faq.question}\n${faq.answer}`,
    source: 'faq',
    sourceId: faq.id,
    url: '/faq',
  };
}

function featureBlock(feature: FeatureRow): Block {
  return {
    title: feature.title,
    content: feature.description,
    source: 'feature',
    sourceId: feature.id,
    url: '/features',
  };
}

function pricingBlock(plan: PlanRow): Block {
  const perks = (plan.features as string[]).join('; ');
  return {
    title: `${plan.name} pricing plan`,
    content: `${plan.name}: $${plan.price}/${plan.period}. ${plan.description}. Included features: ${perks}.`,
    source: 'pricing',
    sourceId: plan.id,
    url: '/pricing',
  };
}

/** Collect all current marketing content into embeddable blocks. */
async function contentBlocks(): Promise<Block[]> {
  const blocks: Block[] = [];

  const blogs = await prisma.blog.findMany({ where: { published: true }, orderBy: { createdAt: 'desc' } });
  for (const blog of blogs) blocks.push(...blogBlocks(blog));

  const faqs = await prisma.faq.findMany({ orderBy: { order: 'asc' } });
  for (const faq of faqs) blocks.push(faqBlock(faq));

  const features = await prisma.feature.findMany({ orderBy: { order: 'asc' } });
  for (const feature of features) blocks.push(featureBlock(feature));

  const plans = await prisma.pricingPlan.findMany({ orderBy: { price: 'asc' } });
  for (const plan of plans) blocks.push(pricingBlock(plan));

  blocks.push({
    title: 'About Voxa',
    content:
      'Voxa is an AI voice agent platform for modern businesses. It answers calls with human-sounding AI agents that book appointments, qualify leads and support customers 24/7, in 30+ languages. Trusted by 3,000+ businesses in 40 countries. Contact hello@voxa.ai.',
    source: 'site',
    url: '/about',
  });

  return blocks;
}

async function embedBlocks(blocks: Block[]): Promise<Prisma.ChunkUncheckedCreateInput[]> {
  const rows: Prisma.ChunkUncheckedCreateInput[] = [];
  for (const block of blocks) {
    const embedding = await embed(`${block.title}\n${block.content}`);
    rows.push({ ...block, embedding });
  }
  return rows;
}

async function touchIndex(): Promise<void> {
  const value = new Date().toISOString();
  await prisma.setting.upsert({
    where: { key: INDEX_TIME_KEY },
    update: { value },
    create: { key: INDEX_TIME_KEY, value },
  });
}

async function runIndexAll(): Promise<number> {
  const rows = await embedBlocks(await contentBlocks());

  // Embed before the transaction: model inference can take time and would
  // otherwise hold an interactive transaction open too long.
  await prisma.$transaction(async (tx) => {
    await tx.chunk.deleteMany();
    if (rows.length > 0) await tx.chunk.createMany({ data: rows });
  });
  await touchIndex();

  return rows.length;
}

/** Wipe the index and re-embed all current content. Returns the number of chunks created. */
export async function indexAll(): Promise<number> {
  return withIndexLock(runIndexAll);
}

/** Refresh only the chunks owned by one CMS record after a create, update, or delete. */
export function syncResource(kind: IndexableResource, id: number): Promise<void> {
  return withIndexLock(async () => {
    let blocks: Block[] = [];
    if (kind === 'blog') {
      const blog = await prisma.blog.findUnique({ where: { id } });
      if (blog?.published) blocks = blogBlocks(blog);
    } else if (kind === 'faq') {
      const faq = await prisma.faq.findUnique({ where: { id } });
      if (faq) blocks = [faqBlock(faq)];
    } else if (kind === 'feature') {
      const feature = await prisma.feature.findUnique({ where: { id } });
      if (feature) blocks = [featureBlock(feature)];
    } else {
      const plan = await prisma.pricingPlan.findUnique({ where: { id } });
      if (plan) blocks = [pricingBlock(plan)];
    }

    // Embed before deleting so a failed model call cannot leave this record unindexed.
    const rows = blocks.length > 0 ? await embedBlocks(blocks) : [];
    await prisma.$transaction(async (tx) => {
      await tx.chunk.deleteMany({ where: { source: kind, sourceId: id } });
      if (rows.length > 0) await tx.chunk.createMany({ data: rows });
    });
    await touchIndex();
  });
}

/** Embed the index automatically the first time the server starts. */
export async function indexIfEmpty(): Promise<void> {
  await withIndexLock(async () => {
    const count = await prisma.chunk.count();
    if (count === 0) {
      console.log('Building the RAG index...');
      const total = await runIndexAll();
      console.log(`Indexed ${total} chunks.`);
    }
  });
}

export async function aiStatus(): Promise<AiStatus> {
  const [chunks, setting, model] = await Promise.all([
    prisma.chunk.count(),
    prisma.setting.findUnique({ where: { key: INDEX_TIME_KEY } }),
    getLlmModel(),
  ]);

  return {
    enabled: env.ragEnabled,
    llmEnabled,
    model,
    chunks,
    lastIndexedAt: setting?.value ?? null,
  };
}

function cosine(a: number[], b: number[]): number {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb) || 1);
}

const tokenize = (text: string): string[] =>
  (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((token) => token.length > 2 && !STOP_WORDS.has(token));

function keywordScore(queryTokens: string[], chunk: ChunkRow): number {
  if (queryTokens.length === 0) return 0;
  const titleTokens = tokenize(chunk.title);
  const bodyTokens = tokenize(`${chunk.title}\n${chunk.content}`);
  let score = 0;
  for (const token of queryTokens) {
    if (titleTokens.includes(token)) score += 1.5;
    else if (bodyTokens.includes(token)) score += 1;
  }
  return score / (queryTokens.length * 1.5);
}

async function retrieve(query: string, k: number): Promise<ScoredChunk[]> {
  const [queryVec, initialChunks] = await Promise.all([embed(query), prisma.chunk.findMany()]);
  let chunks = initialChunks;

  if (chunks.length === 0) {
    await indexAll();
    chunks = await prisma.chunk.findMany();
    if (chunks.length === 0) return [];
  }

  const queryTokens = tokenize(query);
  const ranked = chunks
    .map((chunk) => {
      const semantic = cosine(queryVec, chunk.embedding);
      const keyword = keywordScore(queryTokens, chunk);
      return { ...chunk, score: semantic * 0.75 + keyword * 0.25 };
    })
    .sort((a, b) => b.score - a.score);

  const selected: ScoredChunk[] = [];
  const perSource = new Map<string, number>();
  for (const hit of ranked) {
    const key = `${hit.source}:${hit.sourceId ?? 'global'}`;
    const used = perSource.get(key) ?? 0;
    if (used >= MAX_PER_SOURCE) continue;
    perSource.set(key, used + 1);
    selected.push(hit);
    if (selected.length >= k) break;
  }

  return selected;
}

const toSources = (hits: ScoredChunk[]): ChatSource[] =>
  hits.map((h) => ({ title: h.title, url: h.url, source: h.source, score: Number(h.score.toFixed(3)) }));

const unknownAnswer = () =>
  "I couldn't find that in Voxa's content. Our team can help. Try the contact page.";

/** Extract-based answer, used when no LLM key is configured. */
function excerptAnswer(hits: ScoredChunk[]): string {
  const top = hits[0];
  if (!top) return unknownAnswer();
  const snippet = top.content.split(/(?<=[.!?])\s+/).slice(0, 2).join(' ');
  return `Best match from "${top.title}":\n\n${snippet}`;
}

/** LLM answer grounded in retrieved context and recent conversation history. */
async function generatedAnswer(
  message: string,
  hits: ScoredChunk[],
  history: ChatTurn[],
): Promise<string> {
  const context = hits.map((h, i) => `[${i + 1}] ${h.title}\n${h.content}`).join('\n\n');
  const recent = history.slice(-6).map((turn) => ({
    role: turn.role,
    content: turn.content.slice(0, 1000),
  }));

  const response = await fetch(`${env.llmBaseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.llmApiKey}`,
      ...(env.llmProvider === 'openrouter'
        ? { 'HTTP-Referer': env.clientUrl, 'X-Title': 'Voxa website assistant' }
        : {}),
    },
    body: JSON.stringify({
      model: await getLlmModel(),
      temperature: 0.3,
      messages: [
        {
          role: 'system',
          content:
            'You are the Voxa AI assistant on a marketing website. Answer using ONLY the provided context and the recent conversation. Be concise and friendly. If the context does not contain the answer, say you do not know and suggest the contact page. Reference sources inline like [1] or [2].',
        },
        ...recent,
        {
          role: 'user',
          content: `Context:\n${context}\n\nQuestion: ${message}`,
        },
      ],
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`LLM request failed: ${response.status} ${body.slice(0, 200)}`);
  }

  const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
  const content = data.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error('LLM returned an empty answer');
  return content;
}

/** Ask the assistant a question and return a grounded answer plus clickable sources. */
export async function ask(message: string, history: ChatTurn[] = []): Promise<ChatResult> {
  const previousQuestions = history.filter((turn) => turn.role === 'user').slice(-2).map((turn) => turn.content);
  const retrievalQuery = [...previousQuestions, message].join(' ');
  const allHits = await retrieve(retrievalQuery, env.ragTopK);
  const hits = allHits.filter((hit) => hit.score >= env.ragMinScore);
  const sources = toSources(hits);

  if (hits.length === 0) {
    return { answer: unknownAnswer(), mode: 'retrieval', sources: [] };
  }

  if (llmEnabled) {
    try {
      return { answer: await generatedAnswer(message, hits, history), mode: 'generated', sources };
    } catch (error) {
      console.error('LLM answer failed. Falling back to retrieval:', error);
    }
  }
  return { answer: excerptAnswer(hits), mode: 'retrieval', sources };
}
