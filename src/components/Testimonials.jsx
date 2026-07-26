import './Testimonials.css'

const TESTIMONIALS = [
  {
    quote: "I finished the React path in six weeks and used the final project to get my first dev job. The module tracker kept me honest.",
    name: 'Ishaan Kapoor',
    role: 'Frontend Developer, Zeta Labs',
  },
  {
    quote: "Most courses I'd started before this felt bloated. LearnHub's are short, specific, and every lesson ends with something I actually built.",
    name: 'Fatima Sheikh',
    role: 'Data Analyst, Northwind',
  },
  {
    quote: "The instructors clearly ship code for a living. It shows in how they explain trade-offs, not just syntax.",
    name: 'Vikram Desai',
    role: 'Cloud Engineer, Orbit Systems',
  },
]

function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Learner stories</span>
          <h2>Proof it's the process, not the motivation</h2>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((t) => (
            <blockquote className="testimonial-card" key={t.name}>
              <p className="testimonial-card__quote">“{t.quote}”</p>
              <footer className="testimonial-card__footer">
                <span className="testimonial-card__avatar" />
                <div>
                  <cite className="testimonial-card__name">{t.name}</cite>
                  <span className="testimonial-card__role">{t.role}</span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
