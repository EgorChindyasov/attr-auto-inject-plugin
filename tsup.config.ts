import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'webpack-loader': 'src/webpack-loader.ts',
  },
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  outDir: 'dist',
  splitting: false,
  sourcemap: false,
  external: ['typescript', 'path', 'oxc-parser', '@oxc-project/types', 'magic-string'],
  treeshake: false,
  minify: false,
});
