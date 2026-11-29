import http from 'node:http';
import path from 'node:path';

// The deployed function extracts its archive to /opt/function. Point Prisma at
// the Linux engine that is shipped next to the bundle entry file.
if (!process.env.PRISMA_QUERY_ENGINE_LIBRARY) {
  process.env.PRISMA_QUERY_ENGINE_LIBRARY = path.join(
    __dirname,
    process.platform === 'linux'
      ? 'libquery_engine-linux-arm64-openssl-3.0.x.so.node'
      : 'query_engine-windows.dll.node',
  );
}

process.env.NODE_ENV ??= 'production';
process.env.EMBEDDING_PROVIDER ??= 'hash';
process.env.LLM_PROVIDER ??= 'none';

// Keep hot-reload processes from leaving the local HTTP adapter bound.
process.once('SIGTERM', () => process.exit(0));

interface Runtime {
  port: number;
  allowedOrigin: string;
}

let runtimePromise: Promise<Runtime> | null = null;

async function createRuntime(): Promise<Runtime> {
  const [{ app }, { env, validateEnv }, { prisma }, { indexIfEmpty }] = await Promise.all([
    import('./app'),
    import('./config/env'),
    import('./lib/prisma'),
    import('./services/rag.service'),
  ]);

  validateEnv();
  await prisma.$connect();

  if (env.ragEnabled) {
    try {
      await indexIfEmpty();
    } catch (err) {
      console.error('Failed to build the RAG index:', err);
    }
  }

  const server = http.createServer(app);
  const port = await new Promise<number>((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      server.off('error', reject);
      const address = server.address();
      if (!address || typeof address === 'string') {
        reject(new Error('Could not resolve the local Express port.'));
        return;
      }
      resolve(address.port);
    });
  });

  return { port, allowedOrigin: env.clientUrl.replace(/\/+$/, '') };
}

function getRuntime(): Promise<Runtime> {
  runtimePromise ??= createRuntime().catch((err) => {
    runtimePromise = null;
    throw err;
  });
  return runtimePromise;
}

export default {
  async fetch(request: Request): Promise<Response> {
    const runtime = await getRuntime();

    const origin = request.headers.get('origin');
    if (origin && origin !== runtime.allowedOrigin) {
      return new Response('Forbidden', { status: 403 });
    }

    const incoming = new URL(request.url);
    const url = new URL(incoming.pathname + incoming.search, `http://127.0.0.1:${runtime.port}`);
    const headers = new Headers(request.headers);
    headers.delete('host');

    const init: RequestInit = {
      method: request.method,
      headers,
      redirect: 'manual',
    };

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      init.body = await request.arrayBuffer();
    }

    return fetch(url, init);
  },
};
