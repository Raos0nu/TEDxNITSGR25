import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const StatsSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const stats = [
    { number: 1000, suffix: '+', label: 'Attendees Expected' },
    { number: 15, suffix: '+', label: 'Inspiring Speakers' },
    { number: 8, suffix: '', label: 'Hours of Content' },
    { number: 20, suffix: '+', label: 'Partner Organizations' },
  ]

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #EB0028 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Event <span className="text-tedx-red">Impact</span>
          </h2>
          <div className="w-24 h-1 bg-tedx-red mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3, type: "spring" }}
                className="mb-4"
              >
                <CountUpAnimation
                  end={stat.number}
                  suffix={stat.suffix}
                  isInView={isInView}
                  delay={index * 0.1}
                />
              </motion.div>
              <p className="text-gray-400 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const CountUpAnimation = ({ end, suffix, isInView, delay }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const steps = 60
    const increment = end / steps
    const stepDuration = duration / steps

    const timer = setTimeout(() => {
      let current = 0
      const counter = setInterval(() => {
        current += increment
        if (current >= end) {
          setCount(end)
          clearInterval(counter)
        } else {
          setCount(Math.floor(current))
        }
      }, stepDuration)

      return () => clearInterval(counter)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [isInView, end, delay])

  return (
    <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-tedx-red">
      {count}{suffix}
    </div>
  )
}

export default StatsSection


