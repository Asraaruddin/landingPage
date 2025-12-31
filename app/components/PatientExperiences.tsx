"use client"
import React from 'react';

const PatientExperiences = () => {
  return (
    <section className="bg-gradient-to-b from-blue-900 to-teal-600 text-white py-12 px-4 md:px-12">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Patient Experiences</h2>
        <p className="text-lg md:text-xl mb-10">
          Combining the best specialists and equipment to provide you nothing short of the best in healthcare.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Video 1 */}
          <div className="aspect-w-16 aspect-h-9">
            <iframe
              className="w-full h-full rounded-lg shadow-lg"
              src="https://www.youtube.com/embed/HuQnwmMAo8g"
              title="Aortic Valve Stenosis"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <p className="mt-4 font-semibold text-white text-center">Aortic Valve Stenosis</p>
          </div>

          {/* Video 2 */}
          <div className="aspect-w-16 aspect-h-9">
            <iframe
              className="w-full h-full rounded-lg shadow-lg"
              src="https://www.youtube.com/embed/E40a81YgutE"
              title="Patient Testimonial"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <p className="mt-4 font-semibold text-white text-center">Patient Testimonial</p>
          </div>
        </div>

        <div className="mt-10 text-sm text-white opacity-80">
          <p className="italic">Manipal Hospitals — LIFE'S ON</p>
        </div>
      </div>
    </section>
  );
};

export default PatientExperiences;