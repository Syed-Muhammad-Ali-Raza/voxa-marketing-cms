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

export interface ChatResult {
  answer: string;
  mode: 'generated' | 'retrieval';
  sources: ChatSource[];
}

interface Block {
  title: string;
  content: string;
  source: string;
  sourceId?: number;
  url: string;
}

type ChunkRow = Prisma.ChunkGetPayload<Record<string, never>>;

const MAX_CHUNK_LEN = 600;

/** Split text into ~MAX_CHUNK_LEN character chunks on paragraph / sentence boundaries. */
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

/** Collect all current marketing content into embeddable blocks. */
async function contentBlocks(): Promise<Block[]> {
  const blocks: Block[] = [];

  const blogs = await prisma.blog.findMany({ where: { published: true }, orderBy: { createdAt: 'desc' } });
  for (const blog of blogs) {
    for (const piece of chunkText(blog.content)) {
      blocks.push({
        title: blog.title,
        content: `${blog.description}\n\n${piece}`,
        source: 'blog',
        sourceId: blog.id,
        url: `/blog/${blog.slug}`,
      });
    }
  }

  const faqs = await prisma.faq.findMany({ orderBy: { order: 'asc' } });
  for (const faq of faqs) {
    blocks.push({ title: faq.question, content: `${faq.question}\n${faq.answer}`, source: 'faq', sourceId: faq.id, url: '/faq' });
  }

  const features = await prisma.feature.findMany({ orderBy: { order: 'asc' } });
  for (const feature of features) {
    blocks.push({ title: feature.title, content: feature.description, source: 'feature', sourceId: feature.id, url: '/features' });
  }

  const plans = await prisma.pricingPlan.findMany({ orderBy: { price: 'asc' } });
  for (const plan of plans) {
    const perks = (plan.features as string[]).join('; ');
    blocks.push({
      title: `${plan.name} pricing plan`,
      content: `${plan.name} — $${plan.price}/${plan.period}. ${plan.description}. Included features: ${perks}.`,
      source: 'pricing',
      sourceId: plan.id,
      url: '/pricing',
    });
  }

  blocks.push({
    title: 'About Voxa',
    content:
      'Voxa is an AI voice agent platform for modern businesses. It answers calls with human-sounding AI agents that book appointments, qualify leads and support customers 24/7, in 30+ languages. Trusted by 3,000+ businesses in 40 countries. Contact hello@voxa.ai.',
    source: 'site',
    url: '/about',
  });

  return blocks;
}

/** Wipe the index and re-embed all current content. Returns the number of chunks created. */
export async function indexAll(): Promise<number> {
  const blocks = await contentBlocks();

  // Embed *outside* the transaction: model inference can take 10s+, which
  // would blow the interactive transaction timeout.
  const rows: Prisma.ChunkUncheckedCreateInput[] = [];
  for (const block of blocks) {
    const embedding = await embed(`${block.title}\n${block.content}`);
    rows.push({ ...block, embedding });
  }

  await prisma.$transaction(async (tx) => {
    await tx.chunk.deleteMany();
    await tx.chunk.createMany({ data: rows });
  });

  return rows.length;
}

/** Embed the index automatically the first time the server starts. */
export async function indexIfEmpty(): Promise<void> {
  const count = await prisma.chunk.count();
  if (count === 0) {
    console.log('⚙️  Building the RAG index…');
    const total = await indexAll();
    console.log(`⚙️  Indexed ${total} chunks.`);
  }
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

async function retrieve(query: string, k: number): Promise<Array<ChunkRow & { score: number }>> {
  const queryVec = await embed(query);
  const chunks = await prisma.chunk.findMany();

  if (chunks.length === 0) {
    await indexAll();
    const fresh = await prisma.chunk.findMany();
    if (fresh.length === 0) return [];
    chunks.push(...fresh);
  }

  return chunks
    .map((chunk) => ({ ...chunk, score: cosine(queryVec, chunk.embedding) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

const toSources = (hits: Array<ChunkRow & { score: number }>): ChatSource[] =>
  hits.map((h) => ({ title: h.title, url: h.url, source: h.source, score: Number(h.score.toFixed(3)) }));

/** Extract-based answer, used when no LLM key is configured. */
function excerptAnswer(hits: Array<ChunkRow & { score: number }>): string {
  const top = hits[0];
  if (!top) {
    return "I couldn't find that in Voxa's content. Our team can help — try the contact page.";
  }
  const snippet = top.content.split(/(?<=[.!?])\s+/).slice(0, 2).join(' ');
  return `Best match from "${top.title}":\n\n${snippet}`;
}

/** LLM answer (OpenAI-compatible), grounded in the retrieved context. */
async function generatedAnswer(message: string, hits: Array<ChunkRow & { score: number }>): Promise<string> {
  const context = hits
    .map((h, i) => `[${i + 1}] ${h.title}\n${h.content}`)
    .join('\n\n');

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
            'You are the Voxa AI assistant on a marketing website. Answer the user using ONLY the provided context. Be concise and friendly, use short paragraphs. If the context does not contain the answer, say you don\u2019t know and suggest the contact page. Reference sources inline like [1] or [2].',
        },
        {
          role: 'user',
          content: `Context:\n${context}\n\nQuestion: ${message}`,
        },
      ],
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`LLM request failed: ${response.status} ${body.slice(0, 200)}`);
  }

  const data = (await response.json()) as { choices: { message: { content: string } }[] };
  return data.choices[0]?.message?.content ?? '';
}

/** Ask the assistant a question and return a grounded answer + sources. */
export async function ask(message: string): Promise<ChatResult> {
  const hits = await retrieve(message, env.ragTopK);
  const sources = toSources(hits);

  if (llmEnabled) {
    return { answer: await generatedAnswer(message, hits), mode: 'generated', sources };
  }
  return { answer: excerptAnswer(hits), mode: 'retrieval', sources };
}