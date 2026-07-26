import { useMemo, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import CourseFilters from '../components/CourseFilters.jsx'
import CourseCard from '../components/CourseCard.jsx'
import { COURSES } from '../data/courses.js'
import './Courses.css'

const PAGE_SIZE = 9

const DEFAULT_FILTERS = {
  categories: [],
  levels: [],
  languages: [],
  duration: 'any',
  rating: 'any',
  price: 'any',
}

function matchesDuration(hours, key) {
  if (key === 'short') return hours < 10
  if (key === 'mid') return hours >= 10 && hours <= 20
  if (key === 'long') return hours > 20
  return true
}

function matchesRating(rating, key) {
  if (key === '4.5') return rating >= 4.5
  if (key === '4.0') return rating >= 4.0
  return true
}

function matchesPrice(price, key) {
  if (key === 'under1000') return price < 1000
  if (key === '1000to1500') return price >= 1000 && price <= 1500
  if (key === 'over1500') return price > 1500
  return true
}

function Courses() {
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [sortBy, setSortBy] = useState('popular')
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let result = COURSES.filter((course) => {
      const searchMatch = course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.instructor.toLowerCase().includes(search.toLowerCase())
      const categoryMatch = filters.categories.length === 0 || filters.categories.includes(course.category)
      const levelMatch = filters.levels.length === 0 || filters.levels.includes(course.level)
      const languageMatch = filters.languages.length === 0 || filters.languages.includes(course.language)
      const durationMatch = matchesDuration(course.durationHours, filters.duration)
      const ratingMatch = matchesRating(course.rating, filters.rating)
      const priceMatch = matchesPrice(course.price, filters.price)

      return searchMatch && categoryMatch && levelMatch && languageMatch && durationMatch && ratingMatch && priceMatch
    })

    if (sortBy === 'popular') result = [...result].sort((a, b) => b.students - a.students)
    if (sortBy === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)
    if (sortBy === 'priceLow') result = [...result].sort((a, b) => a.price - b.price)
    if (sortBy === 'priceHigh') result = [...result].sort((a, b) => b.price - a.price)

    return result
  }, [search, filters, sortBy])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const updateFilters = (updater) => {
    setFilters(updater)
    setPage(1)
  }

  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS)
    setSearch('')
    setPage(1)
  }

  return (
    <>
      <Navbar />
      <main className="courses-page">
        <div className="container">
          <div className="courses-page__header">
            <span className="eyebrow">Catalog</span>
            <h1>Find the course that fits where you're headed</h1>
            <div className="courses-search">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Search courses or instructors..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              />
            </div>
          </div>

          <div className="courses-page__layout">
            <CourseFilters
              filters={filters}
              setFilters={updateFilters}
              onClear={clearFilters}
              resultCount={filtered.length}
            />

            <div className="courses-page__results">
              <div className="courses-toolbar">
                <span className="courses-toolbar__count">
                  Showing {paginated.length ? (page - 1) * PAGE_SIZE + 1 : 0}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
                </span>

                <div className="courses-toolbar__controls">
                  <select
                    className="courses-toolbar__sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="popular">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                    <option value="priceLow">Price: Low to High</option>
                    <option value="priceHigh">Price: High to Low</option>
                  </select>

                  <div className="courses-toolbar__view">
                    <button
                      className={view === 'grid' ? 'is-active' : ''}
                      onClick={() => setView('grid')}
                      aria-label="Grid view"
                    >
                      ▦
                    </button>
                    <button
                      className={view === 'list' ? 'is-active' : ''}
                      onClick={() => setView('list')}
                      aria-label="List view"
                    >
                      ☰
                    </button>
                  </div>
                </div>
              </div>

              {paginated.length === 0 ? (
                <div className="courses-empty">
                  <p>No courses match these filters.</p>
                  <button className="btn btn-secondary" onClick={clearFilters}>Clear filters</button>
                </div>
              ) : (
                <div className={`courses-grid courses-grid--${view}`}>
                  {paginated.map((course) => (
                    <CourseCard course={course} view={view} key={course.id} />
                  ))}
                </div>
              )}

              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    disabled={page === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    Prev
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                    <button
                      key={num}
                      className={num === page ? 'is-active' : ''}
                      onClick={() => setPage(num)}
                    >
                      {num}
                    </button>
                  ))}
                  <button
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default Courses
