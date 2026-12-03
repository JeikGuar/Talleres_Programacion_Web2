import { execFileSync } from 'node:child_process';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const roots = ['src', 'experimentos', 'prisma'];
const extensions = new Set(['.js', '.mjs']);

function filesIn(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return filesIn(path);
    return extensions.has(path.slice(path.lastIndexOf('.'))) ? [path] : [];
  });
}

const files = roots.flatMap((root) => (statSync(root, { throwIfNoEntry: false }) ? filesIn(root) : []));
for (const file of files) execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
console.log(`Sintaxis válida: ${files.length} archivos JavaScript.`);
