import { Link } from 'react-router-dom'
import { COURSES } from '../data/courses.js'
import CourseCard from './CourseCard.jsx'
import './FeaturedCourses.css'

function FeaturedCourses() {
  const featured = COURSES.slice(0, 8)

  return (
    <section className="featured-courses" id="courses">
      <div className="container">
        <div className="section-heading section-heading--row">
          <div>
            <span className="eyebrow">Featured</span>
            <h2>Courses learners are finishing this week</h2>
          </div>
          <Link to="/courses" className="btn btn-secondary">View all courses</Link>
        </div>

        <div className="featured-courses__grid">
          {featured.map((course) => (
            <CourseCard course={course} key={course.id} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedCourses
