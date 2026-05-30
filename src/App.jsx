import profileImage from "./assets/profile.png";

export default function App() {
  const links = {
    linkedin: "https://www.linkedin.com/in/venkat-arunn-chejeti-93442b385/",
    github: "https://github.com/venkatarunnreddy4518",
  };

  const skills = [
    "Python",
    "Machine Learning",
    "Data Analysis",
    "AI/ML",
    "React",
    "JavaScript",
    "Problem Solving",
    "Software Development",
  ];

  const projects = [
    {
      title: "ML Pattern Lab",
      description:
        "A practical experimentation space for training, comparing, and explaining machine learning models on real-world datasets.",
      tags: ["Python", "scikit-learn", "EDA"],
      link: links.github,
    },
    {
      title: "Data Signal Dashboard",
      description:
        "A focused analytics interface that turns messy data into readable trends, insights, and decision-ready visual summaries.",
      tags: ["Pandas", "Visualization", "Analytics"],
      link: links.github,
    },
    {
      title: "AI Study Companion",
      description:
        "A concept project for organizing notes, questions, and learning checkpoints around AI/ML coursework and self-study.",
      tags: ["AI", "React", "Learning Tools"],
      link: links.github,
    },
  ];

  const timeline = [
    {
      year: "2024 - Present",
      role: "B.Tech CSE, AI & ML",
      place: "ICFAI Foundation for Higher Education, Hyderabad",
      note: "Building a strong foundation in intelligent systems, programming, statistics, and practical software development.",
    },
    {
      year: "2025 - Present",
      role: "Independent Project Builder",
      place: "Python, ML, and Data Analysis",
      note: "Creating portfolio projects that connect classroom ideas with usable tools and real-world problem solving.",
    },
    {
      year: "Open to Work",
      role: "AI/ML Learning Opportunities",
      place: "Hyderabad / Remote",
      note: "Looking for internships, collaborations, and technical communities where curiosity can turn into shipped work.",
    },
  ];

  return (
    <main className="portfolio-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Grotesk:wght@400;500;600;700&display=swap');

        :root {
          --bg: #070806;
          --panel: #11140f;
          --panel-2: #171b15;
          --ink: #f4f1e8;
          --muted: #a7afa2;
          --line: rgba(244, 241, 232, 0.14);
          --accent: #d7ff3f;
          --accent-2: #00d1b2;
          --hot: #ff6b35;
          --shadow: rgba(0, 0, 0, 0.45);
        }

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background:
            radial-gradient(circle at 12% 18%, rgba(215, 255, 63, 0.11), transparent 28rem),
            radial-gradient(circle at 86% 10%, rgba(0, 209, 178, 0.1), transparent 24rem),
            linear-gradient(135deg, #070806 0%, #0b100b 48%, #050605 100%);
          color: var(--ink);
          font-family: "Space Grotesk", system-ui, sans-serif;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button,
        input,
        textarea {
          font: inherit;
        }

        .portfolio-shell {
          min-height: 100vh;
          overflow: hidden;
          position: relative;
        }

        .grain {
          pointer-events: none;
          position: fixed;
          inset: 0;
          z-index: 0;
          opacity: 0.22;
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
          background-size: 42px 42px;
          mask-image: linear-gradient(to bottom, black, transparent 92%);
        }

        .nav {
          align-items: center;
          backdrop-filter: blur(18px);
          background: rgba(7, 8, 6, 0.76);
          border-bottom: 1px solid var(--line);
          display: flex;
          gap: 1rem;
          justify-content: space-between;
          padding: 1rem clamp(1rem, 4vw, 4rem);
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .mark {
          align-items: center;
          display: flex;
          gap: 0.75rem;
          font-weight: 700;
          letter-spacing: 0;
        }

        .mark-icon {
          align-items: center;
          background: var(--accent);
          color: #10120b;
          display: inline-flex;
          height: 2.35rem;
          justify-content: center;
          width: 2.35rem;
          font-family: "Archivo Black", sans-serif;
          transform: rotate(-8deg);
        }

        .nav-links {
          display: flex;
          gap: clamp(0.7rem, 2vw, 1.8rem);
          color: var(--muted);
          font-size: 0.95rem;
        }

        .nav-links a {
          position: relative;
          transition: color 180ms ease;
        }

        .nav-links a::after {
          background: var(--accent);
          bottom: -0.35rem;
          content: "";
          height: 2px;
          left: 0;
          position: absolute;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 180ms ease;
          width: 100%;
        }

        .nav-links a:hover {
          color: var(--ink);
        }

        .nav-links a:hover::after {
          transform: scaleX(1);
        }

        section {
          position: relative;
          z-index: 1;
        }

        .hero {
          align-items: center;
          display: grid;
          gap: clamp(2rem, 5vw, 5rem);
          grid-template-columns: minmax(0, 1fr) minmax(20rem, 0.9fr);
          min-height: calc(100vh - 72px);
          padding: clamp(3rem, 8vw, 7rem) clamp(1rem, 4vw, 4rem) 4rem;
        }

        .hero-copy {
          align-self: center;
          max-width: 58rem;
        }

        .eyebrow {
          align-items: center;
          color: var(--accent);
          display: inline-flex;
          font-size: 0.92rem;
          font-weight: 700;
          gap: 0.6rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .eyebrow::before {
          background: var(--accent);
          content: "";
          display: inline-block;
          height: 0.65rem;
          width: 0.65rem;
        }

        h1 {
          font-family: "Archivo Black", Impact, sans-serif;
          font-size: clamp(3.5rem, 11vw, 9.8rem);
          letter-spacing: 0;
          line-height: 0.86;
          margin: 1.2rem 0 1.4rem;
          max-width: 11ch;
          text-transform: uppercase;
        }

        .title-line {
          align-items: flex-start;
          color: var(--muted);
          display: grid;
          font-size: clamp(1.1rem, 2.4vw, 1.55rem);
          gap: 1rem;
          grid-template-columns: 4rem minmax(0, 38rem);
          line-height: 1.5;
          margin: 0 0 2rem;
        }

        .title-line span {
          background: var(--hot);
          display: block;
          height: 0.25rem;
          margin-top: 0.72rem;
          width: 100%;
        }

        .cta-row,
        .social-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
        }

        .btn {
          align-items: center;
          border: 1px solid var(--line);
          display: inline-flex;
          font-weight: 800;
          gap: 0.55rem;
          justify-content: center;
          min-height: 3.2rem;
          padding: 0.9rem 1.15rem;
          transition: transform 180ms ease, border-color 180ms ease, background 180ms ease, color 180ms ease;
        }

        .btn:hover {
          transform: translateY(-3px);
        }

        .btn.primary {
          background: var(--accent);
          color: #0b0d06;
        }

        .btn.secondary {
          background: rgba(244, 241, 232, 0.05);
          color: var(--ink);
        }

        .btn.secondary:hover {
          border-color: var(--accent-2);
        }

        .hero-visual {
          align-self: center;
          display: grid;
          min-height: clamp(24rem, 44vw, 36rem);
          place-items: center;
          position: relative;
        }

        .hero-visual::before {
          background:
            linear-gradient(90deg, rgba(215, 255, 63, 0.22) 1px, transparent 1px),
            linear-gradient(rgba(215, 255, 63, 0.22) 1px, transparent 1px);
          background-size: 4.5rem 4.5rem;
          content: "";
          inset: 4% 0 0 4%;
          opacity: 0.16;
          position: absolute;
          transform: rotate(-4deg);
        }

        .orbit {
          border: 1.5px dashed rgba(215, 255, 63, 0.72);
          border-radius: 50%;
          height: clamp(18rem, 31vw, 27rem);
          position: absolute;
          width: clamp(27rem, 43vw, 39rem);
        }

        .orbit.one {
          transform: rotate(28deg);
        }

        .orbit.two {
          border-color: rgba(0, 209, 178, 0.58);
          transform: rotate(-28deg);
        }

        .portrait-wrap {
          aspect-ratio: 1;
          background:
            radial-gradient(circle at 58% 42%, rgba(215, 255, 63, 0.18), transparent 0 54%),
            var(--accent-2);
          border-radius: 50%;
          box-shadow:
            0 32px 100px rgba(0, 0, 0, 0.45),
            0 0 0 1px rgba(215, 255, 63, 0.35);
          overflow: hidden;
          position: relative;
          width: min(78vw, 25rem);
          z-index: 2;
        }

        .portrait-wrap::before {
          border: 1px solid rgba(244, 241, 232, 0.42);
          border-radius: inherit;
          content: "";
          inset: 0.85rem;
          position: absolute;
          z-index: 2;
        }

        .portrait-wrap img {
          filter: saturate(1.02) contrast(1.05);
          height: 100%;
          object-fit: cover;
          object-position: center top;
          transition: transform 500ms ease, filter 500ms ease;
          width: 100%;
        }

        .hero-visual:hover .portrait-wrap img {
          filter: saturate(1.12) contrast(1.1);
          transform: scale(1.04);
        }

        .status-strip {
          align-items: center;
          background: rgba(7, 8, 6, 0.82);
          border: 1px solid var(--line);
          bottom: 0;
          box-shadow: 0 20px 70px rgba(0, 0, 0, 0.34);
          backdrop-filter: blur(18px);
          display: grid;
          gap: 1rem;
          grid-template-columns: 1fr auto;
          left: 50%;
          padding: 1rem 1.1rem;
          position: absolute;
          transform: translateX(-50%);
          width: min(95%, 31rem);
          z-index: 3;
        }

        .status-strip strong {
          display: block;
          font-size: 1.1rem;
        }

        .status-strip span {
          color: var(--muted);
          font-size: 0.94rem;
        }

        .signal {
          align-items: center;
          background: rgba(0, 209, 178, 0.12);
          border: 1px solid rgba(0, 209, 178, 0.38);
          color: var(--accent-2);
          display: inline-flex;
          font-size: 0.82rem;
          font-weight: 700;
          height: 2.25rem;
          padding: 0 0.75rem;
        }

        .content-grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: 0.45fr 1fr;
          padding: 4rem clamp(1rem, 4vw, 4rem);
        }

        .section-label {
          color: var(--accent);
          font-family: "Archivo Black", sans-serif;
          font-size: clamp(2rem, 5vw, 4.5rem);
          line-height: 0.92;
          margin: 0;
          max-width: 8ch;
          text-transform: uppercase;
        }

        .section-body {
          border-top: 1px solid var(--line);
          padding-top: 1.3rem;
        }

        .bio {
          color: #d8ded3;
          font-size: clamp(1.05rem, 2vw, 1.35rem);
          line-height: 1.65;
          margin: 0 0 1.6rem;
          max-width: 58rem;
        }

        .badge-wall {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
        }

        .badge {
          background: rgba(244, 241, 232, 0.06);
          border: 1px solid var(--line);
          color: var(--ink);
          font-size: 0.92rem;
          font-weight: 700;
          padding: 0.65rem 0.8rem;
          transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
        }

        .badge:hover {
          background: rgba(215, 255, 63, 0.12);
          border-color: rgba(215, 255, 63, 0.46);
          transform: translateY(-2px);
        }

        .project-grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .project-card {
          background: var(--panel);
          border: 1px solid var(--line);
          display: flex;
          flex-direction: column;
          min-height: 22rem;
          padding: 1.2rem;
          position: relative;
          transition: transform 220ms ease, border-color 220ms ease, background 220ms ease;
        }

        .project-card::before {
          background: var(--hot);
          content: "";
          height: 0.35rem;
          left: 1.2rem;
          position: absolute;
          top: 1.2rem;
          width: 2.5rem;
        }

        .project-card:hover {
          background: var(--panel-2);
          border-color: rgba(215, 255, 63, 0.5);
          transform: translateY(-0.45rem);
        }

        .project-card h3 {
          font-family: "Archivo Black", sans-serif;
          font-size: clamp(1.55rem, 3vw, 2.2rem);
          line-height: 1;
          margin: 3.2rem 0 1rem;
          text-transform: uppercase;
        }

        .project-card p {
          color: var(--muted);
          line-height: 1.55;
          margin: 0 0 1.2rem;
        }

        .tag-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          margin-top: auto;
          padding-top: 1rem;
        }

        .tag-row span {
          border: 1px solid rgba(0, 209, 178, 0.32);
          color: var(--accent-2);
          font-size: 0.78rem;
          font-weight: 700;
          padding: 0.42rem 0.55rem;
        }

        .project-link {
          color: var(--accent);
          display: inline-flex;
          font-weight: 800;
          margin-top: 1.3rem;
        }

        .timeline {
          display: grid;
          gap: 0;
        }

        .timeline-item {
          border-left: 1px solid var(--line);
          display: grid;
          gap: 1rem;
          grid-template-columns: 12rem minmax(0, 1fr);
          padding: 0 0 2rem 1.4rem;
          position: relative;
        }

        .timeline-item::before {
          background: var(--accent);
          content: "";
          height: 0.75rem;
          left: -0.4rem;
          position: absolute;
          top: 0.15rem;
          width: 0.75rem;
        }

        .timeline-year {
          color: var(--accent-2);
          font-weight: 800;
        }

        .timeline-copy h3 {
          font-size: 1.35rem;
          margin: 0 0 0.3rem;
        }

        .timeline-copy strong {
          color: var(--muted);
          display: block;
          margin-bottom: 0.55rem;
        }

        .timeline-copy p {
          color: #d0d6cc;
          line-height: 1.55;
          margin: 0;
        }

        .contact-panel {
          background:
            linear-gradient(135deg, rgba(215, 255, 63, 0.12), transparent 40%),
            var(--panel);
          border: 1px solid var(--line);
          display: grid;
          gap: 2rem;
          grid-template-columns: 0.85fr 1fr;
          padding: clamp(1.2rem, 4vw, 2rem);
        }

        .contact-panel h3 {
          font-family: "Archivo Black", sans-serif;
          font-size: clamp(2rem, 5vw, 4rem);
          line-height: 0.95;
          margin: 0 0 1rem;
          text-transform: uppercase;
        }

        .contact-panel p {
          color: var(--muted);
          line-height: 1.6;
          margin: 0 0 1.5rem;
        }

        form {
          display: grid;
          gap: 0.8rem;
        }

        input,
        textarea {
          background: rgba(7, 8, 6, 0.72);
          border: 1px solid var(--line);
          color: var(--ink);
          min-height: 3.15rem;
          outline: none;
          padding: 0.9rem 1rem;
          transition: border-color 180ms ease, box-shadow 180ms ease;
        }

        textarea {
          min-height: 8rem;
          resize: vertical;
        }

        input:focus,
        textarea:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(215, 255, 63, 0.12);
        }

        .footer {
          color: var(--muted);
          padding: 2rem clamp(1rem, 4vw, 4rem) 3rem;
          position: relative;
          z-index: 1;
        }

        .reveal {
          animation: rise-in 700ms ease both;
        }

        .reveal:nth-child(2) {
          animation-delay: 80ms;
        }

        .reveal:nth-child(3) {
          animation-delay: 160ms;
        }

        @supports (animation-timeline: view()) {
          .scroll-reveal {
            animation: view-rise both;
            animation-range: entry 8% cover 34%;
            animation-timeline: view();
          }
        }

        @keyframes rise-in {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes view-rise {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 900px) {
          .nav {
            align-items: flex-start;
            flex-direction: column;
          }

          .hero,
          .content-grid,
          .contact-panel {
            grid-template-columns: 1fr;
          }

          .hero {
            padding-top: 2.5rem;
          }

          .hero-visual {
            min-height: 27rem;
          }

          .project-grid {
            grid-template-columns: 1fr;
          }

          .timeline-item {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 560px) {
          .nav-links {
            display: none;
          }

          h1 {
            font-size: clamp(3rem, 20vw, 5.8rem);
          }

          .title-line {
            grid-template-columns: 2.5rem 1fr;
          }

          .btn {
            width: 100%;
          }

          .content-grid {
            padding-block: 3rem;
          }
        }
      `}</style>

      <div className="grain" />

      <nav className="nav" aria-label="Primary navigation">
        <a className="mark" href="#top" aria-label="Venkat Arunn home">
          <span className="mark-icon">V</span>
          <span>Venkat Arunn</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#timeline">Timeline</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <span className="eyebrow reveal">CSE AI & ML Student</span>
          <h1 className="reveal">Venkat Arunn Chejeti</h1>
          <p className="title-line reveal">
            <span />
            Python-minded machine learning learner building sharp, useful tools from data, code, and curiosity in Hyderabad.
          </p>
          <div className="cta-row reveal">
            <a className="btn primary" href="#projects">
              View Work
            </a>
            <a className="btn secondary" href="#contact">
              Contact Me
            </a>
          </div>
        </div>

        <aside className="hero-visual reveal" aria-label="Profile snapshot">
          <span className="orbit one" aria-hidden="true" />
          <span className="orbit two" aria-hidden="true" />
          <div className="portrait-wrap">
            <img
              src={profileImage}
              alt="Venkat Arunn Chejeti"
            />
          </div>
          <div className="status-strip">
            <div>
              <strong>AI/ML + Data Analysis</strong>
              <span>ICFAI University, Hyderabad</span>
            </div>
            <span className="signal">Open to work</span>
          </div>
        </aside>
      </section>

      <section className="content-grid scroll-reveal" id="about">
        <h2 className="section-label">About</h2>
        <div className="section-body">
          <p className="bio">
            I am currently pursuing Computer Science Engineering with a specialization in Artificial Intelligence and Machine Learning at ICFAI University, Hyderabad. I enjoy coding as a craft, building projects that help me explore machine learning, problem-solving, and software development while steadily improving my technical foundation.
          </p>
          <div className="badge-wall" aria-label="Skills and technology stack">
            {skills.map((skill) => (
              <span className="badge" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="content-grid scroll-reveal" id="projects">
        <h2 className="section-label">Selected Work</h2>
        <div className="section-body">
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                  Explore on GitHub
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-grid scroll-reveal" id="timeline">
        <h2 className="section-label">Timeline</h2>
        <div className="section-body timeline">
          {timeline.map((item) => (
            <article className="timeline-item" key={`${item.year}-${item.role}`}>
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-copy">
                <h3>{item.role}</h3>
                <strong>{item.place}</strong>
                <p>{item.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-grid scroll-reveal" id="contact">
        <h2 className="section-label">Contact</h2>
        <div className="section-body">
          <div className="contact-panel">
            <div>
              <h3>Build, learn, repeat.</h3>
              <p>
                I am open to internships, AI/ML learning opportunities, collaborations, and project conversations.
              </p>
              <div className="social-row">
                <a className="btn secondary" href={links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a className="btn secondary" href={links.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </div>
            <form>
              <input aria-label="Your name" placeholder="Your name" type="text" />
              <input aria-label="Your email" placeholder="Your email" type="email" />
              <textarea aria-label="Message" placeholder="Tell me about the opportunity" />
              <button className="btn primary" type="button">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        (c) 2026 Venkat Arunn Chejeti. Designed for curious systems and useful code.
      </footer>
    </main>
  );
}
