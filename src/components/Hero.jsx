import { motion } from 'framer-motion'
import { ArrowRight, Smartphone, Users, Zap } from 'lucide-react'
import './Hero.css'

function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section id="home" className="hero">
      <div className="hero__bg">
        <div className="hero__bg-grid"></div>
      </div>

      <div className="container">
        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero__badge" variants={itemVariants}>
            <Zap size={14} />
            <span>Custom Apps for Fitness Creators</span>
          </motion.div>

          <motion.h1 className="hero__title" variants={itemVariants}>
            Build Your Own
            <br />
            <span className="hero__title-accent">Fitness Empire</span>
          </motion.h1>

          <motion.p className="hero__description" variants={itemVariants}>
            We create custom mobile apps for gym owners, personal trainers, and fitness
            influencers. Your brand, your content, your community — all in one powerful app.
          </motion.p>

          <motion.div className="hero__cta" variants={itemVariants}>
            <button className="hero__btn hero__btn--primary" onClick={scrollToContact}>
              Start Your Project
              <ArrowRight size={18} />
            </button>
            <button className="hero__btn hero__btn--secondary" onClick={() => document.getElementById('examples').scrollIntoView({ behavior: 'smooth' })}>
              View Examples
            </button>
          </motion.div>

          <motion.div className="hero__features" variants={itemVariants}>
            <div className="hero__feature">
              <Smartphone size={20} />
              <span>iOS & Android</span>
            </div>
            <div className="hero__feature">
              <Users size={20} />
              <span>Unlimited Members</span>
            </div>
            <div className="hero__feature">
              <Zap size={20} />
              <span>Fast Delivery</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
