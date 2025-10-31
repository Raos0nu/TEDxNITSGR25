import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Play, X, Calendar, Users, Award } from 'lucide-react'

const Gallery = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedImage, setSelectedImage] = useState(null)

  const pastEvents = [
    {
      year: "2024",
      theme: "Breaking Boundaries",
      attendees: 800,
      speakers: 12,
      photos: ["BB1", "BB2", "BB3", "BB4", "BB5", "BB6"]
    },
    {
      year: "2023",
      theme: "Reimagine Tomorrow",
      attendees: 650,
      speakers: 10,
      photos: ["RT1", "RT2", "RT3", "RT4", "RT5", "RT6"]
    },
    {
      year: "2022",
      theme: "Ideas Unleashed",
      attendees: 500,
      speakers: 8,
      photos: ["IU1", "IU2", "IU3", "IU4", "IU5", "IU6"]
    }
  ]

  const highlights = [
    {
      title: "Opening Ceremony 2024",
      type: "video",
      thumbnail: "OC24"
    },
    {
      title: "Best Moments 2024",
      type: "video",
      thumbnail: "BM24"
    },
    {
      title: "Speaker Highlights 2023",
      type: "video",
      thumbnail: "SH23"
    },
    {
      title: "Behind the Scenes 2023",
      type: "video",
      thumbnail: "BTS23"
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
            Event <span className="text-tedx-red">Gallery</span>
          </h1>
          <div className="w-24 h-1 bg-tedx-red mx-auto mb-8" />
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Relive the magic of past TEDxNITSrinagar events through our 
            collection of photos and videos
          </p>
        </motion.div>

        {/* Video Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Video <span className="text-tedx-red">Highlights</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((video, index) => (
              <motion.div
                key={video.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative cursor-pointer"
              >
                <div className="relative h-48 bg-gradient-to-br from-tedx-red to-red-900 rounded-xl overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-white text-4xl font-bold">
                    {video.thumbnail}
                  </div>
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="bg-tedx-red rounded-full p-4"
                    >
                      <Play size={32} className="text-white fill-white" />
                    </motion.div>
                  </div>
                </div>
                <h3 className="text-white font-semibold mt-4 text-center">{video.title}</h3>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Past Events */}
        <div ref={ref}>
          {pastEvents.map((event, eventIndex) => (
            <motion.div
              key={event.year}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: eventIndex * 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
              className="mb-24"
            >
              {/* Event Header */}
              <div className="mb-12">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-2">
                      TEDxNITSrinagar <span className="text-tedx-red">{event.year}</span>
                    </h2>
                    <p className="text-2xl text-gray-400 italic">{event.theme}</p>
                  </div>

                  <div className="flex gap-6">
                    <div className="flex items-center gap-2">
                      <div className="bg-tedx-red/20 p-2 rounded-lg">
                        <Users className="text-tedx-red" size={24} />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-white">{event.attendees}+</p>
                        <p className="text-sm text-gray-400">Attendees</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="bg-tedx-red/20 p-2 rounded-lg">
                        <Award className="text-tedx-red" size={24} />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-white">{event.speakers}</p>
                        <p className="text-sm text-gray-400">Speakers</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-1 bg-gradient-to-r from-tedx-red to-transparent" />
              </div>

              {/* Photo Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {event.photos.map((photo, photoIndex) => (
                  <motion.div
                    key={photo}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: photoIndex * 0.05 }}
                    viewport={{ once: true, margin: "-100px" }}
                    whileHover={{ scale: 1.05, zIndex: 10 }}
                    onClick={() => setSelectedImage({ photo, event })}
                    className="relative aspect-square bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl overflow-hidden cursor-pointer group"
                  >
                    <div className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
                      {photo}
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-12 text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-12">Our Journey So Far</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="text-5xl font-bold text-tedx-red mb-2">3</p>
              <p className="text-gray-400">Successful Events</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-tedx-red mb-2">30+</p>
              <p className="text-gray-400">Inspiring Speakers</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-tedx-red mb-2">2000+</p>
              <p className="text-gray-400">Total Attendees</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-tedx-red mb-2">50K+</p>
              <p className="text-gray-400">Online Views</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  )
}

const ImageModal = ({ image, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 bg-tedx-red text-white p-3 rounded-full hover:bg-red-700 transition-colors z-10"
      >
        <X size={24} />
      </button>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full"
      >
        <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-3xl overflow-hidden aspect-video flex items-center justify-center">
          <div className="text-white text-8xl font-bold">{image.photo}</div>
        </div>
        <div className="mt-6 text-center">
          <p className="text-white text-xl font-semibold">
            TEDxNITSrinagar {image.event.year}
          </p>
          <p className="text-gray-400 italic">{image.event.theme}</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Gallery


