import * as esbuild from 'esbuild';
import process from 'process';

// Load .env file (Node.js v20.6.0+)
try {
  process.loadEnvFile();
} catch (e) {
  // Ignore if .env doesn't exist
}

const isWatch = process.argv.includes('--watch');

const envDefines = {
  'process.env.API_URL': JSON.stringify(process.env.API_URL || "http://localhost:8003"),
  'process.env.DATA_SOURCE': JSON.stringify(process.env.DATA_SOURCE || "remote")
};

const buildOptions = {
  entryPoints: ['src/main.tsx'],
  bundle: true,
  outfile: 'dist/main.js',
  define: envDefines,
  sourcemap: true,
  minify: !isWatch,
};

async function build() {
  if (isWatch) {
    let ctx = await esbuild.context(buildOptions);
    await ctx.watch();
    let { host, port } = await ctx.serve({
      servedir: '.',
      port: 8002
    });
    const displayHost = host === '0.0.0.0' || !host ? 'localhost' : host;
    console.log(`Serving on http://${displayHost}:${port}`);
  } else {
    await esbuild.build(buildOptions);
    console.log('Build completed!');
  }
}

build().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});
