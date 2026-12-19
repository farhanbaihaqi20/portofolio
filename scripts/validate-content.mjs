import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

const certsPath = path.join(rootDir, 'src', 'content', 'certificates.json');
const projectsPath = path.join(rootDir, 'src', 'content', 'projects.json');

const errors = [];

function checkUrl(value, context) {
  if (!value) return;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      errors.push(`${context}: URL must start with http:// or https:// (${value})`);
    }
  } catch {
    errors.push(`${context}: Invalid URL (${value})`);
  }
}

function checkPublicAsset(assetPath, context) {
  if (!assetPath || typeof assetPath !== 'string' || !assetPath.startsWith('/')) {
    errors.push(`${context}: Asset path must start with "/" (${assetPath})`);
    return;
  }
  const fullPath = path.join(publicDir, assetPath.slice(1));
  if (!fs.existsSync(fullPath)) {
    errors.push(`${context}: Missing asset file at public${assetPath}`);
  }
}

function validateCertificates() {
  const raw = JSON.parse(fs.readFileSync(certsPath, 'utf8'));
  if (!Array.isArray(raw)) {
    errors.push('certificates.json must export a JSON array.');
    return 0;
  }

  const seenIds = new Set();
  for (const [index, cert] of raw.entries()) {
    const ctx = `certificates.json[${index}] (${cert?.id ?? 'unknown'})`;
    if (!cert.id) errors.push(`${ctx}: Missing "id"`);
    else if (seenIds.has(cert.id)) errors.push(`${ctx}: Duplicate "id"`);
    else seenIds.add(cert.id);

    for (const field of ['title', 'issuer', 'issuedAt', 'category', 'file', 'summary']) {
      if (!cert[field] || typeof cert[field] !== 'string' || !cert[field].trim()) {
        errors.push(`${ctx}: Missing required string field "${field}"`);
      }
    }

    if (cert.issuedAt && !/^\d{4}-\d{2}(-\d{2})?$/.test(cert.issuedAt)) {
      errors.push(`${ctx}: "issuedAt" should follow YYYY-MM-DD or YYYY-MM (${cert.issuedAt})`);
    }
    if (cert.validUntil && !/^\d{4}-\d{2}(-\d{2})?$/.test(cert.validUntil)) {
      errors.push(`${ctx}: "validUntil" should follow YYYY-MM-DD or YYYY-MM (${cert.validUntil})`);
    }

    checkPublicAsset(cert.file, `${ctx}.file`);
    if (cert.thumbnail) checkPublicAsset(cert.thumbnail, `${ctx}.thumbnail`);
    checkUrl(cert.verifyUrl, `${ctx}.verifyUrl`);
  }
  return raw.length;
}

function validateProjects() {
  const raw = JSON.parse(fs.readFileSync(projectsPath, 'utf8'));
  if (!Array.isArray(raw)) {
    errors.push('projects.json must export a JSON array.');
    return 0;
  }

  const seenIds = new Set();
  const validStatuses = new Set(['Live', 'Active Development', 'Completed', 'Archived']);
  const validEmbedModes = new Set(['iframe', 'interactive-preview', 'spec-only']);

  for (const [index, project] of raw.entries()) {
    const ctx = `projects.json[${index}] (${project?.id ?? 'unknown'})`;
    if (!project.id) errors.push(`${ctx}: Missing "id"`);
    else if (seenIds.has(project.id)) errors.push(`${ctx}: Duplicate "id"`);
    else seenIds.add(project.id);

    for (const field of ['code', 'title', 'date', 'role', 'summary', 'repoUrl']) {
      if (!project[field] || typeof project[field] !== 'string' || !project[field].trim()) {
        errors.push(`${ctx}: Missing required string field "${field}"`);
      }
    }

    if (!validStatuses.has(project.status)) {
      errors.push(`${ctx}: Invalid status "${project.status}"`);
    }
    if (!validEmbedModes.has(project.embedMode)) {
      errors.push(`${ctx}: Invalid embedMode "${project.embedMode}"`);
    }
    if (project.embedMode === 'iframe' && !project.liveUrl) {
      errors.push(`${ctx}: "liveUrl" is required when embedMode is "iframe"`);
    }
    if (!Array.isArray(project.stack) || project.stack.length === 0) {
      errors.push(`${ctx}: "stack" must be a non-empty array`);
    }

    if (!project.screenshot && !project.gallery?.length && !project.specPreview) {
      errors.push(`${ctx}: Must specify at least one of "screenshot", "gallery", or "specPreview"`);
    }
    if (project.screenshot) {
      checkPublicAsset(project.screenshot, `${ctx}.screenshot`);
    }
    if (Array.isArray(project.gallery)) {
      for (const [gIdx, item] of project.gallery.entries()) {
        checkPublicAsset(item?.src, `${ctx}.gallery[${gIdx}].src`);
      }
    }

    checkUrl(project.liveUrl, `${ctx}.liveUrl`);
    checkUrl(project.repoUrl, `${ctx}.repoUrl`);
    checkUrl(project.embedUrl, `${ctx}.embedUrl`);

    if (!project.caseStudy || !project.caseStudy.problem || !project.caseStudy.solution) {
      errors.push(`${ctx}: Missing caseStudy.problem or caseStudy.solution`);
    }
  }
  return raw.length;
}

checkPublicAsset('/photo.jpeg', 'profile.photo');
checkPublicAsset('/cv/Farhan-Baihaqi-CV-EN.pdf', 'profile.cvFiles.en');
checkPublicAsset('/cv/Farhan-Baihaqi-CV-ID.pdf', 'profile.cvFiles.id');
const certCount = validateCertificates();
const projectCount = validateProjects();

if (errors.length > 0) {
  console.error('\n[validate:content] Found content validation errors:\n');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  console.error('');
  process.exit(1);
}

console.log(
  `[validate:content] OK — ${projectCount} projects, ${certCount} certificates, and all public assets verified.`,
);
