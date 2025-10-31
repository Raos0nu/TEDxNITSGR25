import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Lightbulb, Users, Rocket, Heart } from 'lucide-react'

const AboutSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      icon: Lightbulb,
      title: "Innovative Ideas",
      description: "Discover groundbreaking concepts that challenge conventional thinking"
    },
    {
      icon: Users,
      title: "Inspiring Speakers",
      description: "Learn from thought leaders, innovators, and change-makers"
    },
    {
      icon: Rocket,
      title: "Future Forward",
      description: "Explore ideas that shape tomorrow and drive positive change"
    },
    {
      icon: Heart,
      title: "Community Driven",
      description: "Connect with like-minded individuals passionate about ideas"
    }
  ]

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            About <span className="text-tedx-red">TEDx</span>NITSrinagar
          </h2>
          <div className="w-24 h-1 bg-tedx-red mx-auto mb-8" />
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            TEDxNITSrinagar is an independently organized TED event bringing together 
            brilliant minds to share ideas worth spreading. We're creating a platform 
            for innovation, inspiration, and intellectual discourse at the National 
            Institute of Technology, Srinagar.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700 hover:border-tedx-red transition-all group"
            >
              <div className="bg-tedx-red/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-tedx-red/20 transition-colors">
                <feature.icon className="text-tedx-red" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* What is TEDx */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-24 bg-gradient-to-r from-tedx-red/10 to-transparent p-8 md:p-12 rounded-3xl border border-tedx-red/20"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            What is <span className="text-tedx-red">TEDx</span>?
          </h3>
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            In the spirit of ideas worth spreading, TED has created a program called TEDx. 
            TEDx is a program of local, self-organized events that bring people together to 
            share a TED-like experience.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            Our event is called TEDxNITSrinagar, where x = independently organized TED event. 
            At our TEDxNITSrinagar event, TEDTalks video and live speakers will combine to 
            spark deep discussion and connection in a small group.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection


