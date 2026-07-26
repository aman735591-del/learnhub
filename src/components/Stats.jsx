import './Stats.css'

const STATS = [
  { value: '2.4M+', label: 'Students taught' },
  { value: '1,860', label: 'Courses live' },
  { value: '540+', label: 'Expert instructors' },
  { value: '92', label: 'Countries reached' },
]

function Stats() {
  return (
    <section className="stats">
      <div className="container stats__grid">
        {STATS.map((stat) => (
          <div className="stats__item" key={stat.label}>
            <span className="stats__value">{stat.value}</span>
            <span className="stats__label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats
