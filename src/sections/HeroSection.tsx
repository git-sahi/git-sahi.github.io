import { siteContent } from '../data/siteContent';
import { publicAsset } from '../utils/publicAsset';

export function HeroSection() {
  const availableSocialLinks = siteContent.socialLinks.filter((link) => link.href.trim().length > 0);

  return (
    <section aria-labelledby="hero-title" className="hero-section">
      <div className="hero-copy">
        <p className="hero-eyebrow">Student developer</p>
        <h1 id="hero-title">{siteContent.name}</h1>
        <p className="hero-role">{siteContent.role}</p>

        {availableSocialLinks.length > 0 && (
          <ul aria-label="Social links" className="hero-social-links">
            {availableSocialLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} rel="noreferrer" target="_blank">
                  {link.label}<span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        {siteContent.resumeUrl ? (
          <a className="button button-primary resume-button" href={publicAsset(siteContent.resumeUrl)} download>
            Download my resume <DownloadIcon />
          </a>
        ) : (
          <button
            className="button button-primary resume-button"
            disabled
            title="Add your resume file to enable this download"
            type="button"
          >
            Download my resume <DownloadIcon />
          </button>
        )}
      </div>

      <div className="hero-art-slot" aria-hidden="true">
        <img alt="" src={publicAsset('images/flowers/hero-lily.svg')} />
      </div>
    </section>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 20h16" />
    </svg>
  );
}
