import { useEffect, useRef, useState } from 'react';
import { credentialFolders } from '../data/templateData';

function DocIcon() {
  return (
    <svg width="13" height="15" viewBox="0 0 13 15" fill="none" aria-hidden="true">
      <path
        d="M2.2 1.25h5.2l3.4 3.4v8.1a1 1 0 0 1-1 1H2.2a1 1 0 0 1-1-1v-10.5a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M7.2 1.4v3.4h3.4M3.5 7.7h5.8M3.5 10.2h4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowUpRight({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Testimonials() {
  const [activeFolderId, setActiveFolderId] = useState(null);
  const panelRef = useRef(null);

  const activeFolder = credentialFolders.find((f) => f.id === activeFolderId) || null;

  const toggleFolder = (folderId) => {
    setActiveFolderId((prev) => (prev === folderId ? null : folderId));
  };

  useEffect(() => {
    if (!activeFolder) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveFolderId(null);
    };
    window.addEventListener('keydown', onKeyDown);

    const timer = window.setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(timer);
    };
  }, [activeFolder]);

  return (
    <section className="testimonials credentials-section" id="credentials">
      <div className="credentials-inner">
        <div className="testimonial-heading">
          <p>EDUCATION & CREDENTIALS</p>
          <h2>Continuous learning, validated by industry.</h2>
          <p className="credentials-intro">
            Certifications, internships, and academic milestones. Open a folder to inspect
            credentials and official verification links.
          </p>
        </div>

        <div className="folder-grid">
          {credentialFolders.map((folder) => {
            const isOpen = folder.id === activeFolderId;

            return (
              <div className={`folder-card-wrap ${isOpen ? 'is-open' : ''}`} key={folder.id}>
                <button
                  type="button"
                  className={`folder-card ${isOpen ? 'is-open' : ''}`}
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? 'credentials-detail-panel' : undefined}
                  onClick={() => toggleFolder(folder.id)}
                >
                  <span className="folder-visual" aria-hidden="true">
                    <span className="folder-back" />

                    <span className="folder-sheets">
                      <span className="folder-sheet folder-sheet-left">
                        <span className="sheet-doc-head">
                          <DocIcon />
                        </span>
                        <span className="sheet-doc-tag">{folder.sheetTag}</span>
                      </span>

                      <span className={`folder-sheet folder-sheet-preview sheet-${folder.previewTheme}`}>
                        <span className="sheet-preview-inner">
                          {folder.previewImage ? (
                            <img src={folder.previewImage} alt="" loading="lazy" />
                          ) : (
                            <span className="sheet-preview-copy">
                              <strong>{folder.title}</strong>
                              <small>{folder.previewLabel}</small>
                            </span>
                          )}
                        </span>
                      </span>

                      <span className="folder-sheet folder-sheet-front">
                        <span className="sheet-doc-head">
                          <DocIcon />
                        </span>
                        <span className="sheet-doc-subtitle">{folder.sheetSubtitle}</span>
                      </span>
                    </span>

                    <span className="folder-pocket-stage">
                      <span className="folder-front">
                        <span className="folder-front-tab">
                          <DocIcon />
                        </span>
                        <span className="folder-front-body">
                          <span className="folder-title">{folder.title}</span>
                          <span className="folder-arrow-btn">
                            <ArrowUpRight size={16} />
                          </span>
                        </span>
                      </span>
                    </span>
                  </span>

                  <span className="folder-meta">
                    <span className="folder-meta-sub">{folder.subtitle}</span>
                    <span className="folder-meta-link">
                      {isOpen ? 'Close folder' : folder.actionLabel} <ArrowUpRight size={13} />
                    </span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {activeFolder && (
          <div
            ref={panelRef}
            id="credentials-detail-panel"
            className="folder-detail-panel"
            role="region"
            aria-labelledby="folder-panel-title"
          >
            <div className="folder-detail-header">
              <div>
                <p className="folder-detail-eyebrow">{activeFolder.subtitle}</p>
                <h3 id="folder-panel-title">{activeFolder.title}</h3>
              </div>
              <button
                type="button"
                className="folder-detail-close"
                onClick={() => setActiveFolderId(null)}
              >
                Close folder details ×
              </button>
            </div>

            <div className="folder-detail-grid">
              {activeFolder.items.map((item) => {
                const href = item.verifyUrl || item.documentUrl;
                const ctaLabel = item.verifyUrl
                  ? 'Show credential'
                  : item.documentLabel || 'View Certificate';

                return (
                  <article className="folder-item" key={`${item.issuer}-${item.name}`}>
                    <div className="folder-item-top">
                      <span className="credential-type">{item.type}</span>
                      {item.issued && <span className="folder-item-date">{item.issued}</span>}
                    </div>
                    <h4>{item.name}</h4>
                    <div className="folder-item-footer">
                      <div className="folder-item-meta">
                        <strong>{item.issuer}</strong>
                        {item.credentialId && (
                          <code className="folder-item-id">ID: {item.credentialId}</code>
                        )}
                      </div>
                      {href && (
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="folder-item-link"
                        >
                          {ctaLabel} <ArrowUpRight size={12} />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
