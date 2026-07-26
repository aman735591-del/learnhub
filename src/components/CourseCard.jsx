import { Link } from 'react-router-dom'
import './CourseCard.css'

function CourseCard({ course, view = 'grid' }) {
  return (
    <Link to={`/courses/${course.id}`} className={`course-card course-card--${view}`}>
      <div className="course-card__cover" style={{ background: course.color }}>
        <span className="course-card__tag">{course.tag}</span>
      </div>
      <div className="course-card__body">
        <h3 className="course-card__title">{course.title}</h3>
        <p className="course-card__instructor">{course.instructor}</p>
        <div className="course-card__meta">
          <span className="course-card__rating">★ {course.rating}</span>
          <span className="course-card__students">{(course.students / 1000).toFixed(1)}k students</span>
          {view === 'list' && <span className="course-card__duration">{course.durationHours}h</span>}
          {view === 'list' && <span className="course-card__level">{course.level}</span>}
        </div>
        <div className="course-card__footer">
          <span className="course-card__price">₹{course.price.toLocaleString('en-IN')}</span>
          <span className="btn btn-secondary course-card__enroll">View course</span>
        </div>
      </div>
    </Link>
  )
}

export default CourseCard
