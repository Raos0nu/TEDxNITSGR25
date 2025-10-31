import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Brain, Globe, Palette, Code, Heart, Leaf } from 'lucide-react'

const ThemesSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const themes = [
    {
      icon: Brain,
      title: "Innovation & Technology",
      description: "Exploring cutting-edge technology and future innovations",
      color: "from-blue-500 to-purple-500"
    },
    {
      icon: Globe,
      title: "Global Perspectives",
      description: "Understanding our interconnected world and diverse cultures",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: Palette,
      title: "Art & Creativity",
      description: "Celebrating creative expression and artistic vision",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: Code,
      title: "Digital Future",
      description: "Shaping tomorrow through digital transformation",
      color: "from-cyan-500 to-blue-500"
    },
    {
      icon: Heart,
      title: "Social Impact",
      description: "Creating positive change in communities worldwide",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "Building a sustainable future for generations to come",
      color: "from-emerald-500 to-green-500"
    }
  ]

  return (
    <section ref={ref} className="py-24 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Event <span className="text-tedx-red">Themes</span>
          </h2>
          <div className="w-24 h-1 bg-tedx-red mx-auto mb-8" />
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Our carefully curated themes span diverse topics, ensuring 
            there's something inspiring for everyone
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {themes.map((theme, index) => (
            <motion.div
              key={theme.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"
                style={{ background: `linear-gradient(to right, ${theme.color})` }}
              />
              <div className="relative bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-transparent transition-all h-full">
                <div className={`bg-gradient-to-r ${theme.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                  <theme.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">{theme.title}</h3>
                <p className="text-gray-400 leading-relaxed">{theme.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ThemesSection


