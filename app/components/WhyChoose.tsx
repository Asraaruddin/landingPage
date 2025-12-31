import React from 'react';
import Image from 'next/image';

const WhyChoose = () => {
  const features = [
    {
      icon: '/icon1.webp',
      title: 'Team of top cardiologists, cardiac surgeons, interventional cardiologists & electrophysiologists',
    },
    {
      icon: '/icon2.webp',
      title: 'Decades of expertise',
    },
    {
      icon: '/icon3.webp',
      title: 'Cutting-edge technology for diagnosis and complex procedures',
    },
    {
      icon: '/icon4.webp',
      title: 'Comprehensive post-procedural rehabilitation',
    },
    {
      icon: '/icon5.webp',
      title: 'Patient-centric personalized care',
    },
    {
      icon: '/icon6.webp',
      title: 'Availability of cardiac cath lab',
    },
    {
      icon: '/icon7.webp',
      title: 'Dedicated interventional cardiology unit',
    },
    {
      icon: '/icon8.webp',
      title: 'Strict infection control protocols',
    },
  ];

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0056b3] mb-6">
            Why Choose Us?
          </h2>
          <p className="text-base sm:text-lg text-[#0056b3] max-w-5xl mx-auto leading-relaxed">
            At Manipal Hospital Old Airport Road, we are dedicated to delivering comprehensive and and 
            personalized treatment plans. Choose Manipal Hospital Old Airport Road because we are equipped with:
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#f0f7ff] rounded-2xl p-6 sm:p-8 flex items-start gap-4 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Icon Container */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#d6e9ff] rounded-2xl flex items-center justify-center p-3 sm:p-4">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    width={64}
                    height={64}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Text */}
              <div className="flex-1">
                <p className="text-[#0056b3] text-sm sm:text-base font-medium leading-relaxed">
                  {feature.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;