'use client'
import React, { useState } from 'react'
import Image from 'next/image'

type Treatment = {
  id: number
  title: string
  description: string
  image: string
}

const treatments: Treatment[] = [
  {
    id: 1,
    title: 'TAVI',
    image: '/Tavi.webp',
    description: `TAVI, or Transcatheter Aortic Valve Implantation, is a minimally invasive heart surgery that replaces a thickened aortic valve that can no longer fully open (aortic valve stenosis).

Aortic valve stenosis is a medical condition where the aortic valve becomes narrow and blocks the blood flow, making the heart work harder to flow blood. The aortic valve is situated between the left lower heart chamber (left ventricle) and the body's main artery (aorta).

Blood flow from the heart to the body is diminished if the valve does not open properly. TAVI is the surgical replacement of a defective aortic valve.`,
  },
  {
    id: 2,
    title: 'Mitra Clip / Mitral Valve Repair',
    image: '/pic2.webp',
    description:
      'MitraClip is a minimally invasive procedure used to repair a leaking mitral valve by clipping its leaflets together to reduce regurgitation.',
  },
  {
    id: 3,
    title: 'Impella',
    image: '/angigram.webp',
    description:
      'Impella is a small heart pump inserted through a catheter to help maintain blood flow during high-risk cardiac procedures.',
  },
  {
    id: 4,
    title: 'Left Atrial Appendage (LAA) Closure',
    image: '/ECG 2.webp',
    description:
      'LAA Closure reduces stroke risk in patients with atrial fibrillation by sealing the left atrial appendage.',
  },
  {
    id: 5,
    title: 'Coronary Artery Bypass Grafting (CABG)',
    image: '/Pace macker.webp',
    description:
      'CABG is a surgical procedure that improves blood flow to the heart by bypassing blocked coronary arteries.',
  },
]

const TreatmentsProcedures: React.FC = () => {
  const [active, setActive] = useState<Treatment>(treatments[0])

  return (
    <section className="bg-gradient-to-r from-[#1EA7A5] to-[#1E5A96] py-20">
      <h2 className="text-center text-4xl font-semibold text-white mb-16">
        Treatments and Procedures
      </h2>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* LEFT TABS */}
        <div className="lg:col-span-4 space-y-4">
          {treatments.map((item) => (
            <button
              key={item.id}
              onClick={() => setActive(item)}
              className={`w-full text-left px-6 py-4 rounded-xl font-medium transition-all border
                ${
                  active.id === item.id
                    ? 'bg-gradient-to-r from-[#0077B6] to-[#00B4D8] text-white border-transparent'
                    : 'bg-white text-black border-[#C084FC]'
                }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:col-span-8">
          <div className="bg-white/10 rounded-2xl p-6">
            <div className="relative w-full h-[320px] rounded-xl overflow-hidden mb-6">
              <Image
                src={active.image}
                alt={active.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            <p className="text-white text-lg leading-relaxed whitespace-pre-line">
              {active.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TreatmentsProcedures
