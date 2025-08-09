import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  Phone,
  Calendar,
  Clock,
  MapPin,
  User,
  MessageSquare,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Star,
  Shield,
  Award,
  Users,
  FileText,
  Home,
  Building2,
  Sparkles,
  Car,
  Truck,
  Video,
  PhoneCall,
  MapPin as LocationIcon
} from 'lucide-react';

interface AppointmentForm {
  appointmentType: string;
  serviceType: string;
  preferredDate: string;
  preferredTime: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  postcode: string;
  propertyType: string;
  propertySize: string;
  bedrooms: number;
  bathrooms: number;
  urgency: string;
  specialRequirements: string;
  additionalNotes: string;
}

interface AppointmentType {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  duration: string;
  price: string;
  features: string[];
}

interface Service {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
}

const Booking: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedAppointmentType, setSelectedAppointmentType] = useState<string>('');
  const [showPhonePopup, setShowPhonePopup] = useState(false);
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset
  } = useForm<AppointmentForm>();

  const watchedValues = watch();

  // Reset phone popup when returning to step 1
  useEffect(() => {
    if (currentStep === 1) {
      setShowPhonePopup(false);
    }
  }, [currentStep]);

  const handleAppointmentTypeSelection = (selectedType: string) => {
    setSelectedAppointmentType(selectedType);
    
    if (selectedType === 'phone-consultation') {
      setShowPhonePopup(true);
    } else if (selectedType === 'staff-visit' || selectedType === 'office-visit') {
      setShowPhonePopup(false); // Reset popup state
      // Automatically proceed to next step for staff visit and office visit
      setTimeout(() => {
        setCurrentStep(2);
      }, 500);
    }
  };

  const appointmentTypes: AppointmentType[] = [
    {
      id: 'phone-consultation',
      title: 'Phone Consultation',
      description: 'Speak directly with our cleaning experts to discuss your needs and get a personalized quote.',
      icon: <PhoneCall className="w-8 h-8" />,
      duration: '15-30 minutes',
      price: 'Free',
      features: [
        'Personal consultation with cleaning expert',
        'Detailed quote based on your requirements',
        'Service recommendations',
        'Scheduling assistance',
        'No obligation to book'
      ]
    },
    {
      id: 'staff-visit',
      title: 'Staff Visit',
      description: 'Our professional team will visit your property to assess and provide an accurate quote.',
      icon: <Truck className="w-8 h-8" />,
      duration: '30-45 minutes',
      price: 'Free',
      features: [
        'On-site property assessment',
        'Detailed inspection and measurements',
        'Accurate pricing based on actual conditions',
        'Professional cleaning recommendations',
        'Immediate quote and booking option'
      ]
    },
    {
      id: 'office-visit',
      title: 'Office Visit',
      description: 'Visit our office for a face-to-face consultation and to see our facilities.',
      icon: <Building2 className="w-8 h-8" />,
      duration: '30-60 minutes',
      price: 'Free',
      features: [
        'Face-to-face consultation',
        'Tour of our facilities',
        'Meet our team',
        'View cleaning products and equipment',
        'Complete service overview'
      ]
    }
  ];

  const services: Service[] = [
    {
      id: 'residential',
      name: 'Residential Cleaning',
      description: 'Complete home cleaning services',
      icon: <Home className="w-6 h-6" />
    },
    {
      id: 'commercial',
      name: 'Commercial Cleaning',
      description: 'Office and business cleaning',
      icon: <Building2 className="w-6 h-6" />
    },
    {
      id: 'deep-clean',
      name: 'Deep Cleaning',
      description: 'Intensive cleaning services',
      icon: <Sparkles className="w-6 h-6" />
    },
    {
      id: 'carpet',
      name: 'Carpet & Upholstery',
      description: 'Professional carpet cleaning',
      icon: <Car className="w-6 h-6" />
    },
    {
      id: 'regular',
      name: 'Regular Maintenance',
      description: 'Scheduled cleaning services',
      icon: <Calendar className="w-6 h-6" />
    },
    {
      id: 'emergency',
      name: 'Emergency Cleaning',
      description: 'Urgent cleaning services',
      icon: <Clock className="w-6 h-6" />
    }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
    '05:00 PM', '06:00 PM'
  ];

  const urgencyLevels = [
    { id: 'low', label: 'Low - Flexible timing', description: 'Within 1-2 weeks' },
    { id: 'medium', label: 'Medium - Soon', description: 'Within 3-7 days' },
    { id: 'high', label: 'High - Urgent', description: 'Within 24-48 hours' },
    { id: 'emergency', label: 'Emergency', description: 'Same day service' }
  ];

  const getMinDate = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, 4));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const onSubmit = async (data: AppointmentForm) => {
    try {
      const bookingData = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        serviceType: data.serviceType,
        propertyType: data.propertyType,
        propertySize: data.propertySize,
        bedrooms: data.bedrooms,
        bathrooms: data.bathrooms,
        address: data.address,
        postcode: data.postcode,
        preferredDate: data.preferredDate,
        preferredTime: data.preferredTime,
        urgency: data.urgency,
        specialRequirements: data.specialRequirements,
        additionalNotes: data.additionalNotes,
        appointmentType: selectedAppointmentType
      };

      // For now, just log the data (backend integration pending)
      console.log('Booking Data:', bookingData);
      setIsSubmitted(true);
      reset();
      return;
      
      const response = await fetch('http://localhost:5001/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        reset();
      } else {
        console.error('Failed to submit booking');
        alert('Failed to submit booking. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting booking:', error);
      alert('Failed to submit booking. Please try again.');
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen relative">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/assets/appointment.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="container-custom py-16 relative z-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Appointment Booked Successfully!</h2>
              <p className="text-slate-600 mb-6">
                Thank you for booking your appointment with Earl Shilton Cleaners. We've received your request 
                and will contact you within 2 hours to confirm your appointment details.
              </p>
              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <h3 className="font-semibold text-blue-900 mb-3">What happens next?</h3>
                <ul className="text-left text-blue-800 space-y-2">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    <span>We'll call you within 2 hours to confirm</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    <span>Discuss your specific requirements</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    <span>Provide detailed quote and scheduling</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    <span>Confirm your appointment time</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => setIsSubmitted(false)}
                className="bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Book Another Appointment
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/assets/appointment.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      {/* Main Content with Proper Spacing */}
      <div className="pt-32 sm:pt-36 md:pt-40 lg:pt-44">
        <div className="container-custom py-12 md:py-16 relative z-10">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Book Your Appointment
            </h1>
            <p className="text-white/90 text-lg">
              Choose your preferred appointment type and schedule a consultation
            </p>
          </div>
        {/* Progress Steps */}
        <div className="max-w-4xl mx-auto mb-12 relative z-20">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                  step <= currentStep 
                    ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg' 
                    : 'bg-slate-200 text-slate-600'
                }`}>
                  {step}
                </div>
                {step < 4 && (
                  <div className={`w-20 h-1 mx-4 ${
                    step < currentStep ? 'bg-gradient-to-r from-blue-600 to-teal-600' : 'bg-slate-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-sm font-medium text-slate-600">
            <span>Appointment Type</span>
            <span>Service Details</span>
            <span>Schedule</span>
            <span>Contact Info</span>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="max-w-4xl mx-auto relative z-20">
          {/* Close/Cancel Button */}
          <button
            type="button"
            onClick={() => {
              setCurrentStep(1);
              setSelectedAppointmentType('');
              reset();
            }}
            className="absolute -top-4 -right-4 w-10 h-10 bg-white hover:bg-slate-100 rounded-full flex items-center justify-center shadow-lg transition-colors z-30"
            aria-label="Close booking form"
          >
            <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          {/* Step 1: Appointment Type Selection */}
          {currentStep === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-8 md:p-12 border border-blue-100"
            >
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Choose Your Appointment Type</h2>
                <p className="text-slate-600">Select how you'd like to connect with us</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
                {appointmentTypes.map((type) => (
                  <label
                    key={type.id}
                    className={`p-6 border-2 rounded-xl cursor-pointer transition-all hover:shadow-lg ${
                      selectedAppointmentType === type.id
                        ? 'border-blue-600 bg-blue-50 shadow-lg'
                        : 'border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    <input
                      type="radio"
                      value={type.id}
                      checked={selectedAppointmentType === type.id}
                      {...register('appointmentType', { required: 'Please select an appointment type' })}
                      className="sr-only"
                      onChange={(e) => handleAppointmentTypeSelection(e.target.value)}
                    />
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
                        {type.icon}
                      </div>
                      <h3 className="font-bold text-slate-900 mb-2">{type.title}</h3>
                      <p className="text-slate-600 text-sm mb-4">{type.description}</p>
                      <div className="flex items-center justify-center space-x-4 text-sm text-slate-500 mb-4">
                        <span className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{type.duration}</span>
                        </span>
                        <span className="text-green-600 font-semibold">{type.price}</span>
                      </div>
                      <ul className="text-left text-sm text-slate-600 space-y-1">
                        {type.features.map((feature, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <CheckCircle className="w-3 h-3 text-blue-600 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </label>
                ))}
              </div>

              {errors.appointmentType && (
                <p className="text-red-600 text-sm mb-4">{errors.appointmentType.message}</p>
              )}
            </motion.div>
          )}

          {/* Step 2: Service Details */}
          {currentStep === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-8 md:p-12 border border-blue-100"
            >
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  {selectedAppointmentType === 'staff-visit' ? 'Property Assessment Details' : 'Service Details'}
                </h2>
                <p className="text-slate-600">
                  {selectedAppointmentType === 'staff-visit' 
                    ? 'Tell us about your property so our team can provide an accurate assessment'
                    : 'Tell us about your cleaning needs for our office consultation'
                  }
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
                {selectedAppointmentType === 'staff-visit' ? (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Property Type *</label>
                      <select
                        {...register('propertyType', { required: 'Please select property type' })}
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select property type</option>
                        <option value="house">House</option>
                        <option value="apartment">Apartment</option>
                        <option value="office">Office</option>
                        <option value="retail">Retail Space</option>
                        <option value="warehouse">Warehouse</option>
                        <option value="restaurant">Restaurant</option>
                        <option value="medical">Medical Facility</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.propertyType && (
                        <p className="text-red-600 text-sm mt-1">{errors.propertyType.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Property Size *</label>
                      <select
                        {...register('propertySize', { required: 'Please select property size' })}
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select size</option>
                        <option value="small">Small (1-2 bedrooms / under 1000 sq ft)</option>
                        <option value="medium">Medium (3-4 bedrooms / 1000-2000 sq ft)</option>
                        <option value="large">Large (5+ bedrooms / 2000-4000 sq ft)</option>
                        <option value="very-large">Very Large (6+ bedrooms / 4000+ sq ft)</option>
                        <option value="commercial-small">Commercial Small (under 2000 sq ft)</option>
                        <option value="commercial-medium">Commercial Medium (2000-5000 sq ft)</option>
                        <option value="commercial-large">Commercial Large (5000+ sq ft)</option>
                      </select>
                      {errors.propertySize && (
                        <p className="text-red-600 text-sm mt-1">{errors.propertySize.message}</p>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Service Category</label>
                      <select
                        {...register('serviceType', { required: 'Please select a service category' })}
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select service category</option>
                        <option value="residential">Residential Cleaning</option>
                        <option value="commercial">Commercial Cleaning</option>
                        <option value="deep-cleaning">Deep Cleaning</option>
                        <option value="carpet-upholstery">Carpet & Upholstery</option>
                        <option value="regular-maintenance">Regular Maintenance</option>
                        <option value="emergency">Emergency Cleaning</option>
                        <option value="specialized">Specialized Services</option>
                      </select>
                      {errors.serviceType && (
                        <p className="text-red-600 text-sm mt-1">{errors.serviceType.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Project Scope</label>
                      <select
                        {...register('propertySize', { required: 'Please select project scope' })}
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select scope</option>
                        <option value="one-time">One-time cleaning</option>
                        <option value="regular">Regular maintenance</option>
                        <option value="deep-clean">Deep cleaning project</option>
                        <option value="move-in-out">Move-in/Move-out cleaning</option>
                        <option value="post-construction">Post-construction cleaning</option>
                        <option value="special-event">Special event preparation</option>
                        <option value="commercial-contract">Commercial contract</option>
                      </select>
                      {errors.propertySize && (
                        <p className="text-red-600 text-sm mt-1">{errors.propertySize.message}</p>
                      )}
                    </div>
                  </>
                )}

                {selectedAppointmentType === 'staff-visit' ? (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Number of Bedrooms *</label>
                      <input
                        type="number"
                        min="0"
                        max="20"
                        {...register('bedrooms', { required: 'Number of bedrooms is required', min: 0, max: 20 })}
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., 3"
                      />
                      {errors.bedrooms && (
                        <p className="text-red-600 text-sm mt-1">{errors.bedrooms.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Number of Bathrooms *</label>
                      <input
                        type="number"
                        min="0"
                        max="20"
                        {...register('bathrooms', { required: 'Number of bathrooms is required', min: 0, max: 20 })}
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., 2"
                      />
                      {errors.bathrooms && (
                        <p className="text-red-600 text-sm mt-1">{errors.bathrooms.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Urgency Level *</label>
                      <select
                        {...register('urgency', { required: 'Please select urgency level' })}
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select urgency</option>
                        {urgencyLevels.map((level) => (
                          <option key={level.id} value={level.id}>
                            {level.label} - {level.description}
                          </option>
                        ))}
                      </select>
                      {errors.urgency && (
                        <p className="text-red-600 text-sm mt-1">{errors.urgency.message}</p>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Budget Range</label>
                      <select
                        {...register('urgency', { required: 'Please select budget range' })}
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select budget range</option>
                        <option value="budget-friendly">Budget-friendly (£50-150)</option>
                        <option value="standard">Standard (£150-300)</option>
                        <option value="premium">Premium (£300-500)</option>
                        <option value="luxury">Luxury (£500+)</option>
                        <option value="commercial">Commercial (Custom quote)</option>
                        <option value="not-sure">Not sure - need guidance</option>
                      </select>
                      {errors.urgency && (
                        <p className="text-red-600 text-sm mt-1">{errors.urgency.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Timeline</label>
                      <select
                        {...register('propertyType', { required: 'Please select timeline' })}
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select timeline</option>
                        <option value="asap">As soon as possible</option>
                        <option value="within-week">Within a week</option>
                        <option value="within-month">Within a month</option>
                        <option value="flexible">Flexible timing</option>
                        <option value="scheduled">Scheduled maintenance</option>
                        <option value="future">Future planning</option>
                      </select>
                      {errors.propertyType && (
                        <p className="text-red-600 text-sm mt-1">{errors.propertyType.message}</p>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {selectedAppointmentType === 'staff-visit' ? 'Property Details & Special Requirements' : 'Project Details & Requirements'}
                </label>
                <textarea
                  {...register('specialRequirements')}
                  rows={4}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={
                    selectedAppointmentType === 'staff-visit' 
                      ? "Please provide details about your property: access instructions, parking availability, pets, security codes, specific areas needing attention, any existing issues, and special requirements..."
                      : "Please describe your project: specific services needed, areas to focus on, any challenges or special requirements, timeline preferences, and any questions you'd like to discuss..."
                  }
                />
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={
                    selectedAppointmentType === 'staff-visit' 
                      ? (!watchedValues.propertyType || !watchedValues.propertySize || !watchedValues.bedrooms || !watchedValues.bathrooms || !watchedValues.urgency)
                      : (!watchedValues.serviceType || !watchedValues.propertySize || !watchedValues.urgency)
                  }
                  className="bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  Next Step
                  <ArrowRight className="w-5 h-5 ml-2 inline" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Schedule */}
          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-8 md:p-12 border border-blue-100"
            >
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Schedule Your Appointment</h2>
                <p className="text-slate-600">Choose your preferred date and time</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Date</label>
                  <input
                    type="date"
                    min={getMinDate()}
                    {...register('preferredDate', { required: 'Please select a date' })}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.preferredDate && (
                    <p className="text-red-600 text-sm mt-1">{errors.preferredDate.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Time</label>
                  <select
                    {...register('preferredTime', { required: 'Please select a time' })}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                  {errors.preferredTime && (
                    <p className="text-red-600 text-sm mt-1">{errors.preferredTime.message}</p>
                  )}
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <h3 className="font-semibold text-blue-900 mb-3">Appointment Information</h3>
                <div className="space-y-2 text-blue-800">
                  <p><strong>Type:</strong> {appointmentTypes.find(t => t.id === watchedValues.appointmentType)?.title}</p>
                  <p><strong>Duration:</strong> {appointmentTypes.find(t => t.id === watchedValues.appointmentType)?.duration}</p>
                  <p><strong>Service:</strong> {services.find(s => s.id === watchedValues.serviceType)?.name}</p>
                  <p><strong>Urgency:</strong> {urgencyLevels.find(u => u.id === watchedValues.urgency)?.label}</p>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!watchedValues.preferredDate || !watchedValues.preferredTime}
                  className="bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  Next Step
                  <ArrowRight className="w-5 h-5 ml-2 inline" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Contact Information */}
          {currentStep === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-8 md:p-12 border border-blue-100"
            >
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Contact Information</h2>
                <p className="text-slate-600">Provide your details so we can confirm your appointment</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    {...register('name', { required: 'Name is required' })}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                  <input
                    type="email"
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    {...register('phone', { required: 'Phone number is required' })}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="01234 567 890"
                  />
                  {errors.phone && (
                    <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Postcode *</label>
                  <input
                    type="text"
                    {...register('postcode', { required: 'Postcode is required' })}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="LE9 1XX"
                  />
                  {errors.postcode && (
                    <p className="text-red-600 text-sm mt-1">{errors.postcode.message}</p>
                  )}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Full Address</label>
                <textarea
                  {...register('address')}
                  rows={3}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Your full address (required for staff visits)"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Additional Notes</label>
                <textarea
                  {...register('additionalNotes')}
                  rows={3}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Any additional information or special requests..."
                />
              </div>

              <div className="bg-green-50 rounded-xl p-6 mb-6">
                <h3 className="font-semibold text-green-900 mb-3">Appointment Summary</h3>
                <div className="space-y-2 text-green-800">
                  <p><strong>Type:</strong> {appointmentTypes.find(t => t.id === watchedValues.appointmentType)?.title}</p>
                  {selectedAppointmentType === 'staff-visit' ? (
                    <>
                      <p><strong>Property Type:</strong> {watchedValues.propertyType}</p>
                      <p><strong>Property Size:</strong> {watchedValues.propertySize}</p>
                      <p><strong>Bedrooms:</strong> {watchedValues.bedrooms}</p>
                      <p><strong>Bathrooms:</strong> {watchedValues.bathrooms}</p>
                    </>
                  ) : (
                    <>
                      <p><strong>Service Category:</strong> {watchedValues.serviceType}</p>
                      <p><strong>Project Scope:</strong> {watchedValues.propertySize}</p>
                      <p><strong>Budget Range:</strong> {watchedValues.urgency}</p>
                      <p><strong>Timeline:</strong> {watchedValues.propertyType}</p>
                    </>
                  )}
                  <p><strong>Date:</strong> {watchedValues.preferredDate}</p>
                  <p><strong>Time:</strong> {watchedValues.preferredTime}</p>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Previous</span>
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Book Appointment
                  <CheckCircle className="w-5 h-5 ml-2 inline" />
                </button>
              </div>
            </motion.div>
          )}
        </form>

        {/* Phone Consultation Popup */}
        {showPhonePopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => {
              setShowPhonePopup(false);
              setSelectedAppointmentType(''); // Reset selection so it can be selected again
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  setShowPhonePopup(false);
                  setSelectedAppointmentType('');
                }}
                className="absolute top-4 right-4 w-8 h-8 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <PhoneCall className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Phone Consultation</h3>
                <p className="text-slate-600 mb-6">
                  Call us directly to speak with our cleaning experts and get a personalized quote.
                </p>
                
                <div className="bg-blue-50 rounded-xl p-6 mb-6">
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <Phone className="w-6 h-6 text-blue-600" />
                    <span className="text-lg font-semibold text-blue-900">+44 7594 470 952</span>
                  </div>
                  <p className="text-sm text-blue-700 mb-4">
                    Available 24/7 for emergencies
                  </p>
                  <div className="space-y-2 text-sm text-blue-800">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span>Personal consultation with cleaning expert</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span>Detailed quote based on your requirements</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span>No obligation to book</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <a
                    href="tel:+447594470952"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Now</span>
                  </a>
                  <button
                    onClick={() => {
                      setShowPhonePopup(false);
                      setSelectedAppointmentType(''); // Reset selection so it can be selected again
                    }}
                    className="flex-1 bg-slate-200 text-slate-700 font-semibold py-3 px-6 rounded-xl hover:bg-slate-300 transition-all duration-300"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
        </div>
      </div>
    </div>
  );
};

export default Booking;
