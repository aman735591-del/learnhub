import './Categories.css'

const CATEGORIES = [
  { name: 'Web Development', count: '412 courses', icon: '</>' },
  { name: 'Artificial Intelligence', count: '286 courses', icon: '✦' },
  { name: 'Data Analytics', count: '198 courses', icon: '▤' },
  { name: 'Cloud Computing', count: '167 courses', icon: '☁' },
  { name: 'Cyber Security', count: '134 courses', icon: '⌂' },
  { name: 'DevOps', count: '121 courses', icon: '∞' },
]

function Categories() {
  return (
    <section className="categories" id="categories">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Explore</span>
          <h2>Six fields. One clear path through each.</h2>
        </div>

        <div className="categories__grid">
          {CATEGORIES.map((cat) => (
            <a href="#" className="category-card" key={cat.name}>
              <span className="category-card__icon">{cat.icon}</span>
              <span className="category-card__name">{cat.name}</span>
              <span className="category-card__count">{cat.count}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
