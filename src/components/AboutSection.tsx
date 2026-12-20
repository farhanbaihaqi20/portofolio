import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Braces,
  Check,
  Code2,
  Copy,
  Eye,
  FlaskConical,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { profile } from '../content/profile';
import { useSlidingIndicator } from '../hooks/useSlidingIndicator';
import { Reveal } from './Reveal';

type TierFilter = 'all' | 'primary' | 'applied';
type ReadmeMode = 'preview' | 'raw';
type RecordMode = 'formatted' | 'json';

interface AboutSectionProps {
  onNotify?: (message: string, kind?: 'info' | 'success') => void;
}

const FOCUS_PILLARS = [
  {
    id: 'web',
    icon: Layers,
    label: 'Full-Stack Web',
    detail: 'React, Next.js, TypeScript, Supabase RLS & offline-first PWAs',
    tone: 'keyword' as const,
  },
  {
    id: 'sec',
    icon: ShieldCheck,
    label: 'Security & Network',
    detail: 'XSS / SQLi / IDOR labs, Linux log analysis & MikroTik rules',
    tone: 'string' as const,
  },
  {
    id: 'hci',
    icon: FlaskConical,
    label: 'HCI & Applied ML',
    detail: 'PANAS UX studies (N = 50), scikit-learn & Streamlit tools',
    tone: 'type' as const,
  },
];

const INLINE_CODE_TOKENS = new Set([
  'MyKuliahLife',
  'MindSpace',
  'UNNES Lost & Found',
  'Next.js',
  'TypeScript',
  'React',
  'Vite',
  'Supabase',
  'PWA',
  'RLS-protected',
  'XSS',
  'SQL injection',
  'IDOR',
  'TUNAS',
  'PANAS',
]);

function renderRichBio(text: string) {
  const escaped = Array.from(INLINE_CODE_TOKENS)
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(regex);

  return parts.map((part, idx) =>
    INLINE_CODE_TOKENS.has(part) ? (
      <code key={idx} className="inline-code">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

export function AboutSection({ onNotify }: AboutSectionProps) {
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [readmeMode, setReadmeMode] = useState<ReadmeMode>('preview');
  const [recordMode, setRecordMode] = useState<RecordMode>('formatted');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const readmeSeg = useSlidingIndicator<HTMLDivElement>(readmeMode);
  const recordSeg = useSlidingIndicator<HTMLDivElement>(recordMode);
  const tierSeg = useSlidingIndicator<HTMLDivElement>(tierFilter);

  const totalTools = profile.skills.reduce((sum, g) => sum + g.items.length, 0);
  const visibleToolsCount = useMemo(() => {
    if (tierFilter === 'all') return totalTools;
    return profile.skills.reduce(
      (sum, g) =>
        sum +
        g.items.filter((item) => (tierFilter === 'primary' ? Boolean(item.primary) : !item.primary))
          .length,
      0,
    );
  }, [tierFilter, totalTools]);

  const rawReadmeLines = useMemo(
    () => [
      { n: '01', kind: 'h1', text: `# ${profile.name}` },
      { n: '02', kind: 'c', text: `> ${profile.degreeFocus}` },
      { n: '03', kind: 'blank', text: '' },
      { n: '04', kind: 'h2', text: '## summary' },
      { n: '05', kind: 'p', text: profile.bio[0] },
      { n: '06', kind: 'blank', text: '' },
      { n: '07', kind: 'h2', text: '## security & research' },
      { n: '08', kind: 'p', text: profile.bio[1] },
      { n: '09', kind: 'blank', text: '' },
      { n: '10', kind: 'h2', text: '## focus' },
      ...FOCUS_PILLARS.map((p, i) => ({
        n: String(11 + i).padStart(2, '0'),
        kind: 'li',
        text: `- **${p.label}**: ${p.detail}`,
      })),
    ],
    [],
  );

  const rawReadmeText = rawReadmeLines.map((l) => l.text).join('\n');

  const academicJsonObj = useMemo(
    () => ({
      institution: profile.university,
      standing: profile.semester,
      location: profile.location,
      availability: profile.availability,
      highlights: profile.honors,
      orcid: profile.socials.orcidId ?? null,
    }),
    [],
  );

  const academicJsonText = useMemo(
    () => JSON.stringify(academicJsonObj, null, 2),
    [academicJsonObj],
  );

  const handleCopy = async (key: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onNotify?.(`copied ${label}`, 'success');
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 1800);
    } catch {
      onNotify?.('clipboard unavailable — select the text manually', 'info');
    }
  };

  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <span className="section-index" aria-hidden="true">
              04
            </span>
            <div className="section-title-group">
              <span className="section-kicker">~/profile · readme &amp; stack</span>
              <h2 className="section-title">Profile &amp; Technical Capabilities</h2>
            </div>
            <div className="section-meta">{totalTools} TOOLS · 4 DOMAINS</div>
          </header>
        </Reveal>

        <Reveal delay={55}>
          <div className="about-top-grid">
            <article className="readme-card dev-frame" aria-label="Profile README">
              <div className="file-header-bar">
                <span className="file-header-path">
                  <BookOpen size={13} strokeWidth={1.75} className="cli-icon" aria-hidden="true" />
                  <span>{profile.handle} / README.md</span>
                </span>

                <div className="file-header-controls">
                  <div
                    ref={readmeSeg.containerRef}
                    className="mini-seg has-sliding-indicator"
                    role="group"
                    aria-label="README view mode"
                  >
                    <span className="sliding-indicator" style={readmeSeg.indicatorStyle} aria-hidden="true" />
                    <button
                      type="button"
                      aria-pressed={readmeMode === 'preview'}
                      className={`mini-seg-btn${readmeMode === 'preview' ? ' is-active' : ''}`}
                      onClick={() => setReadmeMode('preview')}
                    >
                      <Eye size={11} strokeWidth={1.75} />
                      <span>Preview</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={readmeMode === 'raw'}
                      className={`mini-seg-btn${readmeMode === 'raw' ? ' is-active' : ''}`}
                      onClick={() => setReadmeMode('raw')}
                    >
                      <Code2 size={11} strokeWidth={1.75} />
                      <span>Raw</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    className={`dev-copy-btn${copiedKey === 'readme' ? ' is-copied' : ''}`}
                    onClick={() => handleCopy('readme', rawReadmeText, 'README.md')}
                    aria-label="Copy README markdown"
                  >
                    {copiedKey === 'readme' ? (
                      <span className="copy-check-pop">
                        <Check size={11} strokeWidth={2} />
                      </span>
                    ) : (
                      <Copy size={11} strokeWidth={1.75} />
                    )}
                    <span className="copy-label-hide-xs">
                      {copiedKey === 'readme' ? 'copied' : 'copy'}
                    </span>
                  </button>
                </div>
              </div>

              <div key={readmeMode} className="readme-body view-swap">
                {readmeMode === 'preview' ? (
                  <>
                    <div className="readme-md-h">## summary</div>
                    <div className="readme-prose">
                      {profile.bio.map((paragraph, idx) => (
                        <p key={idx}>{renderRichBio(paragraph)}</p>
                      ))}
                    </div>

                    <div className="readme-md-h readme-md-h-sub">## engineering_focus</div>
                    <div className="readme-pillars">
                      {FOCUS_PILLARS.map((pillar, idx) => {
                        const Icon = pillar.icon;
                        return (
                          <div
                            key={pillar.id}
                            className={`readme-pillar is-${pillar.tone} stagger-row`}
                            style={{ animationDelay: `${idx * 50}ms` }}
                          >
                            <div className="readme-pillar-head">
                              <Icon size={13} strokeWidth={1.8} className="readme-pillar-icon" aria-hidden="true" />
                              <span>{pillar.label}</span>
                            </div>
                            <p>{pillar.detail}</p>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <div className="code-buffer" role="region" aria-label="Raw README markdown source">
                    {rawReadmeLines.map((line, idx) => (
                      <div
                        key={line.n}
                        className="code-buffer-line"
                        style={{ animationDelay: `${Math.min(idx * 22, 220)}ms` }}
                      >
                        <span className="dev-ln">{line.n}</span>
                        <span
                          className={
                            line.kind === 'h1' || line.kind === 'h2'
                              ? 'syn-k'
                              : line.kind === 'c'
                                ? 'syn-c'
                                : line.kind === 'li'
                                  ? 'syn-s'
                                  : 'syn-fn'
                          }
                        >
                          {line.text || '\u00A0'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>

            <aside
              className="profile-spec-card dev-frame"
              aria-label="Education and honors"
            >
              <div className="file-header-bar">
                <span className="file-header-path">
                  <Braces size={13} strokeWidth={1.75} className="cli-icon" aria-hidden="true" />
                  <span>academic.record.json</span>
                </span>

                <div className="file-header-controls">
                  <div
                    ref={recordSeg.containerRef}
                    className="mini-seg has-sliding-indicator"
                    role="group"
                    aria-label="Record view mode"
                  >
                    <span className="sliding-indicator" style={recordSeg.indicatorStyle} aria-hidden="true" />
                    <button
                      type="button"
                      aria-pressed={recordMode === 'formatted'}
                      className={`mini-seg-btn${recordMode === 'formatted' ? ' is-active' : ''}`}
                      onClick={() => setRecordMode('formatted')}
                    >
                      <span>Spec</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={recordMode === 'json'}
                      className={`mini-seg-btn${recordMode === 'json' ? ' is-active' : ''}`}
                      onClick={() => setRecordMode('json')}
                    >
                      <span>JSON</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    className={`dev-copy-btn${copiedKey === 'record' ? ' is-copied' : ''}`}
                    onClick={() => handleCopy('record', academicJsonText, 'academic.record.json')}
                    aria-label="Copy academic record JSON"
                  >
                    {copiedKey === 'record' ? (
                      <span className="copy-check-pop">
                        <Check size={11} strokeWidth={2} />
                      </span>
                    ) : (
                      <Copy size={11} strokeWidth={1.75} />
                    )}
                    <span className="copy-label-hide-xs">
                      {copiedKey === 'record' ? 'copied' : 'copy'}
                    </span>
                  </button>
                </div>
              </div>

              <div key={recordMode} className="record-body view-swap">
                {recordMode === 'formatted' ? (
                  <dl className="profile-spec-list">
                    <div className="profile-spec-row">
                      <dt>Institution</dt>
                      <dd>{profile.university}</dd>
                    </div>
                    <div className="profile-spec-row">
                      <dt>Standing</dt>
                      <dd className="font-mono" style={{ fontSize: '0.8rem' }}>
                        {profile.semester}
                      </dd>
                    </div>
                    <div className="profile-spec-row">
                      <dt>Location</dt>
                      <dd>
                        <span>{profile.location}</span>
                        <span className="record-tz-pill">UTC+7</span>
                      </dd>
                    </div>
                    <div className="profile-spec-row">
                      <dt>Status</dt>
                      <dd className="record-status-val">
                        <span className="status-dot is-live" aria-hidden="true" />
                        <span>{profile.availability}</span>
                      </dd>
                    </div>
                    <div className="profile-spec-row">
                      <dt>Highlights</dt>
                      <dd>
                        <ul className="honors-list-dev">
                          {profile.honors.map((honor, idx) => (
                            <li key={honor}>
                              <span className="honor-idx">{String(idx + 1).padStart(2, '0')}</span>
                              <span>{honor}</span>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    {profile.socials.orcid && (
                      <div className="profile-spec-row">
                        <dt>Research ID</dt>
                        <dd className="record-orcid-row">
                          <a
                            href={profile.socials.orcid}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-link font-mono"
                          >
                            <span>ORCID {profile.socials.orcidId}</span>
                            <ArrowUpRight size={12} strokeWidth={1.75} />
                          </a>
                          <button
                            type="button"
                            className={`dev-copy-btn${copiedKey === 'orcid' ? ' is-copied' : ''}`}
                            onClick={() =>
                              handleCopy('orcid', profile.socials.orcidId ?? '', 'ORCID ID')
                            }
                            aria-label="Copy ORCID ID"
                          >
                            {copiedKey === 'orcid' ? (
                              <span className="copy-check-pop">
                                <Check size={10} strokeWidth={2} />
                              </span>
                            ) : (
                              <Copy size={10} strokeWidth={1.75} />
                            )}
                          </button>
                        </dd>
                      </div>
                    )}
                  </dl>
                ) : (
                  <div className="code-buffer record-json-buffer" role="region" aria-label="Academic record JSON">
                    {academicJsonText.split('\n').map((line, idx) => {
                      const kvMatch = /^(\s*)("[^"]+"):\s*(.*)$/.exec(line);
                      return (
                        <div
                          key={idx}
                          className="code-buffer-line"
                          style={{ animationDelay: `${Math.min(idx * 22, 220)}ms` }}
                        >
                          <span className="dev-ln">{String(idx + 1).padStart(2, '0')}</span>
                          <span>
                            {kvMatch ? (
                              <>
                                <span>{kvMatch[1]}</span>
                                <span className="syn-k">{kvMatch[2]}</span>
                                <span className="syn-p">: </span>
                                <span
                                  className={
                                    kvMatch[3].startsWith('"') ? 'syn-s' : 'syn-t'
                                  }
                                >
                                  {kvMatch[3]}
                                </span>
                              </>
                            ) : (
                              <span className={line.trim().startsWith('"') ? 'syn-s' : 'syn-p'}>
                                {line}
                              </span>
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </aside>
          </div>
        </Reveal>

        <Reveal delay={110}>
          <div className="capabilities-wrap">
            <div className="capabilities-bar">
              <div className="capabilities-title-group">
                <span className="capabilities-title">stack.manifest.json</span>
                <span key={visibleToolsCount} className="capabilities-count-badge is-pop">
                  {visibleToolsCount}/{totalTools}
                </span>
              </div>

              <div
                ref={tierSeg.containerRef}
                className="tier-filter-group has-sliding-indicator"
                role="group"
                aria-label="Filter skill tier"
              >
                <span className="sliding-indicator" style={tierSeg.indicatorStyle} aria-hidden="true" />
                <button
                  type="button"
                  aria-pressed={tierFilter === 'all'}
                  className={`tier-filter-btn${tierFilter === 'all' ? ' is-active' : ''}`}
                  onClick={() => setTierFilter('all')}
                >
                  All ({totalTools})
                </button>
                <button
                  type="button"
                  aria-pressed={tierFilter === 'primary'}
                  className={`tier-filter-btn${tierFilter === 'primary' ? ' is-active' : ''}`}
                  onClick={() => setTierFilter('primary')}
                >
                  <span className="tier-dot is-primary" aria-hidden="true" />
                  <span>Daily driver</span>
                </button>
                <button
                  type="button"
                  aria-pressed={tierFilter === 'applied'}
                  className={`tier-filter-btn${tierFilter === 'applied' ? ' is-active' : ''}`}
                  onClick={() => setTierFilter('applied')}
                >
                  <span className="tier-dot" aria-hidden="true" />
                  <span>Applied</span>
                </button>
              </div>
            </div>

            <div className="capabilities-grid" aria-label="Technical skills matrix">
              {profile.skills.map((group) => (
                <div
                  key={group.id}
                  className="cap-card"
                >
                  <div className="cap-card-head">
                    <div className="cap-card-title-row">
                      <span className="cap-code">{group.code}</span>
                      <h3 className="cap-title">{group.title}</h3>
                    </div>
                    <span className="cap-count">
                      {String(group.items.length).padStart(2, '0')} ITEMS
                    </span>
                  </div>

                  <p className="cap-subtitle">{group.subtitle}</p>

                  <ul className="cap-chips">
                    {group.items.map((item) => {
                      const dimmed =
                        (tierFilter === 'primary' && !item.primary) ||
                        (tierFilter === 'applied' && Boolean(item.primary));
                      return (
                        <li
                          key={item.name}
                          className={`cap-chip${item.primary ? ' is-primary' : ''}${dimmed ? ' is-dimmed' : ''}`}
                        >
                          <span
                            className={`tier-dot${item.primary ? ' is-primary' : ''}`}
                            aria-hidden="true"
                          />
                          <span>{item.name}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
