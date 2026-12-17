import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { fileURLToPath } from 'node:url';

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log(`
Usage: npm run add:cert

Interactive CLI to add a new certificate to your portfolio:
  1. Prompts for title, issuer, date, category, file path (.webp/.png/.jpg/.pdf), ID, and verify URL.
  2. Copies the certificate file into public/certificates/<slug><ext>.
  3. Prepends the new entry into src/content/certificates.json.
`);
  process.exit(0);
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const certsJsonPath = path.join(rootDir, 'src', 'content', 'certificates.json');
const certsAssetDir = path.join(rootDir, 'public', 'certificates');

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
  const existing = JSON.parse(fs.readFileSync(certsJsonPath, 'utf8'));
  const existingCategories = [...new Set(existing.map((c) => c.category).filter(Boolean))];

  console.log('\n--- Add New Certificate ---');
  console.log('Tip: You can drag & drop an image or PDF file directly into the terminal when asked for the file path.\n');

  const title = (await rl.question('Certificate Title (e.g. AWS Cloud Practitioner): ')).trim();
  if (!title) throw new Error('Title is required.');

  const issuer = (await rl.question('Issuer / Organization (e.g. Amazon Web Services): ')).trim();
  if (!issuer) throw new Error('Issuer is required.');

  const today = new Date().toISOString().slice(0, 10);
  const issuedAt = ((await rl.question(`Issued Date YYYY-MM-DD [${today}]: `)).trim() || today);

  const validUntil = (await rl.question('Valid Until YYYY-MM-DD (optional, Enter to skip): ')).trim();

  const categoryPrompt = existingCategories.length
    ? `Category [existing: ${existingCategories.join(', ')}]: `
    : 'Category (e.g. AI, Cyber Security, Networking, Seminar): ';
  const category = (await rl.question(categoryPrompt)).trim();
  if (!category) throw new Error('Category is required.');

  const rawSourceFile = await rl.question('Path to certificate file (.webp/.png/.jpg/.pdf): ');
  const sourceFile = cleanPath(rawSourceFile);
  if (!sourceFile || !fs.existsSync(sourceFile)) {
    throw new Error(`File not found: ${sourceFile}`);
  }

  const ext = path.extname(sourceFile).toLowerCase();
  const allowedExts = new Set(['.webp', '.png', '.jpg', '.jpeg', '.pdf']);
  if (!allowedExts.has(ext)) {
    throw new Error(`Unsupported file extension "${ext}". Supported: .webp, .png, .jpg, .jpeg, .pdf`);
  }

  const credentialId = (await rl.question('Credential ID / Certificate No. (optional): ')).trim();
  const verifyUrl = (await rl.question('Verification URL https://... (optional): ')).trim();
  const note = (await rl.question('Short Note (optional, e.g. Score 92% · Division): ')).trim();
  const summary =
    (await rl.question('1-2 sentence Summary: ')).trim() ||
    `Certificate awarded by ${issuer} for ${title}.`;
  const skillsRaw = (await rl.question('Skills / Topics comma-separated (optional): ')).trim();
  const skills = skillsRaw
    ? skillsRaw.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  const year = issuedAt.slice(0, 4);
  const baseSlug = slugify(`${title}-${year}`);
  let id = baseSlug;
  let counter = 2;
  while (existing.some((c) => c.id === id)) {
    id = `${baseSlug}-${counter++}`;
  }

  fs.mkdirSync(certsAssetDir, { recursive: true });
  const destFileName = `${id}${ext}`;
  const destFullPath = path.join(certsAssetDir, destFileName);
  fs.copyFileSync(sourceFile, destFullPath);

  const entry = {
    id,
    title,
    issuer,
    issuedAt,
    ...(validUntil ? { validUntil } : {}),
    category,
    ...(credentialId ? { credentialId } : {}),
    ...(verifyUrl ? { verifyUrl } : {}),
    file: `/certificates/${destFileName}`,
    ...(note ? { note } : {}),
    summary,
    ...(skills.length ? { skills } : {}),
  };

  existing.unshift(entry);
  fs.writeFileSync(certsJsonPath, `${JSON.stringify(existing, null, 2)}\n`, 'utf8');

  console.log('\n[add:cert] Success!');
  console.log(`  Asset copied : public/certificates/${destFileName}`);
  console.log(`  Entry added  : src/content/certificates.json (id: ${id})`);
  console.log('  Next step    : Run "npm run validate:content" or "npm run dev" to preview, then git push.\n');
} catch (error) {
  console.error(`\n[add:cert] Cancelled: ${error.message}\n`);
  process.exitCode = 1;
} finally {
  rl.close();
}
