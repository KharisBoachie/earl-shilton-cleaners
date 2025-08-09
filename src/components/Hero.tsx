import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Shield, Clock, Star, Award, Zap, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const [currentTip, setCurrentTip] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const navigate = useNavigate();

  const cleaningTips = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Professional Deep Cleaning",
      description: "Transform your space with our comprehensive deep cleaning services"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Eco-Friendly Products",
      description: "Safe, effective cleaning solutions for your family and pets"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Flexible Scheduling",
      description: "Available when you need us - morning, afternoon, or evening"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Premium Quality",
      description: "Attention to detail that exceeds your expectations"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentTip((prev) => (prev + 1) % cleaningTips.length);
        setIsVisible(true);
      }, 300);
    }, 4000);

    return () => clearInterval(timer);
  }, [cleaningTips.length]);

  const scrollToContact = () => {
    navigate('/booking');
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/assets/cleanvid2.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Professional Content Layout */}
      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 pt-40 sm:pt-44 md:pt-48 lg:pt-52 pb-8 sm:pb-12 md:pb-16 lg:pb-20">
        <div className="flex justify-center items-center min-h-[60vh]">
          {/* Centered Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center max-w-4xl"
          >




            {/* Professional Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2 sm:mb-3 leading-tight tracking-tight"
            >
              <motion.span
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="block"
              >
                Transform Your Space with
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 1.0 }}
                className="block bg-gradient-to-r from-blue-400 via-teal-400 to-blue-300 bg-clip-text text-transparent"
              >
                Earl Shilton Cleaners
              </motion.span>
            </motion.h1>

            {/* Professional Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-6 sm:mb-8 leading-relaxed max-w-2xl font-medium mx-auto"
            >
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.4 }}
              >
                Experience the pinnacle of professional cleaning services.
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.6 }}
              >
                Where every detail matters and excellence is our standard.
              </motion.span>
            </motion.p>

            {/* Professional CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.0 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8 justify-center"
            >
              <button
                onClick={() => {
                  navigate('/booking');
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }, 100);
                }}
                className="group relative bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white font-bold py-4 sm:py-5 px-8 sm:px-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-base sm:text-lg"
              >
                <span className="flex items-center justify-center space-x-3 relative z-10">
                  <span>Book Appointment</span>
                  <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button
                onClick={() => navigate('/services')}
                className="group border-2 border-white/30 text-white font-bold py-4 sm:py-5 px-8 sm:px-10 rounded-2xl hover:bg-white/10 hover:border-white/50 transition-all duration-300 transform hover:scale-105 text-base sm:text-lg"
              >
                <span className="flex items-center justify-center space-x-3">
                  <span>Explore Services</span>
                  <Zap className="w-6 h-6 sm:w-7 sm:h-7 group-hover:rotate-12 transition-transform" />
                </span>
              </button>
            </motion.div>

            {/* Professional Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-2xl mx-auto"
            >
              <div className="flex items-center justify-center space-x-3 sm:space-x-4 bg-white/20 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <span className="text-white font-bold text-sm sm:text-base">Trusted & Reliable</span>
              </div>
              <div className="flex items-center justify-center space-x-3 sm:space-x-4 bg-white/20 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <span className="text-white font-bold text-sm sm:text-base">Flexible Scheduling</span>
              </div>
            </motion.div>
          </motion.div>
        </div>


      </div>

      {/* Modern Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 sm:bottom-12 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 sm:w-8 sm:h-12 border-2 border-slate-300 rounded-full flex justify-center bg-white/80 backdrop-blur-md shadow-lg">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-3 sm:w-2 sm:h-4 bg-gradient-to-b from-slate-600 to-slate-400 rounded-full mt-2 shadow-sm"
          />
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="text-center text-white/80 text-xs sm:text-sm mt-2 sm:mt-3 font-semibold tracking-wide"
        >
          Scroll to explore
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Hero; 