import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Heart, 
  Target, 
  Users, 
  Award, 
  CheckCircle, 
  Star,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

const About: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const values = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Care & Attention',
      description: 'We treat every home and business as if it were our own, with meticulous attention to detail.'
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Excellence',
      description: 'Committed to delivering exceptional results that exceed our customers\' expectations.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Trust & Reliability',
      description: 'Building long-term relationships based on trust, reliability, and consistent quality.'
    }
  ];

  const stats = [
    { number: '500+', label: 'Happy Customers' },
    { number: '5+', label: 'Years Experience' },
    { number: '100%', label: 'Satisfaction Rate' },
    { number: '24/7', label: 'Customer Support' }
  ];

  const achievements = [
    'Fully insured and bonded cleaning service',
    'Background-checked professional cleaners',
    'Eco-friendly cleaning products',
    'Satisfaction guaranteed',
    'Flexible scheduling options',
    'Competitive pricing'
  ];

  return (
    <section id="about" className="section-padding relative">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/assets/clean4.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Story */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                About Earl Shilton Cleaners
              </h2>
              <p className="text-xl text-white/90">
                We're a local, family-owned cleaning service dedicated to making your space 
                spotless and comfortable.
              </p>
            </div>

            <div className="space-y-6">
              <p className="text-white/90 leading-relaxed">
                Earl Shilton Cleaners has been serving the local community 
                with pride and dedication. What started as a small family business has grown 
                into a trusted name in professional cleaning services across Earl Shilton 
                and surrounding areas.
              </p>
              
              <p className="text-white/90 leading-relaxed">
                Our mission is simple: to provide exceptional cleaning services that make 
                a real difference in our customers' lives. We understand that a clean space 
                is essential for health, productivity, and peace of mind.
              </p>

              <p className="text-white/90 leading-relaxed">
                Every member of our team is carefully selected, trained, and committed to 
                delivering the highest standards of cleanliness and customer service. We 
                use eco-friendly products and professional equipment to ensure the best 
                results while protecting your family and the environment.
              </p>
            </div>

            {/* Contact Info */}
            <div className="mt-8 p-6 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg">
              <h4 className="text-lg font-semibold text-clean-900 mb-4">Get in Touch</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-primary-600" />
                  <span className="text-clean-700">Earl Shilton, Leicestershire</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-primary-600" />
                  <span className="text-clean-700">01234 567 890</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary-600" />
                  <span className="text-clean-700">info@earlshiltoncleaners.co.uk</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Values & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Values */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Our Values</h3>
              <div className="space-y-4">
                {values.map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    className="flex items-start space-x-4 p-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-md"
                  >
                    <div className="p-2 bg-primary-100 rounded-lg text-primary-600">
                      {value.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-clean-900 mb-1">{value.title}</h4>
                      <p className="text-sm text-clean-600">{value.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold text-clean-900 mb-6">Our Numbers</h3>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-3xl font-bold text-primary-600 mb-1">{stat.number}</div>
                    <div className="text-sm text-clean-600">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Award className="w-6 h-6 text-primary-600" />
                <h3 className="text-xl font-bold text-clean-900">Why Choose Us</h3>
              </div>
              <div className="space-y-2">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.7 + index * 0.05 }}
                    className="flex items-center space-x-2"
                  >
                    <CheckCircle className="w-4 h-4 text-accent-600 flex-shrink-0" />
                    <span className="text-sm text-clean-700">{achievement}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <h3 className="text-3xl font-bold text-white mb-6">Meet Our Team</h3>
          <p className="text-white/90 max-w-2xl mx-auto mb-12">
            Our dedicated team of cleaning professionals is committed to delivering 
            exceptional service with a smile. Each member is trained, insured, and 
            passionate about making your space spotless.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-primary-600" />
              </div>
              <h4 className="font-semibold text-clean-900 mb-2">Professional Cleaners</h4>
              <p className="text-sm text-clean-600">
                Trained and experienced cleaning professionals who take pride in their work.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-20 h-20 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-accent-600" />
              </div>
              <h4 className="font-semibold text-clean-900 mb-2">Quality Assurance</h4>
              <p className="text-sm text-clean-600">
                Every job is inspected to ensure it meets our high standards of excellence.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-10 h-10 text-primary-600" />
              </div>
              <h4 className="font-semibold text-clean-900 mb-2">Customer Focus</h4>
              <p className="text-sm text-clean-600">
                Your satisfaction is our priority. We're here to exceed your expectations.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 