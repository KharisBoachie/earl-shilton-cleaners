import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import { 
  Home, 
  Building2, 
  Sparkles, 
  Car, 
  Calendar, 
  Clock, 
  Shield, 
  Star,
  ArrowRight,
  Check
} from 'lucide-react';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  startingPrice: number;
  popular?: boolean;
}

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [expandedFeatures, setExpandedFeatures] = useState<Set<string>>(new Set());
  const navigate = useNavigate();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const toggleExpandedFeatures = (serviceId: string) => {
    setExpandedFeatures(prev => {
      const newSet = new Set(prev);
      if (newSet.has(serviceId)) {
        newSet.delete(serviceId);
      } else {
        newSet.add(serviceId);
      }
      return newSet;
    });
  };

  const services: Service[] = [
    {
      id: 'residential',
      title: 'Residential Cleaning',
      description: 'Comprehensive home cleaning services tailored to your lifestyle and schedule.',
      icon: <Home className="w-8 h-8" />,
      features: [
        'Regular house cleaning',
        'Deep cleaning services',
        'Kitchen & bathroom focus',
        'Bedroom & living areas',
        'Vacuum & mop floors',
        'Dust all surfaces'
      ],
      startingPrice: 45,
      popular: true
    },
    {
      id: 'commercial',
      title: 'Commercial Cleaning',
      description: 'Professional cleaning solutions for offices, retail spaces, and commercial properties.',
      icon: <Building2 className="w-8 h-8" />,
      features: [
        'Office cleaning',
        'Retail space cleaning',
        'Reception areas',
        'Meeting rooms',
        'Kitchen & break rooms',
        'Restroom sanitization'
      ],
      startingPrice: 80
    },
    {
      id: 'deep-clean',
      title: 'Deep Cleaning',
      description: 'Intensive cleaning service for spring cleaning, move-in/out, or special occasions.',
      icon: <Sparkles className="w-8 h-8" />,
      features: [
        'Inside appliances',
        'Windows & mirrors',
        'Baseboards & corners',
        'Light fixtures',
        'Cabinets & drawers',
        'Upholstery cleaning'
      ],
      startingPrice: 120
    },
    {
      id: 'carpet',
      title: 'Carpet & Upholstery',
      description: 'Professional carpet cleaning and upholstery restoration services.',
      icon: <Car className="w-8 h-8" />,
      features: [
        'Carpet deep cleaning',
        'Stain removal',
        'Upholstery cleaning',
        'Odor elimination',
        'Protective treatment',
        'Quick drying process'
      ],
      startingPrice: 60
    },
    {
      id: 'regular',
      title: 'Regular Maintenance',
      description: 'Scheduled cleaning services to maintain your space consistently clean.',
      icon: <Calendar className="w-8 h-8" />,
      features: [
        'Weekly cleaning',
        'Bi-weekly cleaning',
        'Monthly cleaning',
        'Custom schedules',
        'Priority booking',
        'Consistent quality'
      ],
      startingPrice: 35
    },
    {
      id: 'emergency',
      title: 'Emergency Cleaning',
      description: 'Urgent cleaning services available for unexpected situations.',
      icon: <Clock className="w-8 h-8" />,
      features: [
        'Same-day service',
        '24/7 availability',
        'Emergency response',
        'Quick turnaround',
        'Flexible scheduling',
        'Priority handling'
      ],
      startingPrice: 100
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="services" className="section-padding pt-32 sm:pt-36 md:pt-40 lg:pt-44 relative">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="/assets/cleaners.jpg" 
          alt="Professional Cleaning Services" 
          className="w-full h-full object-cover"
        />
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
              Our Cleaning Services
            </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            From regular maintenance to deep cleaning, we offer comprehensive cleaning solutions 
            tailored to your specific needs and schedule.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100,
                damping: 15
              }}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              whileTap={{ 
                scale: 0.98,
                transition: { duration: 0.1 }
              }}
              className={`card relative cursor-pointer group bg-white/95 backdrop-blur-sm ${
                selectedService === service.id ? 'ring-2 ring-primary-500' : ''
              }`}
              onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
            >
              {service.popular && (
                <motion.div 
                  className="absolute -top-3 left-1/2 transform -translate-x-1/2"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.3,
                    type: "spring",
                    stiffness: 200
                  }}
                  whileHover={{ 
                    scale: 1.1,
                    rotate: 5,
                    transition: { duration: 0.2 }
                  }}
                >
                  <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </motion.div>
              )}

              {/* Service Header */}
              <div className="flex items-start space-x-4 mb-4">
                <motion.div 
                  className="p-3 bg-primary-100 rounded-lg text-primary-600 group-hover:bg-primary-200 transition-colors"
                  whileHover={{ 
                    rotate: 5, 
                    scale: 1.1,
                    transition: { duration: 0.2 }
                  }}
                >
                  {service.icon}
                </motion.div>
                <div className="flex-1">
                  <motion.h3 
                    className="text-xl font-bold text-clean-900 mb-2"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {service.title}
                  </motion.h3>
                  <p className="text-clean-600 text-sm">{service.description}</p>
                </div>
              </div>



              {/* Features */}
              <div className="space-y-2 mb-6">
                {service.features.slice(0, 3).map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-accent-600 flex-shrink-0" />
                    <span className="text-sm text-clean-700">{feature}</span>
                  </div>
                ))}
                {expandedFeatures.has(service.id) && service.features.slice(3).map((feature, index) => (
                  <motion.div
                    key={index + 3}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center space-x-2"
                  >
                    <Check className="w-4 h-4 text-accent-600 flex-shrink-0" />
                    <span className="text-sm text-clean-700">{feature}</span>
                  </motion.div>
                ))}
                {service.features.length > 3 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleExpandedFeatures(service.id);
                    }}
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
                  >
                    {expandedFeatures.has(service.id) 
                      ? `Show less` 
                      : `+${service.features.length - 3} more features`
                    }
                  </button>
                )}
              </div>

              {/* CTA */}
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate('/booking');
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }, 100);
                }}
                className="w-full btn-outline group-hover:bg-primary-600 group-hover:text-white transition-all duration-300"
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
                  Get Quote
                  <motion.div
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </motion.div>
                </motion.span>
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        {/* Why Choose Us */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 bg-white/95 backdrop-blur-sm rounded-2xl p-8 md:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-clean-900 mb-4">Why Choose Earl Shilton Cleaners?</h3>
            <p className="text-clean-600 max-w-2xl mx-auto">
              We're committed to delivering exceptional cleaning services with attention to detail and customer satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h4 className="text-xl font-semibold text-clean-900 mb-2">Trusted & Reliable</h4>
              <p className="text-clean-600">Fully insured and background-checked cleaning professionals you can trust.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-accent-600" />
              </div>
              <h4 className="text-xl font-semibold text-clean-900 mb-2">Premium Quality</h4>
              <p className="text-clean-600">Using eco-friendly products and professional equipment for the best results.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary-600" />
              </div>
              <h4 className="text-xl font-semibold text-clean-900 mb-2">Flexible Scheduling</h4>
              <p className="text-clean-600">Available when you need us - morning, afternoon, or evening appointments.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services; 