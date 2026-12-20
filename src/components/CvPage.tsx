import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileCode2,
  FileText,
  Printer,
} from 'lucide-react';
import { cvData } from '../content/cvData';
import type { CvLang } from '../content/types';

interface CvPageProps {
  lang: CvLang;
  onChangeLang: (next: CvLang) => void;
  onBack: () => void;
  onNotify?: (message: string, kind?: 'info' | 'success') => void;
}

type CvViewMode = 'sheet' | 'pdf';

export function CvPage({ lang, onChangeLang, onBack, onNotify }: CvPageProps) {
  const [viewMode, setViewMode] = useState<CvViewMode>('sheet');
  const [copiedLink, setCopiedLink] = useState(false);

  const doc = cvData[lang];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `CV (${lang.toUpperCase()}) — Farhan Baihaqi`;
    return () => {
      document.title = prevTitle;
    };
  }, [lang]);

  const handleCopyLink = async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}#/cv?lang=${lang}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      onNotify?.(`copied link #/cv?lang=${lang}`, 'success');
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      onNotify?.('clipboard unavailable — copy the address bar URL manually', 'info');
    }
  };

  const handleDownloadClick = () => {
    onNotify?.(`downloading ${doc.fileName}`, 'info');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="cv-page">
      <div className="cv-toolbar" role="region" aria-label="CV viewer controls">
        <div className="container cv-toolbar-inner">
          <div className="cv-toolbar-left">
            <button
              type="button"
              className="util-btn cv-back-btn"
              onClick={onBack}
              aria-label="Back to portfolio"
              title="Back to portfolio (Esc)"
            >
              <ArrowLeft size={14} strokeWidth={1.8} />
              <span>Back</span>
            </button>

            <div className="cv-file-meta">
              <FileText size={13} strokeWidth={1.8} className="cli-icon" aria-hidden="true" />
              <span className="cv-filename">{doc.fileName}</span>
              <span className="cv-file-tag">{doc.ui.pageMeta}</span>
            </div>
          </div>

          <div className="cv-toolbar-right">
            <div className="mini-seg cv-lang-seg" role="group" aria-label="Switch CV language">
              <button
                type="button"
                className={`mini-seg-btn${lang === 'en' ? ' is-active' : ''}`}
                aria-pressed={lang === 'en'}
                onClick={() => onChangeLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`mini-seg-btn${lang === 'id' ? ' is-active' : ''}`}
                aria-pressed={lang === 'id'}
                onClick={() => onChangeLang('id')}
              >
                ID
              </button>
            </div>

            <div className="mini-seg cv-mode-seg" role="group" aria-label="Preview format">
              <button
                type="button"
                aria-pressed={viewMode === 'sheet'}
                className={`mini-seg-btn${viewMode === 'sheet' ? ' is-active' : ''}`}
                onClick={() => setViewMode('sheet')}
              >
                <FileCode2 size={12} strokeWidth={1.75} />
                <span>Sheet</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'pdf'}
                className={`mini-seg-btn${viewMode === 'pdf' ? ' is-active' : ''}`}
                onClick={() => setViewMode('pdf')}
              >
                <FileText size={12} strokeWidth={1.75} />
                <span>PDF</span>
              </button>
            </div>

            <button
              type="button"
              className="util-btn cv-util-hide-sm"
              onClick={handleCopyLink}
              title={`Copy link to ${lang.toUpperCase()} CV`}
            >
              {copiedLink ? <Check size={13} strokeWidth={2} /> : <Copy size={13} strokeWidth={1.75} />}
              <span>{copiedLink ? 'Copied' : 'Link'}</span>
            </button>

            <button
              type="button"
              className="util-btn cv-util-hide-md"
              onClick={handlePrint}
              title="Print / Save as PDF"
            >
              <Printer size={13} strokeWidth={1.75} />
              <span>Print</span>
            </button>

            <a
              href={doc.pdfPath}
              target="_blank"
              rel="noreferrer"
              className="util-btn cv-util-hide-sm"
              title="Open raw PDF in new tab"
            >
              <span>Open</span>
              <ArrowUpRight size={13} strokeWidth={1.75} />
            </a>

            <a
              href={doc.pdfPath}
              download={doc.fileName}
              className="btn-cv-download cv-download-desktop"
              onClick={handleDownloadClick}
            >
              <Download size={14} strokeWidth={2} />
              <span>{doc.ui.downloadBtn}</span>
            </a>
          </div>
        </div>
      </div>

      <main id="main-content" tabIndex={-1} className="cv-stage">
        <div className="container cv-stage-inner">
          <div className="cv-status-bar">
            <span className="cv-status-cmd">
              <span className="syn-k">$</span> cat ~/cv/{doc.fileName}
              <span className="cv-status-sep">·</span>
              <span className="syn-s">{doc.ui.langLabel}</span>
            </span>
            <span className="cv-status-hint">
              press <kbd className="kbd-cap">Esc</kbd> to return
            </span>
          </div>

          {viewMode === 'sheet' ? (
            <div key={lang} className="cv-sheet-frame dev-frame view-swap">
              <article className="cv-sheet-a4" lang={lang}>
                <header className="cv-a4-header">
                  <h1 className="cv-a4-name">{doc.header.name}</h1>
                  <p className="cv-a4-subtitle">{doc.header.subtitle}</p>
                  <p className="cv-a4-contact">
                    <span>{doc.header.location}</span>
                    <span> | </span>
                    <a href={`mailto:${doc.header.email}`}>{doc.header.email}</a>
                  </p>
                  <p className="cv-a4-links">
                    <a href={doc.header.linkedin.href} target="_blank" rel="noreferrer">
                      {doc.header.linkedin.label}
                    </a>
                    <span> | </span>
                    <a href={doc.header.github.href} target="_blank" rel="noreferrer">
                      {doc.header.github.label}
                    </a>
                    <span> | </span>
                    <a href={doc.header.website.href} target="_blank" rel="noreferrer">
                      {doc.header.website.label}
                    </a>
                  </p>
                </header>

                <section className="cv-a4-section">
                  <h2 className="cv-a4-h2">{doc.ui.summary}</h2>
                  <p className="cv-a4-p">{doc.summary}</p>
                </section>

                <section className="cv-a4-section">
                  <h2 className="cv-a4-h2">{doc.ui.education}</h2>
                  <div className="cv-a4-row">
                    <strong>{doc.education.institution}</strong>
                    <span>{doc.education.expected}</span>
                  </div>
                  <p className="cv-a4-degree">{doc.education.degree}</p>
                  <p className="cv-a4-p">
                    {doc.ui.gpaLabel}: {doc.education.gpa}
                  </p>
                  <p className="cv-a4-p">
                    {doc.ui.courseworkLabel}: {doc.education.coursework}
                  </p>
                </section>

                <section className="cv-a4-section">
                  <h2 className="cv-a4-h2">{doc.ui.skills}</h2>
                  {doc.skills.map((skill) => (
                    <p key={skill.label} className="cv-a4-p cv-a4-skill">
                      <strong>{skill.label}:</strong> {skill.value}
                    </p>
                  ))}
                </section>

                <section className="cv-a4-section">
                  <h2 className="cv-a4-h2">{doc.ui.experience}</h2>
                  {doc.experience.map((exp) => (
                    <div key={exp.title} className="cv-a4-item">
                      <div className="cv-a4-row">
                        <strong>{exp.title}</strong>
                        <span>{exp.period}</span>
                      </div>
                      <ul className="cv-a4-list">
                        {exp.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>

                <section className="cv-a4-section">
                  <h2 className="cv-a4-h2">{doc.ui.projects}</h2>
                  {doc.projects.map((proj) => (
                    <div key={proj.title} className="cv-a4-item">
                      <div className="cv-a4-row">
                        <strong>
                          {proj.title} | {proj.stack}
                        </strong>
                        <span>{proj.period}</span>
                      </div>
                      <ul className="cv-a4-list">
                        {proj.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>

                <section className="cv-a4-section">
                  <h2 className="cv-a4-h2">{doc.ui.achievements}</h2>
                  {doc.achievements.map((ach) => (
                    <div key={ach.title} className="cv-a4-item">
                      <div className="cv-a4-row">
                        <strong>{ach.title}</strong>
                        <span>{ach.period}</span>
                      </div>
                      <ul className="cv-a4-list">
                        {ach.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>

                <section className="cv-a4-section">
                  <h2 className="cv-a4-h2">{doc.ui.certifications}</h2>
                  <ul className="cv-a4-list">
                    {doc.certifications.map((cert) => (
                      <li key={cert}>{cert}</li>
                    ))}
                  </ul>
                </section>

                <section className="cv-a4-section cv-a4-section-last">
                  <h2 className="cv-a4-h2">{doc.ui.languages}</h2>
                  <p className="cv-a4-p">{doc.languages}</p>
                </section>
              </article>
            </div>
          ) : (
            <div key={`${lang}-pdf`} className="cv-pdf-shell view-swap">
              <div className="file-header-bar">
                <span className="file-header-path">
                  <FileText size={13} strokeWidth={1.75} className="cli-icon" aria-hidden="true" />
                  <span>public/cv/{doc.fileName}</span>
                </span>
                <a
                  href={doc.pdfPath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-link font-mono"
                >
                  <span>Open raw PDF</span>
                  <ArrowUpRight size={12} strokeWidth={1.75} />
                </a>
              </div>
              <div className="cv-pdf-viewport">
                <iframe
                  src={`${doc.pdfPath}#view=FitH`}
                  title={`CV ${doc.ui.langLabel} — Farhan Baihaqi`}
                  className="cv-pdf-frame"
                />
              </div>
              <div className="cv-pdf-fallback">
                <span>
                  On some mobile browsers, inline PDF preview may not render. Use{' '}
                  <strong>Sheet</strong> view or download the original file directly.
                </span>
                <a
                  href={doc.pdfPath}
                  download={doc.fileName}
                  className="btn-secondary btn-sm"
                  onClick={handleDownloadClick}
                >
                  <Download size={13} strokeWidth={1.75} />
                  <span>{doc.ui.downloadBtn}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </main>

      <div className="cv-mobile-dock" role="region" aria-label="Quick CV language and download">
        <div className="mini-seg cv-dock-lang" role="group" aria-label="Switch CV language">
          <button
            type="button"
            className={`mini-seg-btn${lang === 'en' ? ' is-active' : ''}`}
            aria-pressed={lang === 'en'}
            onClick={() => onChangeLang('en')}
          >
            EN
          </button>
          <button
            type="button"
            className={`mini-seg-btn${lang === 'id' ? ' is-active' : ''}`}
            aria-pressed={lang === 'id'}
            onClick={() => onChangeLang('id')}
          >
            ID
          </button>
        </div>

        <a
          href={doc.pdfPath}
          download={doc.fileName}
          className="btn-cv-download cv-dock-download"
          onClick={handleDownloadClick}
        >
          <Download size={15} strokeWidth={2} />
          <span>{doc.ui.downloadBtn}</span>
        </a>
      </div>
    </div>
  );
}
