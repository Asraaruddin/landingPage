'use client'
import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

type FAQItem = {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: 'What is a heart attack?',
    answer:
      'A heart attack occurs when blood flow to a part of the heart is blocked, usually by a blood clot, causing damage to the heart muscle.',
  },
  {
    question: 'Why do I need a coronary angiogram?',
    answer:
      'A coronary angiogram helps doctors see blockages or narrowing in the coronary arteries and decide the best treatment.',
  },
  {
    question: 'What are the symptoms of a heart attack?',
    answer:
      'Common symptoms include chest pain, shortness of breath, sweating, nausea, and pain radiating to the arm, neck, or jaw.',
  },
  {
    question: 'What is an echocardiogram?',
    answer:
      'An echocardiogram is an ultrasound test that shows the structure and function of the heart.',
  },
  {
    question: 'What is coronary artery disease (CAD)?',
    answer:
      'CAD is a condition where the coronary arteries become narrowed or blocked due to plaque buildup.',
  },
]

const FaqFooter: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <>
      {/* FAQ SECTION */}
      <section className="bg-white py-20">
        <h2 className="text-center text-4xl font-semibold text-[#0B4DB8] mb-12">
          FAQ&apos;s
        </h2>

        <div className="max-w-6xl mx-auto px-4 space-y-4">
          {faqs.map((faq: FAQItem, index: number) => (
            <div
              key={index}
              className="bg-[#EAEAEA] rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-6 py-5 text-left"
              >
                <span className="text-lg font-semibold text-[#0B4DB8]">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`w-6 h-6 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`px-6 overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-40 pb-5' : 'max-h-0'
                }`}
              >
                <p className="text-gray-700 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-[#1E4D8B] to-[#18A6A6] py-8">
        <p className="text-center text-white text-lg">
          © 2025 Manipal Hospitals. All Rights Reserved by Manipal
        </p>
      </footer>
    </>
  )
}

export default FaqFooter
