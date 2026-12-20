import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  Copy,
  FileText,
  LayoutGrid,
  List,
  Maximize2,
} from 'lucide-react';
import { certificates, formatMonthYear, getCertificateCategories } from '../content';
import type { CertificateItem } from '../content/types';
import { useSlidingIndicator } from '../hooks/useSlidingIndicator';
import { Reveal } from './Reveal';

interface CertificatesSectionProps {
  onInspectCertificate: (index: number, list: CertificateItem[]) => void;
  onNotify?: (message: string, kind?: 'info' | 'success') => void;
}

export function CertificatesSection({ onInspectCertificate, onNotify }: CertificatesSectionProps) {
  const categories = useMemo(() => getCertificateCategories(certificates), []);
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'ledger'>('grid');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const viewToggle = useSlidingIndicator<HTMLDivElement>(viewMode);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return certificates;
    return certificates.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const handleCopyId = async (id: string, credentialId: string) => {
    try {
      await navigator.clipboard.writeText(credentialId);
      setCopiedId(id);
      onNotify?.(`copied id: ${credentialId}`, 'success');
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      onNotify?.('clipboard unavailable — select the credential ID manually', 'info');
    }
  };

  return (
    <section id="credentials" className="section">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <span className="section-index" aria-hidden="true">
              02
            </span>
            <div className="section-title-group">
              <span className="section-kicker">~/credentials · verified</span>
              <h2 className="section-title">Certificates &amp; Recognition</h2>
            </div>
            <div className="section-meta">
              {certificates.length} RECORDED · DOCUMENT ARCHIVE
            </div>
          </header>
        </Reveal>

        <Reveal delay={60}>
          <div className="cert-toolbar">
            <div className="filter-tabs" role="group" aria-label="Filter certificates by category">
              {categories.map((cat) => {
                const count =
                  cat === 'All'
                    ? certificates.length
                    : certificates.filter((c) => c.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={activeCategory === cat}
                    className={`filter-tab${activeCategory === cat ? ' is-active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    <span>{cat}</span>
                    <span className="filter-tab-count">{count}</span>
                  </button>
                );
              })}
            </div>

            <div
              ref={viewToggle.containerRef}
              className="view-toggle has-sliding-indicator"
              role="group"
              aria-label="Certificate layout view"
            >
              <span className="sliding-indicator" style={viewToggle.indicatorStyle} aria-hidden="true" />
              <button
                type="button"
                className={`view-toggle-btn${viewMode === 'grid' ? ' is-active' : ''}`}
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
              >
                <LayoutGrid size={13} strokeWidth={1.75} />
                <span>Archive</span>
              </button>
              <button
                type="button"
                className={`view-toggle-btn${viewMode === 'ledger' ? ' is-active' : ''}`}
                aria-pressed={viewMode === 'ledger'}
                onClick={() => setViewMode('ledger')}
              >
                <List size={13} strokeWidth={1.75} />
                <span>Ledger</span>
              </button>
            </div>
          </div>

          <div key={`${activeCategory}-${viewMode}`} className="view-swap">
            {viewMode === 'grid' ? (
              <div className="cert-grid">
                {filtered.map((cert, index) => {
                  const isPdf = cert.file.toLowerCase().endsWith('.pdf');
                  const previewImage = cert.thumbnail || (!isPdf ? cert.file : undefined);

                  return (
                    <article
                      key={cert.id}
                      className="cert-card"
                    >
                      <button
                        type="button"
                        className="cert-mat"
                        onClick={() => onInspectCertificate(index, filtered)}
                        aria-label={`Inspect certificate: ${cert.title}`}
                      >
                        <div
                          className="cert-frame cert-protected-media"
                          onContextMenu={(e) => {
                            e.preventDefault();
                            onNotify?.('certificate previews are protected from download', 'info');
                          }}
                          onDragStart={(e) => e.preventDefault()}
                        >
                          {previewImage ? (
                            <img
                              src={previewImage}
                              alt={cert.title}
                              loading="lazy"
                              draggable={false}
                              onDragStart={(e) => e.preventDefault()}
                            />
                          ) : (
                            <div className="cert-pdf-placeholder">
                              <FileText size={28} strokeWidth={1.5} />
                              <span>PROTECTED DOCUMENT · CLICK TO VIEW</span>
                            </div>
                          )}
                          <span className="cert-watermark" aria-hidden="true">
                            <span>PREVIEW ONLY · FARHAN BAIHAQI</span>
                            <span>PREVIEW ONLY · FARHAN BAIHAQI</span>
                          </span>
                        </div>
                      </button>

                      <div className="cert-body">
                        <div className="cert-meta-row">
                          <span className="cert-cat-wrap">
                            <span className="cert-cat">{cert.category}</span>
                            {(cert.verifyUrl || cert.credentialId) && (
                              <span className="cert-verified-pill">
                                <BadgeCheck size={11} strokeWidth={2} aria-hidden="true" />
                                <span>Verified</span>
                              </span>
                            )}
                          </span>
                          <span>
                            CERT-{String(index + 1).padStart(2, '0')} · {formatMonthYear(cert.issuedAt)}
                          </span>
                        </div>

                        <h3 className="cert-title">{cert.title}</h3>
                        <p className="cert-issuer">{cert.issuer}</p>

                        {cert.credentialId && (
                          <div className={`cert-id-bar${copiedId === cert.id ? ' is-copied' : ''}`}>
                            <span className="cert-id-text" title={cert.credentialId}>
                              <span className="cert-id-key">sha/id:</span> {cert.credentialId}
                            </span>
                            <button
                              type="button"
                              className="btn-ghost btn-sm"
                              style={{ padding: '0.15rem 0.35rem' }}
                              onClick={() => handleCopyId(cert.id, cert.credentialId!)}
                              aria-label={`Copy credential ID ${cert.credentialId}`}
                            >
                              {copiedId === cert.id ? (
                                <span className="copy-check-pop">
                                  <Check size={12} strokeWidth={2} />
                                </span>
                              ) : (
                                <Copy size={12} strokeWidth={1.75} />
                              )}
                            </button>
                          </div>
                        )}

                        <div className="cert-card-footer">
                          <button
                            type="button"
                            className="btn-secondary btn-sm"
                            onClick={() => onInspectCertificate(index, filtered)}
                            aria-label={`Inspect document: ${cert.title}`}
                          >
                            <Maximize2 size={13} strokeWidth={1.75} />
                            <span>Inspect Document</span>
                          </button>

                          {cert.verifyUrl && (
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="btn-ghost btn-sm"
                              aria-label={`Verify ${cert.title} credential`}
                            >
                              <span>Verify</span>
                              <ArrowUpRight size={13} strokeWidth={1.75} />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="cert-ledger">
                <table className="cert-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Credential</th>
                      <th>Issuer</th>
                      <th>Category</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((cert, index) => (
                      <tr key={cert.id}>
                        <td className="font-mono" style={{ whiteSpace: 'nowrap', fontSize: '0.76rem' }}>
                          {formatMonthYear(cert.issuedAt)}
                        </td>
                        <td>
                          <div style={{ fontWeight: 600 }}>{cert.title}</div>
                          {cert.credentialId && (
                            <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                              {cert.credentialId}
                            </div>
                          )}
                        </td>
                        <td style={{ color: 'var(--ink-secondary)' }}>{cert.issuer}</td>
                        <td>
                          <span className="tag">{cert.category}</span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '0.45rem', whiteSpace: 'nowrap' }}>
                            <button
                              type="button"
                              className="btn-secondary btn-sm"
                              onClick={() => onInspectCertificate(index, filtered)}
                              aria-label={`Inspect certificate: ${cert.title}`}
                            >
                              Inspect
                            </button>
                            {cert.verifyUrl && (
                              <a
                                href={cert.verifyUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-ghost btn-sm"
                                aria-label={`Verify ${cert.title} credential`}
                              >
                                Verify ↗
                              </a>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
