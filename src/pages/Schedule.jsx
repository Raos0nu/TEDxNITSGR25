import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Clock, MapPin, Coffee, Mic, Users, Award } from 'lucide-react'

const Schedule = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const schedule = [
    {
      time: "08:00 AM - 09:00 AM",
      title: "Registration & Welcome Coffee",
      description: "Check-in, collect your badges, and network over coffee",
      icon: Coffee,
      type: "registration"
    },
    {
      time: "09:00 AM - 09:30 AM",
      title: "Opening Ceremony",
      description: "Welcome address and introduction to TEDxNITSrinagar",
      icon: Mic,
      type: "ceremony"
    },
    {
      time: "09:30 AM - 10:00 AM",
      title: "Session 1: The Future of Ethical AI",
      speaker: "Dr. Sarah Johnson",
      description: "Exploring the intersection of artificial intelligence and ethics",
      icon: Mic,
      type: "talk"
    },
    {
      time: "10:00 AM - 10:30 AM",
      title: "Session 2: Education as a Tool for Change",
      speaker: "Rahul Sharma",
      description: "How education can transform communities and create lasting impact",
      icon: Mic,
      type: "talk"
    },
    {
      time: "10:30 AM - 11:00 AM",
      title: "Networking Break",
      description: "Connect with fellow attendees and speakers",
      icon: Users,
      type: "break"
    },
    {
      time: "11:00 AM - 11:30 AM",
      title: "Session 3: Climate Action: Now or Never",
      speaker: "Prof. Maya Patel",
      description: "Understanding our role in combating climate change",
      icon: Mic,
      type: "talk"
    },
    {
      time: "11:30 AM - 12:00 PM",
      title: "Session 4: From Idea to Innovation",
      speaker: "Arjun Mehta",
      description: "The journey of turning creative ideas into successful ventures",
      icon: Mic,
      type: "talk"
    },
    {
      time: "12:00 PM - 01:00 PM",
      title: "Lunch Break",
      description: "Enjoy complimentary lunch and continue networking",
      icon: Coffee,
      type: "break"
    },
    {
      time: "01:00 PM - 01:30 PM",
      title: "Session 5: Understanding the Human Mind",
      speaker: "Dr. Priya Singh",
      description: "Latest discoveries in neuroscience and mental health",
      icon: Mic,
      type: "talk"
    },
    {
      time: "01:30 PM - 02:00 PM",
      title: "Session 6: Art in the Digital Age",
      speaker: "Vikram Desai",
      description: "How technology is transforming creative expression",
      icon: Mic,
      type: "talk"
    },
    {
      time: "02:00 PM - 02:30 PM",
      title: "Session 7: The New Space Race",
      speaker: "Aisha Khan",
      description: "Exploring the future of space exploration and technology",
      icon: Mic,
      type: "talk"
    },
    {
      time: "02:30 PM - 03:00 PM",
      title: "Refreshment Break",
      description: "Tea, coffee, and light snacks",
      icon: Coffee,
      type: "break"
    },
    {
      time: "03:00 PM - 03:30 PM",
      title: "Session 8: Finding Meaning in Modern Life",
      speaker: "Kabir Roy",
      description: "A philosophical exploration of consciousness and purpose",
      icon: Mic,
      type: "talk"
    },
    {
      time: "03:30 PM - 04:00 PM",
      title: "Panel Discussion",
      description: "All speakers come together for an interactive Q&A session",
      icon: Users,
      type: "panel"
    },
    {
      time: "04:00 PM - 04:30 PM",
      title: "Closing Ceremony & Awards",
      description: "Closing remarks and acknowledgments",
      icon: Award,
      type: "ceremony"
    },
    {
      time: "04:30 PM - 05:30 PM",
      title: "Networking & Photo Sessions",
      description: "Meet the speakers and capture memories",
      icon: Users,
      type: "networking"
    }
  ]

  const typeColors = {
    registration: "from-blue-500 to-cyan-500",
    ceremony: "from-purple-500 to-pink-500",
    talk: "from-tedx-red to-red-700",
    break: "from-green-500 to-emerald-500",
    panel: "from-orange-500 to-yellow-500",
    networking: "from-indigo-500 to-purple-500"
  }

  return (
    <div className="min-h-screen bg-black pt-32 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            Event <span className="text-tedx-red">Schedule</span>
          </h1>
          <div className="w-24 h-1 bg-tedx-red mx-auto mb-8" />
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            A full day of inspiring talks, networking, and ideas worth spreading
          </p>

          {/* Event Date & Venue */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-gray-300">
            <div className="flex items-center gap-2">
              <Clock className="text-tedx-red" size={24} />
              <span className="text-lg">March 15, 2025</span>
            </div>
            <div className="hidden sm:block w-1 h-6 bg-tedx-red/50" />
            <div className="flex items-center gap-2">
              <MapPin className="text-tedx-red" size={24} />
              <span className="text-lg">Main Auditorium, NIT Srinagar</span>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div ref={ref} className="relative max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-800" />

          {schedule.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 z-10">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${typeColors[item.type]} flex items-center justify-center shadow-lg`}
                >
                  <item.icon className="text-white" size={24} />
                </motion.div>
              </div>

              {/* Content Card */}
              <div className={`w-full md:w-5/12 ml-24 md:ml-0 ${
                index % 2 === 0 ? 'md:mr-auto md:pr-16' : 'md:ml-auto md:pl-16'
              }`}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-tedx-red transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Clock size={18} className="text-tedx-red" />
                    <span className="text-sm font-semibold text-tedx-red">{item.time}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  {item.speaker && (
                    <p className="text-gray-400 text-sm mb-3">
                      Speaker: <span className="text-white font-semibold">{item.speaker}</span>
                    </p>
                  )}
                  <p className="text-gray-400 leading-relaxed">{item.description}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Download Schedule CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-12">
            <h3 className="text-3xl font-bold mb-4">Get the Full Schedule</h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              Download the complete event schedule with detailed timings, speaker bios, and venue information.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-tedx-red text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition-colors"
            >
              Download PDF Schedule
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Schedule


