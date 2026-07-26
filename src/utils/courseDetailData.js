const TOPIC_BANKS = {
  'Web Development': [
    'Setting up your dev environment', 'Core language fundamentals', 'Building your first component',
    'Working with APIs', 'State management patterns', 'Testing your application',
    'Deploying to production', 'Performance optimization',
  ],
  'Artificial Intelligence': [
    'Introduction to the field', 'Data preprocessing techniques', 'Building your first model',
    'Evaluating model performance', 'Fine-tuning strategies', 'Real-world case study',
    'Deploying your model', 'Responsible AI practices',
  ],
  'Data Analytics': [
    'Understanding your dataset', 'Data cleaning essentials', 'Exploratory data analysis',
    'Building visualizations', 'Statistical foundations', 'Reporting insights',
    'Automating your workflow', 'Capstone project',
  ],
  'Cloud Computing': [
    'Cloud fundamentals', 'Setting up your account', 'Core services overview',
    'Networking basics', 'Security & IAM', 'Cost optimization',
    'Deploying an application', 'Monitoring & scaling',
  ],
  'Cyber Security': [
    'Security fundamentals', 'Threat landscape overview', 'Network security basics',
    'Vulnerability assessment', 'Penetration testing tools', 'Incident response',
    'Security best practices', 'Capstone lab',
  ],
  DevOps: [
    'DevOps culture & principles', 'Version control workflows', 'CI pipeline setup',
    'Containerization basics', 'Orchestration fundamentals', 'Infrastructure as code',
    'Monitoring & logging', 'Deployment strategies',
  ],
}

const MODULE_NAMES = ['Getting Started', 'Core Concepts', 'Hands-on Practice', 'Real-world Project']

const REVIEWERS = [
  'Neha Agarwal', 'Rahul Bansal', 'Simran Kaur', 'Aditya Joshi', 'Pooja Reddy', 'Vivek Chauhan',
]

const REVIEW_TEMPLATES = [
  'Really well structured. Every lesson builds on the last and I never felt lost.',
  'The projects are practical — I could apply what I learned at work the same week.',
  'Pacing was good for someone starting out, and it never felt rushed.',
  'Instructor explains the reasoning, not just the steps. That made concepts stick.',
  'Took a while to finish but it was worth it. Certificate looks great on LinkedIn too.',
]

function seededPick(arr, seed, offset = 0) {
  return arr[(seed + offset) % arr.length]
}

function hashId(id) {
  return id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
}

export function buildCourseDetail(course) {
  const seed = hashId(course.id)
  const topics = TOPIC_BANKS[course.category] || TOPIC_BANKS['Web Development']
  const totalMinutes = course.durationHours * 60
  const lessonsPerModule = 2
  const moduleCount = 4
  const minutesPerLesson = Math.max(8, Math.round(totalMinutes / (moduleCount * lessonsPerModule)))

  const curriculum = MODULE_NAMES.map((moduleName, mIndex) => ({
    title: `${mIndex + 1}. ${moduleName}`,
    lessons: Array.from({ length: lessonsPerModule }, (_, lIndex) => {
      const topicIndex = mIndex * lessonsPerModule + lIndex
      return {
        title: seededPick(topics, seed, topicIndex),
        minutes: minutesPerLesson + ((seed + topicIndex) % 5),
      }
    }),
  }))

  const reviews = Array.from({ length: 4 }, (_, i) => ({
    name: seededPick(REVIEWERS, seed, i),
    rating: Math.max(4, Math.min(5, Math.round((course.rating - 0.2 + (i % 3) * 0.2) * 10) / 10)),
    comment: seededPick(REVIEW_TEMPLATES, seed, i * 2),
    date: ['2 weeks ago', '1 month ago', '3 months ago', '5 months ago'][i],
  }))

  const faqs = [
    { q: 'Do I get a certificate after completing this course?', a: `Yes. Once you complete all modules and the final project, you'll receive a verifiable LearnHub certificate you can add to LinkedIn or your resume.` },
    { q: 'Is this course beginner friendly?', a: course.level === 'Beginner'
        ? 'Yes, this course assumes no prior experience and starts from the fundamentals.'
        : `This course is rated ${course.level}, so some prior familiarity with the topic will help you move faster.` },
    { q: 'How long do I have access to the course?', a: 'Lifetime access — you can revisit lessons, resources, and updates whenever you need to.' },
    { q: 'What if I\u2019m not satisfied with the course?', a: 'We offer a 7-day refund window from the date of purchase, no questions asked.' },
    { q: 'Will I get support if I get stuck?', a: 'Yes, you can post questions in the course discussion area and the instructor team responds within 48 hours.' },
  ]

  const learnPoints = topics.slice(0, 6)

  const description = `A ${course.level.toLowerCase()}-level, project-driven course in ${course.category.toLowerCase()} designed to take you from concept to a portfolio-ready project. Taught in ${course.language}, spread across ${course.durationHours} hours of focused, hands-on content.`

  const instructor = {
    name: course.instructor,
    title: `${course.category} Instructor`,
    bio: `${course.instructor} has spent years working in ${course.category.toLowerCase()} and brings that real-world experience into every lesson, focusing on judgment and trade-offs rather than just syntax.`,
    rating: course.rating,
    students: course.students,
  }

  return { curriculum, reviews, faqs, learnPoints, description, instructor }
}
