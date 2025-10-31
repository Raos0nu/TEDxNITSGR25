import { motion } from 'framer-motion'
import { ArrowRight, Calendar, MapPin, Users, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import HeroSection from '../components/home/HeroSection'
import AboutSection from '../components/home/AboutSection'
import ThemesSection from '../components/home/ThemesSection'
import StatsSection from '../components/home/StatsSection'
import SponsorsSection from '../components/home/SponsorsSection'
import CTASection from '../components/home/CTASection'

const Home = () => {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <AboutSection />
      <ThemesSection />
      <StatsSection />
      <SponsorsSection />
      <CTASection />
    </div>
  )
}

export default Home


