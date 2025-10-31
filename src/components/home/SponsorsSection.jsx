import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const SponsorsSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const sponsorTiers = [
    {
      tier: "Title Sponsor",
      sponsors: [
        { name: "Tech Corp", logo: "TC" },
      ]
    },
    {
      tier: "Platinum Sponsors",
      sponsors: [
        { name: "Innovation Labs", logo: "IL" },
        { name: "Digital Solutions", logo: "DS" },
      ]
    },
    {
      tier: "Gold Sponsors",
      sponsors: [
        { name: "StartUp Hub", logo: "SH" },
        { name: "Creative Agency", logo: "CA" },
        { name: "Global Tech", logo: "GT" },
      ]
    },
    {
      tier: "Silver Sponsors",
      sponsors: [
        { name: "Local Business", logo: "LB" },
        { name: "Media Group", logo: "MG" },
        { name: "Education Plus", logo: "EP" },
        { name: "Future Vision", logo: "FV" },
      ]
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
            Our <span className="text-tedx-red">Sponsors</span>
          </h2>
          <div className="w-24 h-1 bg-tedx-red mx-auto mb-8" />
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            We're grateful to our sponsors who make this event possible
          </p>
        </motion.div>

        <div className="space-y-16">
          {sponsorTiers.map((tier, tierIndex) => (
            <motion.div
              key={tier.tier}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: tierIndex * 0.2 }}
            >
              <h3 className="text-2xl md:text-3xl font-semibold text-center mb-8 text-gray-300">
                {tier.tier}
              </h3>
              <div className={`grid gap-8 ${
                tier.sponsors.length === 1 ? 'grid-cols-1 max-w-md mx-auto' :
                tier.sponsors.length === 2 ? 'grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto' :
                tier.sponsors.length === 3 ? 'grid-cols-1 md:grid-cols-3' :
                'grid-cols-2 md:grid-cols-4'
              }`}>
                {tier.sponsors.map((sponsor, index) => (
                  <motion.div
                    key={sponsor.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: tierIndex * 0.2 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-gray-900 border border-gray-800 rounded-2xl p-8 flex items-center justify-center aspect-video hover:border-tedx-red transition-all group"
                  >
                    <div className="text-center">
                      <div className="text-4xl md:text-5xl font-bold text-tedx-red group-hover:scale-110 transition-transform">
                        {sponsor.logo}
                      </div>
                      <p className="text-gray-400 mt-4 text-sm">{sponsor.name}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Become a Sponsor CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border-2 border-tedx-red text-tedx-red px-8 py-4 rounded-full font-semibold text-lg hover:bg-tedx-red hover:text-white transition-all"
          >
            Become a Sponsor
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default SponsorsSection


