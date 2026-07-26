import { Link } from 'react-router-dom'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="eyebrow">For people who finish what they start</span>
          <h1 className="hero__title">
            Learn skills that
            <br />
            <span className="hero__title-italic">actually</span> move you forward
          </h1>
          <p className="hero__subtitle">
            LearnHub pairs industry-built courses with a path that tracks your
            progress module by module — so you always know what's next, and
            why it matters.
          </p>
          <div className="hero__cta">
            <Link to="/courses" className="btn btn-primary">Browse courses</Link>
            <a href="#" className="btn btn-secondary">How it works</a>
          </div>
          <div className="hero__proof">
            <div className="hero__avatars">
              <span style={{ background: '#2451f0' }} />
              <span style={{ background: '#ffb020' }} />
              <span style={{ background: '#0a1128' }} />
            </div>
            <p>Joined by 40,000+ learners this year</p>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <svg viewBox="0 0 420 460" className="hero__path-svg">
            <path
              d="M60 40 C 220 40, 60 160, 220 180 S 380 300, 220 320 S 60 420, 220 440"
              stroke="#dbe2f5"
              strokeWidth="3"
              fill="none"
              strokeDasharray="2 12"
              strokeLinecap="round"
            />
            <path
              className="hero__path-progress"
              d="M60 40 C 220 40, 60 160, 220 180 S 380 300, 220 320"
              stroke="#2451f0"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />

            <g className="hero__node hero__node--done">
              <circle cx="60" cy="40" r="9" />
            </g>
            <g className="hero__node hero__node--done">
              <circle cx="220" cy="180" r="9" />
            </g>
            <g className="hero__node hero__node--current">
              <circle cx="220" cy="320" r="11" />
              <circle cx="220" cy="320" r="18" className="hero__node-ring" />
            </g>
            <g className="hero__node hero__node--upcoming">
              <circle cx="220" cy="440" r="9" />
            </g>

            <foreignObject x="90" y="4" width="180" height="60">
              <div className="hero__card hero__card--sm">
                <span className="hero__card-label">Module 1</span>
                <span className="hero__card-title">HTML &amp; CSS</span>
              </div>
            </foreignObject>

            <foreignObject x="248" y="150" width="170" height="60">
              <div className="hero__card hero__card--sm">
                <span className="hero__card-label">Module 4</span>
                <span className="hero__card-title">React Basics</span>
              </div>
            </foreignObject>

            <foreignObject x="40" y="290" width="180" height="72">
              <div className="hero__card hero__card--active">
                <span className="hero__card-label">In progress</span>
                <span className="hero__card-title">State &amp; Hooks</span>
                <div className="hero__card-bar">
                  <span style={{ width: '64%' }} />
                </div>
              </div>
            </foreignObject>

            <foreignObject x="248" y="410" width="170" height="60">
              <div className="hero__card hero__card--sm hero__card--muted">
                <span className="hero__card-label">Module 9</span>
                <span className="hero__card-title">Deployment</span>
              </div>
            </foreignObject>
          </svg>
        </div>
      </div>
    </section>
  )
}

export default Hero
