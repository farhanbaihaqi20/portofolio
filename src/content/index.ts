import rawProjects from './projects.json';
import rawCertificates from './certificates.json';
import type { CertificateItem, ProjectItem } from './types';

// Keep flagship project pinned first, then preserve order / newest date
export const projects: ProjectItem[] = (rawProjects as ProjectItem[])
  .slice()
  .sort((a, b) => {
    if (Boolean(b.flagship) !== Boolean(a.flagship)) {
      return Number(Boolean(b.flagship)) - Number(Boolean(a.flagship));
    }
    return b.date.localeCompare(a.date);
  });

export const certificates: CertificateItem[] = (rawCertificates as CertificateItem[])
  .slice()
  .sort((a, b) => b.issuedAt.localeCompare(a.issuedAt));

export function getCertificateCategories(items: CertificateItem[] = certificates): string[] {
  const unique = new Set<string>();
  for (const item of items) {
    if (item.category.trim()) unique.add(item.category.trim());
  }
  return ['All', ...Array.from(unique)];
}

export function formatMonthYear(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  if (monthIndex < 0 || monthIndex > 11) return isoDate;
  return `${months[monthIndex]} ${year}`;
}
