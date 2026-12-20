import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { formatMonthYear } from '../content';
import type { CertificateItem } from '../content/types';
import { useDialogFocus } from '../hooks/useDialogFocus';

interface CertificateLightboxProps {
  items: CertificateItem[];
  currentIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  onNotify?: (message: string, kind?: 'info' | 'success') => void;
  onClose: () => void;
}

export function CertificateLightbox({
  items,
  currentIndex,
  onChangeIndex,
  onNotify,
  onClose,
}: CertificateLightboxProps) {
  const cert = items[currentIndex];
  const [zoomed, setZoomed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [slideDir, setSlideDir] = useState<'next' | 'prev' | null>(null);
  const shellRef = useDialogFocus<HTMLDivElement>();

  const isPdf = cert.file.toLowerCase().endsWith('.pdf');
  const total = items.length;

  useEffect(() => {
    setZoomed(false);
    setCopied(false);
  }, [currentIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && ['s', 'p'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        onNotify?.('protected preview — downloading/printing is disabled', 'info');
        return;
      }
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && total > 1) {
        setSlideDir('next');
        onChangeIndex((currentIndex + 1) % total);
      }
      if (e.key === 'ArrowLeft' && total > 1) {
        setSlideDir('prev');
        onChangeIndex((currentIndex - 1 + total) % total);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [currentIndex, total, onChangeIndex, onNotify, onClose]);

  const handleCopyId = async () => {
    if (!cert.credentialId) return;
    try {
      await navigator.clipboard.writeText(cert.credentialId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify?.('clipboard unavailable — select the credential ID manually', 'info');
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-shell" ref={shellRef} tabIndex={-1}>
        <div className="modal-header">
          <div className="modal-title-row">
            <span className="project-code font-mono">
              {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <h3 id="cert-lightbox-title" className="modal-title">
              {cert.title}
            </h3>
          </div>

          <div className="modal-controls">
            {!isPdf && (
              <button
                type="button"
                className="util-btn"
                onClick={() => setZoomed((z) => !z)}
                aria-pressed={zoomed}
                title={zoomed ? 'Reset zoom' : 'Zoom in'}
              >
                {zoomed ? <ZoomOut size={13} strokeWidth={1.75} /> : <ZoomIn size={13} strokeWidth={1.75} />}
                <span>{zoomed ? '100%' : 'Zoom'}</span>
              </button>
            )}

            {total > 1 && (
              <div className="segmented" role="group" aria-label="Navigate certificates">
                <button
                  type="button"
                  className="segmented-btn"
                  onClick={() => {
                    setSlideDir('prev');
                    onChangeIndex((currentIndex - 1 + total) % total);
                  }}
                  aria-label="Previous certificate"
                >
                  <ChevronLeft size={14} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  className="segmented-btn"
                  onClick={() => {
                    setSlideDir('next');
                    onChangeIndex((currentIndex + 1) % total);
                  }}
                  aria-label="Next certificate"
                >
                  <ChevronRight size={14} strokeWidth={1.75} />
                </button>
              </div>
            )}

            <button
              type="button"
              className="util-btn"
              onClick={onClose}
              aria-label="Close document inspector"
            >
              <X size={14} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="lightbox-body">
          <div
            className="lightbox-viewer"
            onContextMenu={(e) => {
              e.preventDefault();
              onNotify?.('certificate previews are protected from download', 'info');
            }}
            onDragStart={(e) => e.preventDefault()}
          >
            {isPdf ? (
              <iframe
                key={cert.id}
                src={`${cert.file}#toolbar=0&navpanes=0&scrollbar=0`}
                title={cert.title}
                className={slideDir ? (slideDir === 'next' ? 'slide-from-right' : 'slide-from-left') : undefined}
              />
            ) : (
              <div
                className={`cert-protected-media lightbox-protected-wrap${zoomed ? ' is-zoomed' : ''}${
                  slideDir ? (slideDir === 'next' ? ' slide-from-right' : ' slide-from-left') : ''
                }`}
                onClick={() => setZoomed((z) => !z)}
                role="button"
                tabIndex={0}
                aria-label={zoomed ? 'Zoom out certificate' : 'Zoom in certificate'}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setZoomed((z) => !z);
                  }
                }}
              >
                <img
                  key={cert.id}
                  src={cert.file}
                  alt={cert.title}
                  className={zoomed ? 'is-zoomed' : undefined}
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                />
                <span className="cert-watermark is-lightbox" aria-hidden="true">
                  <span>PREVIEW ONLY · FARHAN BAIHAQI</span>
                  <span>PREVIEW ONLY · FARHAN BAIHAQI</span>
                  <span>PREVIEW ONLY · FARHAN BAIHAQI</span>
                </span>
              </div>
            )}
          </div>

          <aside className="lightbox-meta">
            <div>
              <span className="cert-cat font-mono" style={{ fontSize: '0.72rem' }}>
                {cert.category}
              </span>
              <h4 style={{ margin: '0.35rem 0 0.5rem', fontSize: '1.15rem', lineHeight: 1.3 }}>
                {cert.title}
              </h4>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                {cert.summary}
              </p>
            </div>

            <dl>
              <div className="meta-item">
                <dt>Issuer</dt>
                <dd>{cert.issuer}</dd>
              </div>
              <div className="meta-item">
                <dt>Issued</dt>
                <dd className="font-mono" style={{ fontSize: '0.82rem' }}>
                  {formatMonthYear(cert.issuedAt)}
                  {cert.validUntil ? ` · Valid until ${formatMonthYear(cert.validUntil)}` : ''}
                </dd>
              </div>
              {cert.credentialId && (
                <div className="meta-item">
                  <dt>Credential ID</dt>
                  <dd style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <span className="font-mono" style={{ fontSize: '0.8rem' }}>
                      {cert.credentialId}
                    </span>
                    <button
                      type="button"
                      className="util-btn"
                      onClick={handleCopyId}
                      style={{ height: '26px', flexShrink: 0 }}
                    >
                      {copied ? (
                        <span className="copy-check-pop">
                          <Check size={12} strokeWidth={2} />
                        </span>
                      ) : (
                        <Copy size={12} strokeWidth={1.75} />
                      )}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </dd>
                </div>
              )}
              {cert.note && (
                <div className="meta-item">
                  <dt>Details</dt>
                  <dd>{cert.note}</dd>
                </div>
              )}
            </dl>

            {cert.skills && cert.skills.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {cert.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.55rem', marginTop: 'auto' }}>
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary btn-sm"
                >
                  <span>Verify Credential</span>
                  <ArrowUpRight size={13} strokeWidth={1.75} />
                </a>
              )}
              <span className="cert-protected-pill" title="Downloads and direct file links are disabled to prevent misuse">
                <ShieldCheck size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>Protected Preview</span>
              </span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
