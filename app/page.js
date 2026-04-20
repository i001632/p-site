import DigitalTwinChat from './components/DigitalTwinChat';

const journey = [
  {
    period: '2025-Present',
    role: 'Adviser, Chairman and Non-Executive Director',
    company: 'Teneriffe Advisory, BAAS Holdings/Bolt, NiuPay Pacific, Alex Bank',
    impact:
      'Advising technology-enabled and fintech businesses on strategy, M&A, capital raising and operating performance while chairing high-growth digital and payments ventures.',
  },
  {
    period: '2019-2024',
    role: 'Chairman and Director',
    company: 'Youi Holdings and Bendigo & Adelaide Bank',
    impact:
      'Led governance, CEO succession and strategic transformation across insurance and banking organisations, including digitisation, risk enhancement and core simplification initiatives.',
  },
  {
    period: '2016-2024',
    role: 'Chairman / Non-Executive Director',
    company: 'G8 Education, Star Entertainment, Motorcycle Holdings, Government and Infrastructure Boards',
    impact:
      'Oversaw large and complex organisations through growth, turnarounds, regulation-heavy environments, property portfolio optimisation and major transformation cycles.',
  },
  {
    period: '2014-2019',
    role: 'Chairman / Director / Senior Advisor',
    company: 'Thorn Group, Kina Securities, Ernst & Young',
    impact:
      'Drove strategic resets, capital optimisation, IPO and dual-listing outcomes, acquisition integration and complex stakeholder management.',
  },
  {
    period: '2008-2014',
    role: 'Chief Executive, Suncorp Bank',
    company: 'Suncorp Group',
    impact:
      'Stabilised and rebuilt the bank through and beyond the GFC, managed a $19bn problem-loan portfolio rundown, and delivered major efficiency, distribution and growth outcomes.',
  },
  {
    period: '2003-2008',
    role: 'Group Executive Strategy',
    company: 'Suncorp Group',
    impact:
      'Led the $7.9bn Promina acquisition and integration planning, portfolio divestments, and enterprise strategy shifts across banking, insurance and wealth.',
  },
  {
    period: '1989-2003',
    role: 'Senior Leadership Roles',
    company: 'Westpac (Australia, Hong Kong, Singapore)',
    impact:
      'Built deep cross-functional leadership experience in strategy, product, marketing, credit, operations, sales and service across banking, insurance and wealth management.',
  },
];

const skills = [
  'Chief Executive Leadership',
  'Board Governance & Chairmanship',
  'Strategy and Execution',
  'M&A, IPO and Capital Markets',
  'Turnaround and Crisis Management',
  'Risk, Regulation and Government Relations',
  'Transformation, Digitisation and AI',
  'Portfolio Optimisation and Restructuring',
  'Property and Asset Strategy',
];

const projects = [
  {
    name: 'Board Strategy Notes',
    status: 'Coming Soon',
    blurb: 'Insights on governance, strategy execution and transformation leadership across complex organisations.',
    link: '#',
  },
  {
    name: 'M&A and Turnaround Case Studies',
    status: 'Coming Soon',
    blurb: 'Selected examples covering acquisition integration, portfolio restructuring and value creation.',
    link: '#',
  },
  {
    name: 'Capital and Growth Playbook',
    status: 'Coming Soon',
    blurb: 'Practical frameworks for scaling growth-oriented and private equity-backed businesses.',
    link: '#',
  },
];

export default function HomePage() {
  return (
    <main className="site-shell">
      <div className="ambient ambient-top" aria-hidden="true" />
      <div className="ambient ambient-bottom" aria-hidden="true" />

      <header className="hero section">
        <p className="eyebrow">David Foster</p>
        <h1>
          Chief Executive, Chairman
          <span>and Director for high-impact change.</span>
        </h1>
        <p className="lead">
          Highly experienced senior executive and board leader with deep expertise across financial
          services, technology-enabled growth businesses, education, retail, entertainment,
          government and infrastructure. I lead strategy, transformation and execution in complex,
          regulated and high-stakes environments.
        </p>

        <div className="cta-row">
          <a className="btn btn-primary" href="mailto:david@davidfoster.net.au">
            Contact Me
          </a>
          <a className="btn btn-ghost" href="/David_Foster_CV0426.pdf" target="_blank" rel="noreferrer">
            View CV
          </a>
        </div>

        <ul className="meta-grid" aria-label="Key profile details">
          <li>
            <strong>Based In</strong>
            <span>Brisbane, Australia</span>
          </li>
          <li>
            <strong>Focus</strong>
            <span>Strategy, Governance, Transformation and Growth</span>
          </li>
          <li>
            <strong>Leadership Scope</strong>
            <span>CEO, Chair, Director, Public and Private Enterprises</span>
          </li>
        </ul>
      </header>

      <section className="section" id="about">
        <div className="section-title-wrap">
          <p className="section-kicker">About Me</p>
          <h2>Commercially grounded leadership across strategy, governance and execution.</h2>
        </div>
        <p className="section-copy">
          I bring extensive hands-on executive and board experience spanning growth, turnaround and
          transformation cycles. My background includes leadership of large organisations,
          risk-intensive regulated sectors, capital markets activity, M&A, business integration and
          major operational and digital change programs. I am known for practical strategy and
          disciplined execution.
        </p>
        <ul className="chips" aria-label="Core strengths">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section className="section" id="journey">
        <div className="section-title-wrap">
          <p className="section-kicker">Career Journey</p>
          <h2>A track record across complex sectors, cycles and board mandates.</h2>
        </div>
        <ol className="timeline">
          {journey.map((entry) => (
            <li key={`${entry.period}-${entry.company}`}>
              <div className="timeline-meta">
                <p>{entry.period}</p>
              </div>
              <article className="timeline-card">
                <h3>{entry.role}</h3>
                <p className="timeline-company">{entry.company}</p>
                <p>{entry.impact}</p>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" id="projects">
        <div className="section-title-wrap">
          <p className="section-kicker">Projects</p>
          <h2>Selected board and leadership case stories landing soon.</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.name} className="project-card">
              <p className="status-pill">{project.status}</p>
              <h3>{project.name}</h3>
              <p>{project.blurb}</p>
              <a href={project.link} aria-disabled="true">
                Placeholder Link
              </a>
            </article>
          ))}
        </div>
      </section>

      <DigitalTwinChat />

      <footer className="section footer">
        <p>david@davidfoster.net.au</p>
        <p>+61 434 074 590</p>
      </footer>
    </main>
  );
}
