const { build } = require('esbuild');
const fs = require('node:fs/promises');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'dist', 'function');
const engineName = 'libquery_engine-linux-arm64-openssl-3.0.x.so.node';
const engineSource = path.join(root, 'node_modules', '.prisma', 'client', engineName);
const schemaSource = path.join(root, 'prisma', 'schema.prisma');

async function main() {
  await fs.access(engineSource);
  await fs.rm(outDir, { recursive: true, force: true });
  await fs.mkdir(outDir, { recursive: true });

  await build({
    entryPoints: [path.join(root, 'src', 'function.ts')],
    outfile: path.join(outDir, 'index.mjs'),
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node24',
    sourcemap: false,
    // The hash embedding path never imports the native ONNX runtime. Keep it
    // out of the function archive so the bundle stays within the free limits.
    external: ['@huggingface/transformers', 'onnxruntime-node', 'onnxruntime-web'],
    banner: {
      js: "import{createRequire as __createRequire}from'node:module';import{fileURLToPath as __fileURLToPath}from'node:url';import{dirname as __dirnameFn}from'node:path';const require=__createRequire(import.meta.url);const __filename=__fileURLToPath(import.meta.url);const __dirname=__dirnameFn(__filename);",
    },
  });

  await fs.copyFile(engineSource, path.join(outDir, engineName));
  await fs.copyFile(schemaSource, path.join(outDir, 'schema.prisma'));

  const files = await fs.readdir(outDir);
  const sizes = await Promise.all(
    files.map(async (file) => {
      const stat = await fs.stat(path.join(outDir, file));
      return `${file}: ${(stat.size / 1024 / 1024).toFixed(2)} MB`;
    }),
  );
  console.log(`Built Neon Function bundle in ${outDir}`);
  console.log(sizes.join('\n'));
  console.log(`${files.length} archive files (limit 4096)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
