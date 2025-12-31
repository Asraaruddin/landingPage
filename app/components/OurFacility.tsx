import React from 'react';
import { 
  Heart, 
  Activity, 
  BedDouble, 
  FileHeart, 
  Stethoscope, 
  Waves,
  Zap,
  Building2
} from 'lucide-react';

const OurFacilities = () => {
  const facilities = [
    {
      icon: Heart,
      title: '24/7 Interventional Cardiology Service',
    },
    {
      icon: Activity,
      title: 'Advanced Cardiovascular Diagnostic Services',
    },
    {
      icon: BedDouble,
      title: 'Intensive Care Unit (ICU)',
    },
    {
      icon: FileHeart,
      title: 'Cardiac Catheterization Lab',
    },
    {
      icon: Stethoscope,
      title: 'Cardiac Rehabilitation Program',
    },
    {
      icon: Waves,
      title: 'Coronary Care Unit (CCU)',
    },
    {
      icon: Zap,
      title: '24-Hour Acute Chest Pain Service',
    },
    {
      icon: Building2,
      title: 'Modern Amenities and Facilities',
    },
  ];

  return (
    <div className="w-full">
      {/* CTA Section */}
      <section className="relative bg-gradient-to-r from-[#0056b3] via-[#0066cc] to-[#0056b3] py-16 px-4 overflow-hidden">
        {/* Decorative Background Shapes */}
        <div className="absolute left-0 top-0 w-64 h-64 bg-[#004d99] rounded-full opacity-30 blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#0077dd] rounded-full opacity-20 blur-3xl translate-x-1/3 -translate-y-1/3"></div>
        
        <div className="relative max-w-7xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
            Want to meet a Doctor for checkup?
          </h2>
          <button className="bg-white text-[#0056b3] px-8 py-3 rounded-lg font-semibold text-base sm:text-lg hover:bg-gray-50 transition-colors duration-300 shadow-lg hover:shadow-xl">
            Book an Appointment
          </button>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0056b3] mb-4">
              Our Facilities
            </h2>
            <p className="text-base sm:text-lg text-gray-700 max-w-4xl mx-auto">
              Manipal Hospital Bangalore offers a wide range of facilities and services to ensure top-notch care for all patients.
            </p>
          </div>

          {/* Facilities Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 sm:gap-12 lg:gap-16">
            {facilities.map((facility, index) => {
              const IconComponent = facility.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Icon Circle with Gradient */}
                  <div className="relative mb-4">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full bg-gradient-to-br from-[#0056b3] via-[#0088cc] to-[#00aadd] flex items-center justify-center shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300">
                      <IconComponent 
                        className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 text-white" 
                        strokeWidth={1.5}
                      />
                    </div>
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#0056b3] to-[#00aadd] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300"></div>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm sm:text-base font-medium text-gray-800 leading-snug">
                    {facility.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurFacilities;