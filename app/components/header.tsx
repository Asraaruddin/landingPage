// components/Header.tsx
import React from 'react'
import Image from 'next/image'

const Header: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex flex-col">
          <div className="flex items-center space-x-2">
            <Image
              src="/logo_new.webp"
              alt="Manipal Hospitals Logo"
              width={150}
              height={150}
              className="object-contain"
            />
          </div>
        </div>

        {/* Call Button */}
        <a
          href="tel:9873597359"
          className="bg-blue-700 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-800 transition"
        >
          Call : 9873597359
        </a>
      </div>
    </header>
  )
}

export default Header
