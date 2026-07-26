import './CTA.css'

function CTA() {
  return (
    <section className="cta">
      <div className="container cta__box">
        <div>
          <h2 className="cta__title">Your next module is waiting.</h2>
          <p className="cta__subtitle">Start free — upgrade only when you're ready to go further.</p>
        </div>
        <div className="cta__actions">
          <a href="#" className="btn btn-primary cta__btn">Get started for free</a>
          <a href="#" className="btn btn-ghost cta__btn cta__btn--ghost">Talk to us</a>
        </div>
      </div>
    </section>
  )
}

export default CTA
