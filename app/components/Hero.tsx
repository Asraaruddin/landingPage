import React from "react"
import { FaUserMd, FaHeartbeat } from "react-icons/fa"

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">

      {/* Background Image - Fixed zoomed in issue */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center scale-110"
        style={{ backgroundImage: "url('/cardio.webp')" }}
      />

      {/* Soft warm overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />

      {/* Content Wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20 min-h-screen flex items-center">
        <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">

          {/* LEFT CONTENT */}
          <div className="text-white max-w-xl space-y-5">

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
              Comprehensive <br />
              In-Patient Cardiac <br />
              Care You Can Trust
            </h1>

            <p className="text-sm sm:text-base opacity-90">
              at Manipal Hospital Old Airport Road
            </p>

            <p className="text-sm sm:text-base opacity-95 max-w-md">
              Specialized in TAVI, CABG, Valve Repairs,
              Laser Angioplasty & Advanced Heart Procedures
            </p>

            {/* Feature Pills */}
            <div className="flex flex-col gap-4 pt-6 max-w-sm">
              <div className="flex items-center gap-4 bg-[#C97A3D] px-5 py-3 rounded-xl text-sm font-semibold">
                <FaUserMd className="text-xl" />
                Expert Cardiac Surgeons
              </div>

              <div className="flex items-center gap-4 bg-[#C97A3D] px-5 py-3 rounded-xl text-sm font-semibold">
                <FaHeartbeat className="text-xl" />
                High Success Rate Procedures
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="w-full sm:w-[400px] lg:w-[380px] xl:w-[420px]">
            <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 space-y-4">

              <h3 className="text-xl sm:text-2xl font-semibold text-[#0A6C7D] text-center">
                Book Appointment
              </h3>

              <div>
                <label className="text-sm font-medium text-[#0A6C7D]">
                  Name *
                </label>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1CB5A3] focus:ring-1 focus:ring-[#1CB5A3]"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-[#0A6C7D]">
                  Email Address *
                </label>
                <input
                  type="email"
                  placeholder="example@gmail.com"
                  className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1CB5A3] focus:ring-1 focus:ring-[#1CB5A3]"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-[#0A6C7D]">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  placeholder="Please Enter your Number"
                  className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1CB5A3] focus:ring-1 focus:ring-[#1CB5A3]"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-[#0A6C7D]">
                  Message
                </label>
                <textarea
                  rows={3}
                  placeholder="Please Enter your Message"
                  className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1CB5A3] focus:ring-1 focus:ring-[#1CB5A3] resize-none"
                />
              </div>

              <button className="w-full bg-[#1CB5A3] text-white py-3 rounded-xl font-semibold hover:bg-[#159887] transition-colors duration-300">
                Book An Appointment
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero