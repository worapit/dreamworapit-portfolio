import './resume-print.css';
import PrintButton from './PrintButton';

export const metadata = { robots: { index: false, follow: false } };

const LINKS = {
  portfolio: { label: 'w0rapit.com', href: 'https://w0rapit.com' },
  email: { label: 'worapit.m@gmail.com', href: 'mailto:worapit.m@gmail.com' },
  phone: { label: '+66 98 818 7969', href: 'tel:+66988187969' },
  linkedin: { label: 'linkedin.com/in/worapit', href: 'https://linkedin.com/in/worapit' },
};

const EXPERIENCE = [
  {
    company: 'Livinginsider',
    role: 'UX/UI Designer',
    date: 'Sep 2025 – Present',
    bullets: [
      <>Built a <strong>40+ component design system</strong> adopted across web and mobile products, replacing fragmented one-off styling and reducing design-to-development handoff time.</>,
      <>Simplified <strong>property listing workflows</strong> across web and mobile by redesigning MyStock’s posting experience for agents managing <strong>50–200+ listings each</strong>, eliminating context-switching between disconnected tools.</>,
      <>Designing <strong>AI-powered search and content generation</strong> features to reduce friction in property discovery and listing creation.</>,
      // Mock placeholder bullets — lorem ipsum, replace with real content.
      'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt.',
      'Culpa qui officia deserunt mollit anim id est laborum sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
    ],
  },
  {
    // ponytail: placeholders, not invented facts. Dates and bullets
    // are waiting on Dream — see CONTENT-TODO.md.
    company: 'THAI Catering',
    role: 'UX/UI Designer (Freelance)',
    date: '[dates]',
    bullets: [
      '[What you designed for THAI Catering, and what it changed.]',
    ],
  },
  {
    company: 'Engineering Student Development Unit, CMU',
    role: 'UX/UI Designer (Freelance)',
    date: 'Nov 2024 – Mar 2025',
    bullets: [
      <>Conducted user interviews and gathered requirements for <strong>weekly stakeholder design reviews</strong>, ensuring alignment between user needs and product goals.</>,
      <>Designed and developed responsive mobile and desktop interfaces for a <strong>real-time queue system</strong>, improving flow efficiency for approximately <strong>530 students and staff</strong>.</>,
      <>Achieved a <strong>4.9/5 user satisfaction score</strong> from over 530 users through real-world testing, using feedback to improve cross-device usability and overall system accessibility.</>,
    ],
  },
];

const SKILLS = [
  { label: 'Design', list: 'UX Research • Interaction Design • Product Thinking • Information Architecture • Visual Design • Design Systems • Design Tokens • Responsive Design • Usability Testing' },
  { label: 'Tools', list: 'Figma • FigJam • Framer • Jira • Notion • ClickUp • VS Code • Miro' },
  { label: 'Frontend', list: 'HTML • CSS • React • Next.js • Tailwind CSS • TypeScript' },
  { label: 'AI Workflow', list: 'Generative AI • ChatGPT • Claude • Gemini • v0 • Stitch' },
  { label: 'Languages', list: 'Thai (Native) • English (Professional Working Proficiency, TOEIC 735)' },
];

export default function ResumePrintPage() {
  return (
    <div className="resume-print">
      <PrintButton />

      <div className="resume-print__page">

        <header className="r-header">
          <div className="r-header__block">
            <div className="r-header__bigname">Worapitcha Muangyot</div>
            <div className="r-header__contact-row">
              <span>Email: </span><a href={LINKS.email.href}>{LINKS.email.label}</a>
              <span aria-hidden="true"> | </span>
              <span>Tel: </span><a href={LINKS.phone.href}>{LINKS.phone.label}</a>
              <span aria-hidden="true"> | </span>
              <span>Location: Thailand</span>
              <span aria-hidden="true"> | </span>
              <a href={LINKS.linkedin.href}>LinkedIn</a>
              <span aria-hidden="true"> | </span>
              <a href={LINKS.portfolio.href}>Portfolio</a>
            </div>
          </div>
        </header>

        <section className="r-section">
          <h2 className="r-section__title">Experience</h2>
          <div className="r-exp-list">
            {EXPERIENCE.map((job) => (
              <div className="r-exp-item" key={job.company}>
                <div className="r-exp-item__head">
                  <span><strong>{job.company}</strong>, {job.role}</span>
                  <span className="r-exp-item__date">{job.date}</span>
                </div>
                <ul className="r-bullets">
                  {job.bullets.map((b, i) => (
                    <li key={i}><span className="r-bullets__marker" aria-hidden="true">•</span>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Project — hidden on request, kept so it can be
            switched back on by deleting this comment wrapper. */}
        {false && (
          <section className="r-section">
            <h2 className="r-section__title">Selected Project</h2>
            <div className="r-exp-item">
              <div className="r-exp-item__head">
                <span><strong>ScoreOBE+</strong>, UX/UI Designer, Frontend Developer</span>
                <span className="r-exp-item__date">Nov 2023 – Mar 2025</span>
              </div>
              <ul className="r-bullets">
                <li><span className="r-bullets__marker" aria-hidden="true">•</span>Designed an outcome-based education platform that transformed a complex accreditation framework into guided workflows for <strong>800+ students, instructors, and administrators</strong>, replacing fragmented spreadsheets and email-based processes.</li>
                <li><span className="r-bullets__marker" aria-hidden="true">•</span>Following successful pilot testing and stakeholder validation, the project was presented to <strong>Rajamangala University of Technology Lanna</strong> as a potential institutional solution.</li>
              </ul>
            </div>
          </section>
        )}

        <section className="r-section">
          <h2 className="r-section__title">Education</h2>
          <div className="r-exp-item">
            <div className="r-exp-item__head">
              <span><strong>Bachelor of Engineering in Computer Engineering</strong>, First Class Honors</span>
              <span className="r-exp-item__date">2021 – 2025</span>
            </div>
            <div className="r-exp-item__subhead">
              <span className="r-exp-item__role">Chiang Mai University</span>
            </div>
          </div>
        </section>

        <section className="r-section">
          <h2 className="r-section__title">Skills</h2>
          <div className="r-skills">
            {SKILLS.map((s) => (
              <p key={s.label}><strong>{s.label}:</strong> {s.list}</p>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
