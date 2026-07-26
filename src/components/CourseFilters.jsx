import { CATEGORIES, LEVELS, LANGUAGES } from '../data/courses.js'
import './CourseFilters.css'

const DURATIONS = [
  { id: 'any', label: 'Any duration' },
  { id: 'short', label: 'Under 10 hours' },
  { id: 'mid', label: '10 – 20 hours' },
  { id: 'long', label: '20+ hours' },
]

const RATINGS = [
  { id: 'any', label: 'Any rating' },
  { id: '4.5', label: '4.5 & up' },
  { id: '4.0', label: '4.0 & up' },
]

const PRICES = [
  { id: 'any', label: 'Any price' },
  { id: 'under1000', label: 'Under ₹1,000' },
  { id: '1000to1500', label: '₹1,000 – ₹1,500' },
  { id: 'over1500', label: '₹1,500+' },
]

function CheckboxGroup({ title, options, selected, onToggle }) {
  return (
    <div className="filter-group">
      <h4 className="filter-group__title">{title}</h4>
      {options.map((option) => (
        <label className="filter-checkbox" key={option}>
          <input
            type="checkbox"
            checked={selected.includes(option)}
            onChange={() => onToggle(option)}
          />
          <span>{option}</span>
        </label>
      ))}
    </div>
  )
}

function RadioGroup({ title, options, selected, onSelect }) {
  return (
    <div className="filter-group">
      <h4 className="filter-group__title">{title}</h4>
      {options.map((option) => (
        <label className="filter-checkbox" key={option.id}>
          <input
            type="radio"
            checked={selected === option.id}
            onChange={() => onSelect(option.id)}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  )
}

function CourseFilters({ filters, setFilters, onClear, resultCount }) {
  const toggleInList = (key) => (value) => {
    setFilters((prev) => {
      const current = prev[key]
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
      return { ...prev, [key]: next }
    })
  }

  const setSingle = (key) => (value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <aside className="course-filters">
      <div className="course-filters__header">
        <h3>Filters</h3>
        <button className="course-filters__clear" onClick={onClear}>Clear all</button>
      </div>

      <p className="course-filters__count">{resultCount} courses found</p>

      <CheckboxGroup
        title="Category"
        options={CATEGORIES}
        selected={filters.categories}
        onToggle={toggleInList('categories')}
      />

      <CheckboxGroup
        title="Level"
        options={LEVELS}
        selected={filters.levels}
        onToggle={toggleInList('levels')}
      />

      <CheckboxGroup
        title="Language"
        options={LANGUAGES}
        selected={filters.languages}
        onToggle={toggleInList('languages')}
      />

      <RadioGroup
        title="Duration"
        options={DURATIONS}
        selected={filters.duration}
        onSelect={setSingle('duration')}
      />

      <RadioGroup
        title="Rating"
        options={RATINGS}
        selected={filters.rating}
        onSelect={setSingle('rating')}
      />

      <RadioGroup
        title="Price"
        options={PRICES}
        selected={filters.price}
        onSelect={setSingle('price')}
      />
    </aside>
  )
}

export default CourseFilters
