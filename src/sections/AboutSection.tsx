import { siteContent } from '../data/siteContent';
import { publicAsset } from '../utils/publicAsset';

export function AboutSection() {
  return (
    <section aria-labelledby="about-title" className="about-section" id="about">
      <div className="about-art-slot" aria-hidden="true">
        <img alt="" src={publicAsset('images/flowers/about-higanbana.svg')} />
      </div>
      <div className="about-content">
        <h2 id="about-title">About</h2>
        <div className="about-copy">
          <p>{siteContent.about.introduction}</p>
        </div>
      </div>
    </section>
  );
}
