import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { fileURLToPath } from 'node:url';

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log(`
Usage: npm run add:project

Interactive CLI to add a new project to your portfolio:
  1. Prompts for title, role, date, status, live URL, repo URL, stack, screenshot path, and case study.
  2. Copies the screenshot into public/projects/<slug><ext>.
  3. Prepends the project into src/content/projects.json.
`);
  process.exit(0);
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const projectsJsonPath = path.join(rootDir, 'src', 'content', 'projects.json');
const projectsAssetDir = path.join(rootDir, 'public', 'projects');

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function cleanPath(p) {
  return p.trim().replace(/^["']|["']$/g, '');
}

const rl = readline.createInterface({ input, output });

try {
  const existing = JSON.parse(fs.readFileSync(projectsJsonPath, 'utf8'));
  const nextNum = String(existing.length + 1).padStart(2, '0');

  console.log('\n--- Add New Project ---\n');

  const title = (await rl.question('Project Title: ')).trim();
  if (!title) throw new Error('Title is required.');

  const role = (await rl.question('Role (e.g. Full-Stack Developer · Solo): ')).trim() || 'Developer';
  const today = new Date().toISOString().slice(0, 10);
  const date = ((await rl.question(`Ship Date YYYY-MM-DD [${today}]: `)).trim() || today);
  const statusInput = (await rl.question('Status (Live / Active Development / Archived) [Live]: ')).trim();
  const status = ['Live', 'Active Development', 'Archived'].includes(statusInput) ? statusInput : 'Live';

  const liveUrl = (await rl.question('Live Website URL (https://...): ')).trim();
  const repoUrl = (await rl.question('GitHub Repo URL (https://github.com/...): ')).trim();
  if (!liveUrl || !repoUrl) throw new Error('Both liveUrl and repoUrl are required.');

  const embedAnswer = (await rl.question('Allow Live Preview iframe inside portfolio? (y/n) [y]: ')).trim().toLowerCase();
  const embedMode = embedAnswer === 'n' ? 'screenshot-only' : 'iframe';

  const stackRaw = (await rl.question('Tech Stack comma-separated (e.g. React, TypeScript, Supabase): ')).trim();
  const stack = stackRaw.split(',').map((s) => s.trim()).filter(Boolean);
  if (!stack.length) throw new Error('At least one stack item is required.');

  const rawScreenshot = await rl.question('Path to screenshot image (.webp/.png/.jpg): ');
  const sourceFile = cleanPath(rawScreenshot);
  if (!sourceFile || !fs.existsSync(sourceFile)) {
    throw new Error(`Screenshot not found: ${sourceFile}`);
  }

  const ext = path.extname(sourceFile).toLowerCase();
  if (!['.webp', '.png', '.jpg', '.jpeg'].includes(ext)) {
    throw new Error(`Unsupported image extension "${ext}".`);
  }

  const summary = (await rl.question('Short Summary (1-2 sentences): ')).trim();
  const problem = (await rl.question('Case Study — Problem: ')).trim() || summary;
  const solution = (await rl.question('Case Study — Solution: ')).trim() || summary;
  const highlightsRaw = (await rl.question('Highlights separated by "|" (optional): ')).trim();
  const highlights = highlightsRaw
    ? highlightsRaw.split('|').map((s) => s.trim()).filter(Boolean)
    : [summary];

  const baseSlug = slugify(title);
  let id = baseSlug;
  let counter = 2;
  while (existing.some((p) => p.id === id)) {
    id = `${baseSlug}-${counter++}`;
  }

  fs.mkdirSync(projectsAssetDir, { recursive: true });
  const destFileName = `${id}${ext}`;
  fs.copyFileSync(sourceFile, path.join(projectsAssetDir, destFileName));

  const entry = {
    id,
    code: `PRJ-${nextNum}`,
    title,
    date,
    role,
    status,
    featured: true,
    summary,
    stack,
    screenshot: `/projects/${destFileName}`,
    liveUrl,
    repoUrl,
    embedMode,
    defaultViewport: 'desktop',
    caseStudy: {
      problem,
      solution,
      highlights,
    },
  };

  existing.unshift(entry);
  fs.writeFileSync(projectsJsonPath, `${JSON.stringify(existing, null, 2)}\n`, 'utf8');

  console.log('\n[add:project] Success!');
  console.log(`  Screenshot copied : public/projects/${destFileName}`);
  console.log(`  Entry added       : src/content/projects.json (code: PRJ-${nextNum})\n`);
} catch (error) {
  console.error(`\n[add:project] Cancelled: ${error.message}\n`);
  process.exitCode = 1;
} finally {
  rl.close();
}
