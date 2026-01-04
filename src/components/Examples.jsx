import { motion } from 'framer-motion'
import { Play, Calendar, Dumbbell, TrendingUp } from 'lucide-react'
import './Examples.css'

const examples = [
  {
    id: 1,
    title: 'Workout Programs',
    description: 'Custom workout plans with video demonstrations, progress tracking, and personalized routines.',
    icon: Dumbbell,
    mockup: 'workout',
  },
  {
    id: 2,
    title: 'Video Library',
    description: 'On-demand fitness content with HD video streaming, categories, and offline downloads.',
    icon: Play,
    mockup: 'video',
  },
  {
    id: 3,
    title: 'Class Booking',
    description: 'Seamless scheduling system for live classes, PT sessions, and group workouts.',
    icon: Calendar,
    mockup: 'booking',
  },
  {
    id: 4,
    title: 'Progress Tracking',
    description: 'Comprehensive analytics dashboards showing member progress, achievements, and goals.',
    icon: TrendingUp,
    mockup: 'progress',
  },
]

function Examples() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  }

  return (
    <section id="examples" className="examples section">
      <div className="container">
        <motion.div
          className="examples__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="examples__title">App Features</h2>
          <p className="examples__subtitle">
            Everything your fitness app needs to engage members and grow your business.
          </p>
        </motion.div>

        <motion.div
          className="examples__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {examples.map((example) => {
            const Icon = example.icon
            return (
              <motion.div
                key={example.id}
                className="example-card"
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                <div className="example-card__mockup">
                  <div className={`example-card__screen example-card__screen--${example.mockup}`}>
                    <div className="example-card__phone">
                      <div className="example-card__notch"></div>
                      <div className="example-card__content">
                        <Icon size={32} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="example-card__info">
                  <div className="example-card__icon">
                    <Icon size={20} />
                  </div>
                  <h3 className="example-card__title">{example.title}</h3>
                  <p className="example-card__description">{example.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Examples
