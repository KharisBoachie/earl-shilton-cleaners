import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  service: string;
  date: string;
}

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "Earl Shilton",
      rating: 5,
      text: "Earl Shilton Cleaners transformed our home! The team was professional, thorough, and incredibly detail-oriented. Our house has never looked cleaner. Highly recommend their services!",
      service: "Residential Cleaning",
      date: "2 weeks ago"
    },
    {
      id: 2,
      name: "Michael Thompson",
      location: "Leicester",
      rating: 5,
      text: "Outstanding service from start to finish. The deep cleaning they did for our office was exceptional. The team was punctual, professional, and left everything spotless.",
      service: "Commercial Cleaning",
      date: "1 month ago"
    },
    {
      id: 3,
      name: "Emma Davis",
      location: "Hinckley",
      rating: 5,
      text: "I've tried several cleaning services, but Earl Shilton Cleaners is by far the best. They're reliable, thorough, and the quality is consistently excellent. Worth every penny!",
      service: "Regular Maintenance",
      date: "3 weeks ago"
    },
    {
      id: 4,
      name: "David Wilson",
      location: "Nuneaton",
      rating: 5,
      text: "The carpet cleaning service was fantastic. They removed stains I thought were permanent and left our carpets looking brand new. Professional and efficient service.",
      service: "Carpet & Upholstery",
      date: "1 week ago"
    },
    {
      id: 5,
      name: "Lisa Brown",
      location: "Earl Shilton",
      rating: 5,
      text: "Amazing attention to detail! They cleaned areas I didn't even think about. The team was friendly and respectful of our home. Will definitely use them again.",
      service: "Deep Cleaning",
      date: "2 months ago"
    },
    {
      id: 6,
      name: "James Miller",
      location: "Leicester",
      rating: 5,
      text: "Excellent emergency cleaning service. They responded quickly and did an outstanding job. The team was professional and went above and beyond our expectations.",
      service: "Emergency Cleaning",
      date: "1 week ago"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-clean-300'}`}
      />
    ));
  };

  return (
    <section id="testimonials" className="section-padding relative">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="/assets/clean5.jpg" 
          alt="Customer Testimonials Background" 
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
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
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What Our Customers Say
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers 
            have to say about our cleaning services.
          </p>
        </motion.div>

        {/* Overall Rating */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 bg-clean-50 rounded-full px-6 py-3">
            <div className="flex items-center space-x-1">
              {renderStars(5)}
            </div>
            <span className="text-clean-700 font-semibold">5.0 out of 5</span>
            <span className="text-clean-500">•</span>
            <span className="text-clean-600">{testimonials.length} reviews</span>
          </div>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative max-w-4xl mx-auto"
        >
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50 to-accent-50 p-8 md:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                {/* Quote Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <Quote className="w-6 h-6 text-primary-600" />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex justify-center mb-4">
                  <div className="flex items-center space-x-1">
                    {renderStars(testimonials[currentIndex].rating)}
                  </div>
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-lg md:text-xl text-clean-700 mb-6 leading-relaxed">
                  "{testimonials[currentIndex].text}"
                </blockquote>

                {/* Customer Info */}
                <div className="mb-4">
                  <div className="font-semibold text-clean-900 text-lg">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-clean-600">
                    {testimonials[currentIndex].location}
                  </div>
                </div>

                {/* Service & Date */}
                <div className="text-sm text-clean-500">
                  {testimonials[currentIndex].service} • {testimonials[currentIndex].date}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 text-clean-600 hover:text-primary-600"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 text-clean-600 hover:text-primary-600"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-primary-600 w-8' 
                    : 'bg-clean-300 hover:bg-clean-400'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">500+</div>
            <div className="text-white/80">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">100%</div>
            <div className="text-white/80">Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">5.0</div>
            <div className="text-white/80">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">24/7</div>
            <div className="text-white/80">Customer Support</div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Join hundreds of satisfied customers who trust Earl Shilton Cleaners 
              with their cleaning needs.
            </p>
            <button
              onClick={() => {
                navigate('/booking');
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className="bg-white text-primary-600 font-semibold py-3 px-8 rounded-lg hover:bg-clean-50 transition-all duration-300 transform hover:scale-105"
            >
              Book Your Free Quote
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials; 