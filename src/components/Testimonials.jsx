import { useEffect, useState } from 'react';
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
      <path d="M7.2 1.4v3.4h3.4M3.5 7.7h5.8M3.5 10.2h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function ArrowUpRight({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Testimonials() {
  const [activeFolder, setActiveFolder] = useState(null);

  useEffect(() => {
    if (!activeFolder) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveFolder(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeFolder]);

  return (
    <section className="testimonials credentials-section" id="credentials">
      <div className="testimonial-heading">
        <p>EDUCATION & CREDENTIALS</p>
        <h2>Continuous learning, validated by industry.</h2>
      </div>

      <div className="folder-grid">
        {credentialFolders.map((folder) => (
          <div className="folder-card-wrap" key={folder.id}>
            <button
              type="button"
              className="folder-card"
              onClick={() => setActiveFolder(folder)}
              aria-label={`Open ${folder.title} folder (${folder.subtitle})`}
            >
              <span className="folder-back" aria-hidden="true" />

              <span className="folder-sheets" aria-hidden="true">
                <span className="folder-sheet folder-sheet-rear">
                  <span className="sheet-icon"><DocIcon /></span>
                </span>

                <span className={`folder-sheet folder-sheet-mid sheet-${folder.previewTheme}`}>
                  {folder.previewImage ? (
                    <img src={folder.previewImage} alt="" loading="lazy" />
                  ) : (
                    <span className="sheet-preview-label">{folder.previewLabel}</span>
                  )}
                </span>

                <span className="folder-sheet folder-sheet-front">
                  <span className="sheet-icon"><DocIcon /></span>
                </span>
              </span>

              <span className="folder-front">
                <span className="folder-front-tab" aria-hidden="true">
                  <DocIcon />
                </span>
                <span className="folder-front-body">
                  <span className="folder-title">{folder.title}</span>
                  <span className="folder-arrow-btn" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </span>
              </span>
            </button>

            <div className="folder-meta">
              <span>{folder.subtitle}</span>
              <button
                type="button"
                className="folder-meta-link"
                onClick={() => setActiveFolder(folder)}
              >
                {folder.actionLabel} <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {activeFolder && (
        <div
          className="folder-modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveFolder(null);
          }}
        >
          <div
            className="folder-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="folder-modal-title"
          >
            <div className="folder-modal-header">
              <div>
                <p className="folder-modal-eyebrow">{activeFolder.subtitle}</p>
                <h3 id="folder-modal-title">{activeFolder.title}</h3>
              </div>
              <button
                type="button"
                className="folder-modal-close"
                onClick={() => setActiveFolder(null)}
                aria-label="Close folder"
              >
                ×
              </button>
            </div>

            <div className="folder-modal-list">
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
        </div>
      )}
    </section>
  );
}
