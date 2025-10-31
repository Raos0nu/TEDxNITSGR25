import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Linkedin, Mail, Users, Heart } from 'lucide-react'

const Team = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const teams = {
    core: [
      {
        name: "Aarav Kumar",
        role: "Event Director",
        department: "Computer Science",
        image: "AK",
        bio: "Leading the TEDx journey at NIT Srinagar",
        linkedin: "#",
        email: "aarav@tedxnitsrinagar.com"
      },
      {
        name: "Ananya Verma",
        role: "Co-Director",
        department: "Electronics & Communication",
        image: "AV",
        bio: "Passionate about bringing ideas to life",
        linkedin: "#",
        email: "ananya@tedxnitsrinagar.com"
      },
      {
        name: "Rohan Malhotra",
        role: "Head of Operations",
        department: "Mechanical Engineering",
        image: "RM",
        bio: "Ensuring seamless event execution",
        linkedin: "#",
        email: "rohan@tedxnitsrinagar.com"
      },
      {
        name: "Ishita Sharma",
        role: "Creative Head",
        department: "Architecture",
        image: "IS",
        bio: "Crafting the visual identity of TEDx",
        linkedin: "#",
        email: "ishita@tedxnitsrinagar.com"
      }
    ],
    leads: [
      {
        name: "Karan Singh",
        role: "Marketing Lead",
        department: "Management Studies",
        image: "KS",
        linkedin: "#"
      },
      {
        name: "Priya Nair",
        role: "Sponsorship Lead",
        department: "Civil Engineering",
        image: "PN",
        linkedin: "#"
      },
      {
        name: "Aditya Joshi",
        role: "Content Lead",
        department: "English Literature",
        image: "AJ",
        linkedin: "#"
      },
      {
        name: "Sneha Reddy",
        role: "Speaker Curation Lead",
        department: "Psychology",
        image: "SR",
        linkedin: "#"
      },
      {
        name: "Aryan Kapoor",
        role: "Technical Lead",
        department: "Information Technology",
        image: "ARK",
        linkedin: "#"
      },
      {
        name: "Diya Patel",
        role: "Public Relations Lead",
        department: "Mass Communication",
        image: "DP",
        linkedin: "#"
      },
      {
        name: "Vikram Rao",
        role: "Design Lead",
        department: "Fine Arts",
        image: "VR",
        linkedin: "#"
      },
      {
        name: "Naina Gupta",
        role: "Hospitality Lead",
        department: "Hotel Management",
        image: "NG",
        linkedin: "#"
      }
    ]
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
            Our <span className="text-tedx-red">Team</span>
          </h1>
          <div className="w-24 h-1 bg-tedx-red mx-auto mb-8" />
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Meet the passionate individuals behind TEDxNITSrinagar who are 
            working tirelessly to bring ideas worth spreading to our campus
          </p>
        </motion.div>

        {/* Core Team Section */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <div className="flex items-center justify-center gap-3 mb-12">
            <Heart className="text-tedx-red" size={32} />
            <h2 className="text-4xl font-bold">Core Team</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teams.core.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-tedx-red transition-all">
                  {/* Image */}
                  <div className="relative h-64 bg-gradient-to-br from-tedx-red to-red-900 flex items-center justify-center overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="text-white text-6xl font-bold"
                    >
                      {member.image}
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-tedx-red text-sm font-semibold mb-1">{member.role}</p>
                    <p className="text-gray-400 text-xs mb-3">{member.department}</p>
                    <p className="text-gray-400 text-sm mb-4 italic">{member.bio}</p>

                    <div className="flex gap-3">
                      <a
                        href={member.linkedin}
                        className="flex-1 bg-gray-800 hover:bg-tedx-red text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
                      >
                        <Linkedin size={16} />
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="flex-1 bg-gray-800 hover:bg-tedx-red text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
                      >
                        <Mail size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Leads Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-24"
        >
          <div className="flex items-center justify-center gap-3 mb-12">
            <Users className="text-tedx-red" size={32} />
            <h2 className="text-4xl font-bold">Team Leads</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teams.leads.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-tedx-red transition-all">
                  {/* Image */}
                  <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="text-white text-5xl font-bold"
                    >
                      {member.image}
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-tedx-red text-xs font-semibold mb-1">{member.role}</p>
                    <p className="text-gray-400 text-xs mb-3">{member.department}</p>

                    <a
                      href={member.linkedin}
                      className="w-full bg-gray-800 hover:bg-tedx-red text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
                    >
                      <Linkedin size={14} />
                      <span>Connect</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Join Team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Want to Join Our Team?
            </h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              We're always looking for passionate individuals to join the TEDx journey. 
              Be part of something bigger and help spread ideas worth spreading.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-tedx-red text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition-colors"
            >
              Apply to Join
            </motion.button>
          </div>
        </motion.div>

        {/* Thank You Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Special Thanks</h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We extend our heartfelt gratitude to all volunteers, advisors, faculty members, 
              and everyone who contributed to making TEDxNITSrinagar a reality. This event 
              wouldn't be possible without your dedication and support.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Team


