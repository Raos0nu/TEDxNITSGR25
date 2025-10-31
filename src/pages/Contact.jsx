import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle, User, MessageSquare, Building } from 'lucide-react'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    message: '',
    ticketType: 'general',
    interests: []
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission (would connect to backend)
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "contact@tedxnitsrinagar.com",
      link: "mailto:contact@tedxnitsrinagar.com"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+91 XXX XXX XXXX",
      link: "tel:+91XXXXXXXXXX"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "National Institute of Technology, Srinagar, J&K 190006",
      link: "#"
    }
  ]

  const ticketTypes = [
    {
      type: "general",
      name: "General Admission",
      price: "₹500",
      features: ["Access to all talks", "Networking sessions", "Lunch & refreshments", "Event merchandise"]
    },
    {
      type: "student",
      name: "Student Pass",
      price: "₹300",
      features: ["Access to all talks", "Networking sessions", "Lunch & refreshments", "Valid student ID required"]
    },
    {
      type: "vip",
      name: "VIP Pass",
      price: "₹1500",
      features: ["Priority seating", "Meet & greet with speakers", "All general benefits", "Exclusive VIP lounge access"]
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
            Get in <span className="text-tedx-red">Touch</span>
          </h1>
          <div className="w-24 h-1 bg-tedx-red mx-auto mb-8" />
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Have questions? Want to register? We'd love to hear from you. 
            Reach out to us using any of the methods below.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {contactInfo.map((info, index) => (
            <motion.a
              key={info.title}
              href={info.link}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-gray-900 border border-gray-800 hover:border-tedx-red rounded-2xl p-8 text-center group transition-all"
            >
              <div className="bg-tedx-red/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-tedx-red/20 transition-colors">
                <info.icon className="text-tedx-red" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">{info.title}</h3>
              <p className="text-gray-400">{info.details}</p>
            </motion.a>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Registration Form */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-6">
                Register for <span className="text-tedx-red">TEDxNITSrinagar 2025</span>
              </h2>
              <p className="text-gray-400 mb-8">
                Fill out the form below to reserve your spot at this year's event.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-tedx-red transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-tedx-red transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-tedx-red transition-colors"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                {/* Organization */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">
                    Organization/Institution
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                    <input
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-tedx-red transition-colors"
                      placeholder="NIT Srinagar"
                    />
                  </div>
                </div>

                {/* Ticket Type */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">
                    Ticket Type *
                  </label>
                  <select
                    name="ticketType"
                    value={formData.ticketType}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-tedx-red transition-colors"
                  >
                    <option value="general">General Admission - ₹500</option>
                    <option value="student">Student Pass - ₹300</option>
                    <option value="vip">VIP Pass - ₹1500</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">
                    Message (Optional)
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 text-gray-500" size={20} />
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-tedx-red transition-colors resize-none"
                      placeholder="Any special requests or questions?"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-tedx-red text-white py-4 rounded-lg font-semibold hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                >
                  {submitted ? (
                    <>
                      <CheckCircle size={20} />
                      Registration Submitted!
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Submit Registration
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Ticket Types & Map */}
          <div className="space-y-8">
            {/* Ticket Types */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6">Ticket Options</h2>
              <div className="space-y-4">
                {ticketTypes.map((ticket, index) => (
                  <motion.div
                    key={ticket.type}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-gray-900 border border-gray-800 hover:border-tedx-red rounded-xl p-6 transition-all"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-white">{ticket.name}</h3>
                      <span className="text-2xl font-bold text-tedx-red">{ticket.price}</span>
                    </div>
                    <ul className="space-y-2">
                      {ticket.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-400 text-sm">
                          <CheckCircle size={16} className="text-tedx-red flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h2 className="text-3xl font-bold mb-6">Find Us</h2>
              <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl h-64 flex items-center justify-center border border-gray-700">
                <div className="text-center">
                  <MapPin className="text-tedx-red mx-auto mb-4" size={48} />
                  <p className="text-white font-semibold text-lg">NIT Srinagar Campus</p>
                  <p className="text-gray-400 text-sm">Main Auditorium</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gray-900 border border-gray-800 rounded-2xl p-8 md:p-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            Frequently Asked <span className="text-tedx-red">Questions</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                q: "When is the event?",
                a: "TEDxNITSrinagar 2025 will be held on March 15, 2025."
              },
              {
                q: "Where is the venue?",
                a: "The event will take place at the Main Auditorium, NIT Srinagar Campus."
              },
              {
                q: "What's included in the ticket?",
                a: "All tickets include access to talks, networking sessions, and meals."
              },
              {
                q: "Can I get a refund?",
                a: "Tickets are non-refundable but can be transferred to another person."
              },
              {
                q: "Is parking available?",
                a: "Yes, free parking is available on campus for all attendees."
              },
              {
                q: "Will talks be recorded?",
                a: "Yes, all talks will be recorded and uploaded to our YouTube channel."
              }
            ].map((faq, index) => (
              <div key={index}>
                <h3 className="text-lg font-semibold mb-2 text-white">{faq.q}</h3>
                <p className="text-gray-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Contact


