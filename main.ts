import * as fs from 'node:fs';
import * as path from 'node:path';
import * as process from 'node:process';

function copyPosts(botDir: string, outputDir: string): void {
  const srcPath = path.join(botDir, 'POSTS.json');
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Source file does not exist: ${srcPath}`);
  }
  const destPath = path.join(outputDir, 'POSTS.json');

  fs.mkdirSync(outputDir, { recursive: true });
  fs.copyFileSync(srcPath, destPath);
}

try {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  copyPosts(botDir, outputDir);
} catch (err: any) {
  process.stderr.write(err?.message || String(err));
  process.exit(1);
}
