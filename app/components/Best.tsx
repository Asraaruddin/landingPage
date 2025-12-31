// components/HeroSection.jsx
import Image from "next/image";
import React from "react";

const Best = () => {
  return (
    <section className="bg-[#E6F0FA] w-full py-16">
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-10">
        
        {/* Left: Image */}
        <div className="w-full lg:w-1/2">
          <div className="rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/bypass-whyimg.webp"
              alt="Heart Surgery"
              width={600}
              height={400}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Right: Text */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#0056B3] mb-6">
            Best Heart Hospital in Bangalore
          </h2>
          <p className="text-gray-800 mb-6 text-justify">
            At Manipal Hospital Bangalore, our expert Cardiologists, Cardiac Surgeons, Interventional Cardiologists, and Electrophysiologists utilize advanced technologies to perform life-saving cardiac procedures. Our experts offer specialised care for chronic and acute heart conditions, with 24/7 access to specialists and high-tech equipment for diagnosis and treatment. The dedicated Cardiac Rehabilitation Program provides comprehensive support after surgery, including specialist appointments, education, and exercise guidance.
          </p>
          <button className="bg-[#0056B3] text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Book Your Appointment Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default Best;
