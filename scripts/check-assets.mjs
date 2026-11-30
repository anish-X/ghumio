import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const SRC_DIR = path.join(ROOT, 'src');

function walkFiles(dir, exts) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

/** Case-sensitive existence check even on case-insensitive filesystems. */
function existsCaseSensitive(baseDir, relPath) {
  const parts = relPath.split('/').filter(Boolean);
  let current = baseDir;
  for (const part of parts) {
    if (!fs.existsSync(current)) return false;
    const entries = fs.readdirSync(current);
    if (!entries.includes(part)) {
      return false;
    }
    current = path.join(current, part);
  }
  return fs.statSync(current).isFile();
}

const sourceFiles = walkFiles(SRC_DIR, ['.ts', '.tsx']);
const assetPattern = /['"`](\/assets\/[^'"`\s]+)['"`]/g;
const missing = [];
let checkedCount = 0;

for (const file of sourceFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    for (const match of line.matchAll(assetPattern)) {
      const assetUrl = match[1];
      checkedCount += 1;
      if (!existsCaseSensitive(PUBLIC_DIR, assetUrl)) {
        missing.push({
          file: path.relative(ROOT, file),
          line: idx + 1,
          assetUrl,
        });
      }
    }
  });
}

if (missing.length > 0) {
  console.error('Missing or case-mismatched asset paths:');
  for (const m of missing) {
    console.error(`  ${m.file}:${m.line} -> ${m.assetUrl}`);
  }
  process.exit(1);
}

console.log(`OK: Verified ${checkedCount} /assets/... references (case-sensitive).`);
