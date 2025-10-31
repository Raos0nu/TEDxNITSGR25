import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Linkedin, Twitter, Globe, Quote } from 'lucide-react'

const Speakers = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedSpeaker, setSelectedSpeaker] = useState(null)

  const speakers = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      title: "AI Research Scientist",
      company: "Tech Innovations Lab",
      image: "SJ",
      bio: "Leading researcher in artificial intelligence and machine learning with over 15 years of experience. Her work focuses on ethical AI and its applications in healthcare.",
      topic: "The Future of Ethical AI",
      social: {
        linkedin: "#",
        twitter: "#",
        website: "#"
      }
    },
    {
      id: 2,
      name: "Rahul Sharma",
      title: "Social Entrepreneur",
      company: "Change Makers Foundation",
      image: "RS",
      bio: "Founded multiple NGOs focusing on education and rural development. His initiatives have impacted over 50,000 lives across India.",
      topic: "Education as a Tool for Change",
      social: {
        linkedin: "#",
        twitter: "#",
        website: "#"
      }
    },
    {
      id: 3,
      name: "Prof. Maya Patel",
      title: "Environmental Scientist",
      company: "Green Earth Institute",
      image: "MP",
      bio: "Award-winning environmentalist working on climate change solutions. Her research on sustainable technologies has been published in leading journals.",
      topic: "Climate Action: Now or Never",
      social: {
        linkedin: "#",
        twitter: "#",
        website: "#"
      }
    },
    {
      id: 4,
      name: "Arjun Mehta",
      title: "Tech Entrepreneur",
      company: "StartUp Ventures",
      image: "AM",
      bio: "Serial entrepreneur who has built and sold three successful tech companies. Now mentoring the next generation of innovators.",
      topic: "From Idea to Innovation",
      social: {
        linkedin: "#",
        twitter: "#",
        website: "#"
      }
    },
    {
      id: 5,
      name: "Dr. Priya Singh",
      title: "Neuroscientist",
      company: "Brain Research Center",
      image: "PS",
      bio: "Pioneering research in cognitive neuroscience and mental health. Her work explores the intersection of technology and brain science.",
      topic: "Understanding the Human Mind",
      social: {
        linkedin: "#",
        twitter: "#",
        website: "#"
      }
    },
    {
      id: 6,
      name: "Vikram Desai",
      title: "Digital Artist",
      company: "Creative Studios",
      image: "VD",
      bio: "Internationally acclaimed digital artist pushing the boundaries of art and technology. His work has been exhibited worldwide.",
      topic: "Art in the Digital Age",
      social: {
        linkedin: "#",
        twitter: "#",
        website: "#"
      }
    },
    {
      id: 7,
      name: "Aisha Khan",
      title: "Space Engineer",
      company: "Aerospace Dynamics",
      image: "AK",
      bio: "Working on next-generation space exploration technologies. Her contributions to satellite systems have revolutionized communication.",
      topic: "The New Space Race",
      social: {
        linkedin: "#",
        twitter: "#",
        website: "#"
      }
    },
    {
      id: 8,
      name: "Kabir Roy",
      title: "Author & Philosopher",
      company: "Independent",
      image: "KR",
      bio: "Best-selling author exploring human consciousness and spirituality. His books have been translated into 20 languages.",
      topic: "Finding Meaning in Modern Life",
      social: {
        linkedin: "#",
        twitter: "#",
        website: "#"
      }
    }
  ]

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
            Our <span className="text-tedx-red">Speakers</span>
          </h1>
          <div className="w-24 h-1 bg-tedx-red mx-auto mb-8" />
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Meet the inspiring minds who will share their groundbreaking ideas 
            and experiences at TEDxNITSrinagar 2025
          </p>
        </motion.div>

        {/* Speakers Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {speakers.map((speaker, index) => (
            <motion.div
              key={speaker.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedSpeaker(speaker)}
              className="bg-gray-900 rounded-2xl overflow-hidden cursor-pointer group border border-gray-800 hover:border-tedx-red transition-all"
            >
              {/* Image Placeholder */}
              <div className="relative h-64 bg-gradient-to-br from-tedx-red to-red-900 flex items-center justify-center overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="text-white text-6xl font-bold"
                >
                  {speaker.image}
                </motion.div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white font-semibold">View Profile</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1">{speaker.name}</h3>
                <p className="text-tedx-red text-sm font-semibold mb-1">{speaker.title}</p>
                <p className="text-gray-400 text-sm mb-4">{speaker.company}</p>
                
                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <Quote size={16} className="mr-2 text-tedx-red" />
                  <p className="italic line-clamp-1">{speaker.topic}</p>
                </div>

                <div className="flex gap-3">
                  <a
                    href={speaker.social.linkedin}
                    onClick={(e) => e.stopPropagation()}
                    className="text-gray-400 hover:text-tedx-red transition-colors"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href={speaker.social.twitter}
                    onClick={(e) => e.stopPropagation()}
                    className="text-gray-400 hover:text-tedx-red transition-colors"
                  >
                    <Twitter size={18} />
                  </a>
                  <a
                    href={speaker.social.website}
                    onClick={(e) => e.stopPropagation()}
                    className="text-gray-400 hover:text-tedx-red transition-colors"
                  >
                    <Globe size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* More Speakers Coming Soon */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12">
            <h3 className="text-3xl font-bold mb-4">More Speakers Coming Soon!</h3>
            <p className="text-gray-400 mb-6">
              We're announcing more incredible speakers. Stay tuned for updates!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-tedx-red text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition-colors"
            >
              Subscribe for Updates
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Speaker Modal */}
      {selectedSpeaker && (
        <SpeakerModal speaker={selectedSpeaker} onClose={() => setSelectedSpeaker(null)} />
      )}
    </div>
  )
}

const SpeakerModal = ({ speaker, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-gray-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-800"
      >
        <div className="relative">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-tedx-red transition-colors z-10"
          >
            ✕
          </button>

          {/* Header */}
          <div className="h-48 bg-gradient-to-br from-tedx-red to-red-900 flex items-center justify-center">
            <div className="text-white text-8xl font-bold">{speaker.image}</div>
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">
            <h2 className="text-4xl font-bold text-white mb-2">{speaker.name}</h2>
            <p className="text-tedx-red text-xl font-semibold mb-2">{speaker.title}</p>
            <p className="text-gray-400 text-lg mb-6">{speaker.company}</p>

            <div className="bg-gray-800/50 p-6 rounded-xl mb-8">
              <h3 className="text-xl font-semibold mb-3 flex items-center">
                <Quote size={20} className="mr-2 text-tedx-red" />
                Talk Topic
              </h3>
              <p className="text-2xl font-semibold text-tedx-red">{speaker.topic}</p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">About</h3>
              <p className="text-gray-300 leading-relaxed">{speaker.bio}</p>
            </div>

            <div className="flex gap-4">
              <a
                href={speaker.social.linkedin}
                className="flex-1 bg-gray-800 hover:bg-tedx-red text-white py-3 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a
                href={speaker.social.twitter}
                className="flex-1 bg-gray-800 hover:bg-tedx-red text-white py-3 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Twitter size={20} />
                Twitter
              </a>
              <a
                href={speaker.social.website}
                className="flex-1 bg-gray-800 hover:bg-tedx-red text-white py-3 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Globe size={20} />
                Website
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Speakers


