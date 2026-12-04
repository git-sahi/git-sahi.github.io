import { SkillGroupCard } from '../components/skills/SkillGroupCard';
import { skillGroups } from '../data/skills';

export function SkillsSection() {
  return (
    <section aria-labelledby="skills-title" className="skills-section" id="skills">
      <div className="skills-heading-row">
        <h2 id="skills-title">Skills</h2>
        <p>Tools and technologies I use across machine learning and web development.</p>
      </div>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <SkillGroupCard group={group} key={group.title} />
        ))}
      </div>
    </section>
  );
}
