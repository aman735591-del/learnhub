import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { COURSES } from '../data/courses.js'
import { buildCourseDetail } from '../utils/courseDetailData.js'
import './CourseDetails.css'

function CurriculumModule({ module, index, isOpen, onToggle }) {
  const totalMinutes = module.lessons.reduce((sum, l) => sum + l.minutes, 0)

  return (
    <div className={`curriculum-module ${isOpen ? 'is-open' : ''}`}>
      <button className="curriculum-module__header" onClick={() => onToggle(index)}>
        <span className="curriculum-module__title">{module.title}</span>
        <span className="curriculum-module__meta">
          {module.lessons.length} lessons · {totalMinutes} min
          <span className="curriculum-module__chevron">⌄</span>
        </span>
      </button>
      {isOpen && (
        <ul className="curriculum-module__lessons">
          {module.lessons.map((lesson) => (
            <li key={lesson.title}>
              <span className="curriculum-module__play">▶</span>
              <span>{lesson.title}</span>
              <span className="curriculum-module__duration">{lesson.minutes} min</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function CourseDetails() {
  const { id } = useParams()
  const course = COURSES.find((c) => c.id === id)
  const [openModule, setOpenModule] = useState(0)
  const [openFaq, setOpenFaq] = useState(null)

  if (!course) return <Navigate to="/courses" replace />

  const detail = buildCourseDetail(course)

  return (
    <>
      <Navbar />
      <main className="course-details">
        <div className="course-hero" style={{ background: `linear-gradient(135deg, ${course.color}, var(--color-navy))` }}>
          <div className="container course-hero__inner">
            <div className="course-hero__content">
              <Link to="/courses" className="course-hero__back">← Back to courses</Link>
              <span className="course-hero__tag">{course.tag}</span>
              <h1>{course.title}</h1>
              <p className="course-hero__subtitle">{detail.description}</p>
              <div className="course-hero__stats">
                <span>★ {course.rating} rating</span>
                <span>{(course.students / 1000).toFixed(1)}k students</span>
                <span>{course.durationHours}h total</span>
                <span>{course.level}</span>
                <span>{course.language}</span>
              </div>
              <p className="course-hero__instructor-line">Created by <strong>{course.instructor}</strong></p>
            </div>

            <div className="course-hero__preview">
              <div className="course-preview-card">
                <div className="course-preview-card__video">
                  <span className="course-preview-card__play">▶</span>
                  <span className="course-preview-card__label">Preview this course</span>
                </div>
                <div className="course-preview-card__body">
                  <div className="course-preview-card__price">₹{course.price.toLocaleString('en-IN')}</div>
                  <button className="btn btn-primary course-preview-card__enroll">Enroll now</button>
                  <button className="btn btn-secondary course-preview-card__wishlist">Add to wishlist</button>
                  <ul className="course-preview-card__includes">
                    <li>✓ {course.durationHours} hours on-demand content</li>
                    <li>✓ Full lifetime access</li>
                    <li>✓ Certificate of completion</li>
                    <li>✓ Access on mobile and desktop</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container course-details__body">
          <div className="course-details__main">
            <section className="details-section">
              <h2>What you'll learn</h2>
              <ul className="learn-points">
                {detail.learnPoints.map((point) => (
                  <li key={point}>
                    <span className="learn-points__check">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            <section className="details-section">
              <h2>Course curriculum</h2>
              <div className="curriculum">
                {detail.curriculum.map((module, index) => (
                  <CurriculumModule
                    key={module.title}
                    module={module}
                    index={index}
                    isOpen={openModule === index}
                    onToggle={(i) => setOpenModule(openModule === i ? null : i)}
                  />
                ))}
              </div>
            </section>

            <section className="details-section">
              <h2>Instructor</h2>
              <div className="instructor-card">
                <div className="instructor-card__avatar" />
                <div>
                  <h3>{detail.instructor.name}</h3>
                  <p className="instructor-card__title">{detail.instructor.title}</p>
                  <div className="instructor-card__stats">
                    <span>★ {detail.instructor.rating} rating</span>
                    <span>{(detail.instructor.students / 1000).toFixed(1)}k students</span>
                  </div>
                  <p className="instructor-card__bio">{detail.instructor.bio}</p>
                </div>
              </div>
            </section>

            <section className="details-section">
              <h2>Student reviews</h2>
              <div className="reviews">
                {detail.reviews.map((review) => (
                  <div className="review-card" key={review.name + review.date}>
                    <div className="review-card__avatar" />
                    <div className="review-card__body">
                      <div className="review-card__top">
                        <strong>{review.name}</strong>
                        <span className="review-card__date">{review.date}</span>
                      </div>
                      <span className="review-card__rating">{'★'.repeat(Math.round(review.rating))}{'☆'.repeat(5 - Math.round(review.rating))}</span>
                      <p>{review.comment}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="details-section">
              <h2>Frequently asked questions</h2>
              <div className="faq-list">
                {detail.faqs.map((faq, index) => (
                  <div className={`faq-item ${openFaq === index ? 'is-open' : ''}`} key={faq.q}>
                    <button onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                      <span>{faq.q}</span>
                      <span className="faq-item__chevron">⌄</span>
                    </button>
                    {openFaq === index && <p>{faq.a}</p>}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default CourseDetails
