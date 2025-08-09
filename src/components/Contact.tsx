import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  MessageSquare,
  Users,
  Star,
  Shield,
  Award,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      details: ['+44 7594 470 952', 'Available 24/7 for emergencies'],
      action: 'tel:+447594470952',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      details: ['info@earlshiltoncleaners.co.uk', 'We respond within 2 hours'],
      action: 'mailto:info@earlshiltoncleaners.co.uk',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Office',
      details: ['Earl Shilton, Leicestershire', 'Visit us for a consultation'],
      action: '#',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Business Hours',
      details: ['Monday - Friday: 8:00 AM - 6:00 PM', 'Saturday: 9:00 AM - 4:00 PM'],
      action: '#',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const whyChooseUs = [
    {
      icon: <Shield className="w-5 h-5" />,
      title: 'Fully Insured',
      description: 'Complete coverage for your peace of mind'
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: 'Professional Team',
      description: 'Background-checked and trained cleaners'
    },
    {
      icon: <Star className="w-5 h-5" />,
      title: '5-Star Service',
      description: 'Consistently rated excellent by our customers'
    },
    {
      icon: <Award className="w-5 h-5" />,
      title: 'Satisfaction Guaranteed',
      description: 'We\'re not happy until you\'re happy'
    }
  ];

  return (
    <section id="contact" className="section-padding relative">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/assets/cleaner45.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      
      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
                      <h2 className="text-4xl md:text-5xl font-bold text-white">
              Get in Touch
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Ready to transform your space? Contact us today for a free consultation 
              and personalized quote. We're here to help make your space spotless.
            </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                    transition={{ 
                      duration: 0.6, 
                      delay: index * 0.1,
                      type: "spring",
                      stiffness: 100,
                      damping: 15
                    }}
                    whileHover={{ 
                      y: -5, 
                      scale: 1.02,
                      transition: { duration: 0.3 }
                    }}
                    className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <motion.div 
                      className={`w-12 h-12 bg-gradient-to-r ${info.color} rounded-lg flex items-center justify-center text-white flex-shrink-0`}
                      whileHover={{ 
                        rotate: 5, 
                        scale: 1.1,
                        transition: { duration: 0.2 }
                      }}
                    >
                      {info.icon}
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 mb-2">{info.title}</h4>
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-slate-600 text-sm">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Why Choose Earl Shilton Cleaners?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {whyChooseUs.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9, x: -20 }}
                    animate={inView ? { opacity: 1, scale: 1, x: 0 } : {}}
                    transition={{ 
                      duration: 0.6, 
                      delay: 0.4 + index * 0.1,
                      type: "spring",
                      stiffness: 120,
                      damping: 15
                    }}
                    whileHover={{ 
                      x: 5, 
                      scale: 1.05,
                      transition: { duration: 0.2 }
                    }}
                    className="flex items-start space-x-3"
                  >
                    <motion.div 
                      className="w-8 h-8 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg flex items-center justify-center text-white flex-shrink-0"
                      whileHover={{ 
                        rotate: 10, 
                        scale: 1.2,
                        transition: { duration: 0.2 }
                      }}
                    >
                      {item.icon}
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-slate-900 text-sm">{item.title}</h4>
                      <p className="text-slate-600 text-xs">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

                      {/* Quick Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30, scale: 0.95 }}
              animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: 0.2,
                type: "spring",
                stiffness: 100,
                damping: 20
              }}
              whileHover={{ 
                y: -5, 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <motion.div 
                className="text-center mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Quick Message</h3>
                <p className="text-slate-600">
                  Send us a quick message and we'll get back to you within 2 hours
                </p>
              </motion.div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Name *</label>
                <input
                  type="text"
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email *</label>
                <input
                  type="email"
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="01234 567 890"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Message *</label>
                <textarea
                  rows={4}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us about your cleaning needs..."
                />
              </div>

              <motion.button 
                className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
                whileTap={{ 
                  scale: 0.95,
                  transition: { duration: 0.1 }
                }}
              >
                <motion.span
                  className="flex items-center justify-center"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  Send Message
                  <motion.div
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MessageSquare className="w-5 h-5 ml-2" />
                  </motion.div>
                </motion.span>
              </motion.button>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200">
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <p className="text-slate-600 mb-4">Ready to book your appointment?</p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/booking"
                    onClick={() => {
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <motion.span
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      Book Appointment
                    </motion.span>
                    <motion.div
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

                             {/* Service Areas */}
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.8, delay: 0.4 }}
           className="mt-20 bg-gradient-to-br from-white/95 via-blue-50/30 to-teal-50/30 backdrop-blur-sm rounded-3xl shadow-2xl p-10 border border-white/20"
         >
           <div className="text-center mb-12">
             <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               animate={inView ? { opacity: 1, scale: 1 } : {}}
               transition={{ duration: 0.6, delay: 0.5 }}
               className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
             >
               <MapPin className="w-8 h-8 text-white" />
             </motion.div>
             <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-4">Service Areas</h3>
             <p className="text-slate-600 text-lg font-medium">
               We proudly serve Earl Shilton and surrounding areas
             </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               'Earl Shilton',
               'Hinckley',
               'Leicester',
               'Nuneaton',
               'Market Bosworth',
               'Desford',
               'Kirby Muxloe',
               'Glenfield'
             ].map((area, index) => (
               <motion.div
                 key={index}
                 initial={{ opacity: 0, scale: 0.9, y: 20 }}
                 animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                 transition={{ 
                   duration: 0.6, 
                   delay: 0.6 + index * 0.05,
                   type: "spring",
                   stiffness: 100,
                   damping: 15
                 }}
                 whileHover={{ 
                   y: -8, 
                   scale: 1.08,
                   transition: { duration: 0.3 }
                 }}
                 className="group text-center p-6 bg-gradient-to-br from-white via-blue-50/50 to-teal-50/50 rounded-2xl hover:from-blue-100 hover:via-blue-50 hover:to-teal-100 transition-all duration-500 shadow-lg hover:shadow-2xl border border-white/50 hover:border-blue-200/50"
               >
                 <motion.div
                   className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300"
                   whileHover={{ 
                     rotate: 10, 
                     scale: 1.2,
                     transition: { duration: 0.2 }
                   }}
                 >
                   <MapPin className="w-6 h-6 text-white" />
                 </motion.div>
                 <span className="font-semibold text-slate-800 text-lg group-hover:text-blue-700 transition-colors duration-300">{area}</span>
               </motion.div>
             ))}
           </div>
         </motion.div>
      </div>
    </section>
  );
};

export default Contact; 