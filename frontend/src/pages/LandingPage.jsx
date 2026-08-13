import { Link } from 'react-router-dom';
import {
  ArrowRight,
  GraduationCap,
  Upload,
  MessageSquare,
  BookOpen,
  Zap,
  Shield,
  Search,
  FileText,
  ChevronRight,
  Check,
  X,
  Database,
} from 'lucide-react';
import './LandingPage.css';

const STEPS = [
  {
    number: '01',
    icon: GraduationCap,
    title: 'Add an Institution',
    desc: 'Create a profile for any university or school you want to explore.',
  },
  {
    number: '02',
    icon: Upload,
    title: 'Upload Documents',
    desc: 'Drop in PDFs — prospectuses, handbooks, course catalogs, anything.',
  },
  {
    number: '03',
    icon: MessageSquare,
    title: 'Ask Questions',
    desc: 'Chat naturally. The AI reads your documents and answers with exact citations.',
  },
];

const COMPARE = [
  {
    problem: 'May hallucinate or make up facts',
    solution: 'Answers grounded only in your uploaded documents',
  },
  {
    problem: "Doesn't know your latest prospectus or handbook",
    solution: 'Upload any private PDF — even restricted institutional content',
  },
  {
    problem: 'No way to verify where an answer came from',
    solution: 'Every answer cites the exact document and page number',
  },
  {
    problem: 'All topics mixed into one chat context',
    solution: 'Isolated knowledge base per institution — no cross-contamination',
  },
];

const BENEFITS = [
  {
    icon: Shield,
    title: 'Zero hallucinations',
    desc: "The AI only answers from documents you upload. If it's not in your PDFs, it won't guess.",
  },
  {
    icon: FileText,
    title: 'Page-level citations',
    desc: 'Every answer includes the source document and exact page number so you can verify instantly.',
  },
  {
    icon: Database,
    title: 'Private & isolated',
    desc: "Each institution gets its own knowledge base. University A's documents never bleed into University B.",
  },
  {
    icon: Search,
    title: 'Semantic understanding',
    desc: 'Finds relevant content even when phrased differently — because it understands meaning, not just keywords.',
  },
];

export default function LandingPage() {
  return (
    <div className="landing">

      {/* ── Animated background ── */}
      <div className="landing-bg" aria-hidden="true">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
        <div className="bg-orb bg-orb-4" />
        <div className="bg-grid" />
      </div>

      {/* ── Hero ── */}
      <section className="landing-hero">
        <div className="landing-container">
          <div className="hero-badge">
            <Zap size={12} />
            RAG-Powered Academic Assistant
          </div>

          <h1 className="hero-title">
            Ask anything about
            <span className="hero-accent"> any university</span>
          </h1>

          <p className="hero-sub">
            Upload academic PDFs and get instant, cited answers from an AI that
            only reads your documents — not the internet.
          </p>

          <div className="hero-actions">
            <Link to="/institutions" className="btn btn-primary btn-xl">
              Start Exploring
              <ArrowRight size={17} />
            </Link>
            <a href="#how-it-works" className="btn btn-secondary btn-lg">
              See how it works
            </a>
          </div>

          <div className="hero-trust">
            {['No account required', 'Source citations on every answer', 'Your documents stay private'].map((t) => (
              <span className="hero-trust-item" key={t}>
                <Check size={13} strokeWidth={2.5} />
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="hero-glow" aria-hidden="true" />
      </section>

      {/* ── Comparison ── */}
      <section className="landing-section landing-section-alt" id="why">
        <div className="landing-container">
          <div className="section-header">
            <span className="section-label">Why Academa</span>
            <h2 className="section-title">Built for accuracy, not just speed</h2>
            <p className="section-sub">
              Generic AI chat is powerful — but it guesses. Academa only answers from
              documents you control.
            </p>
          </div>

          <div className="compare-card">
            <div className="compare-col compare-col-bad">
              <div className="compare-col-header">
                <MessageSquare size={15} />
                Generic AI Chat
              </div>
              <ul className="compare-list">
                {COMPARE.map((c, i) => (
                  <li key={i} className="compare-item compare-item-bad">
                    <X size={14} strokeWidth={2.5} className="compare-icon-bad" />
                    <span>{c.problem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="compare-divider">
              <ArrowRight size={20} />
            </div>

            <div className="compare-col compare-col-good">
              <div className="compare-col-header compare-col-header-good">
                <Zap size={15} />
                Academa
              </div>
              <ul className="compare-list">
                {COMPARE.map((c, i) => (
                  <li key={i} className="compare-item compare-item-good">
                    <Check size={14} strokeWidth={2.5} className="compare-icon-good" />
                    <span>{c.solution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="landing-section" id="how-it-works">
        <div className="landing-container">
          <div className="section-header">
            <span className="section-label">How it works</span>
            <h2 className="section-title">From upload to answer in minutes</h2>
            <p className="section-sub">
              No complex setup. No API keys to configure. Just upload and ask.
            </p>
          </div>

          <div className="steps-grid">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div className="step-card" key={i}>
                  <div className="step-number">{step.number}</div>
                  <div className="step-icon-wrap">
                    <Icon size={22} />
                  </div>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-desc">{step.desc}</p>
                  {i < STEPS.length - 1 && (
                    <ChevronRight className="step-arrow" size={20} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section className="landing-section landing-section-alt">
        <div className="landing-container">
          <div className="section-header">
            <span className="section-label">Features</span>
            <h2 className="section-title">Everything you need, nothing you don't</h2>
            <p className="section-sub">
              Purpose-built for academic research — not a general-purpose chatbot.
            </p>
          </div>

          <div className="features-grid">
            {BENEFITS.map((f, i) => {
              const Icon = f.icon;
              return (
                <div className="feature-card card" key={i}>
                  <div className="card-body">
                    <div className="feature-icon">
                      <Icon size={19} />
                    </div>
                    <h3 className="feature-title">{f.title}</h3>
                    <p className="feature-desc">{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Demo preview ── */}
      <section className="landing-section">
        <div className="landing-container">
          <div className="section-header">
            <span className="section-label">In action</span>
            <h2 className="section-title">See it working</h2>
            <p className="section-sub">Real question, real citation, zero guessing.</p>
          </div>

          <div className="demo-window card">
            <div className="demo-titlebar">
              <div className="demo-dots">
                <span /><span /><span />
              </div>
              <span className="demo-url">academa · University of Colombo · Chat</span>
            </div>
            <div className="demo-body">
              <div className="demo-msg demo-msg-user">
                <div className="demo-avatar demo-avatar-user">U</div>
                <div className="demo-bubble">
                  What engineering programs does the Faculty of Engineering offer?
                </div>
              </div>
              <div className="demo-msg demo-msg-ai">
                <div className="demo-avatar demo-avatar-ai">
                  <Zap size={12} />
                </div>
                <div className="demo-content">
                  <div className="demo-bubble demo-bubble-ai">
                    The Faculty of Engineering offers four-year BSc programs in{' '}
                    <strong>Civil Engineering</strong>,{' '}
                    <strong>Electrical & Electronic Engineering</strong>, and{' '}
                    <strong>Mechanical Engineering</strong>. All programs are accredited by the
                    Institution of Engineers Sri Lanka (IESL).
                  </div>
                  <div className="demo-source">
                    <FileText size={11} />
                    Prospectus_2024.pdf · Page 12 · 94% match
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="landing-cta">
        <div className="landing-container">
          <div className="cta-box">
            <div className="cta-icon">
              <GraduationCap size={28} />
            </div>
            <h2 className="cta-title">Ready to get accurate answers?</h2>
            <p className="cta-sub">
              Add your first institution and upload a PDF. Your first cited answer
              is minutes away.
            </p>
            <Link to="/institutions" className="btn btn-primary btn-xl">
              Get Started Free
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="landing-footer">
        <div className="landing-container">
          <div className="footer-inner">
            <div className="footer-brand">
              <GraduationCap size={15} />
              <span>Academa</span>
            </div>
            <p className="footer-copy">
              Academic AI Assistant · Built with RAG + Vector DB
            </p>
            <nav className="footer-nav">
              <Link to="/institutions">Institutions</Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
