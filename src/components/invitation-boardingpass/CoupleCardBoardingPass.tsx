'use client'

import Image from 'next/image'
import SectionReveal from '@/components/ui/SectionReveal'
import type { Couple } from '@/lib/types'

interface CoupleBoardingPassProps { couple: Couple }

export default function CoupleBoardingPass({ couple }: CoupleBoardingPassProps) {
  // v2.1 - Force horizontal mobile layout always
  return (
    <section className="section-padding relative overflow-hidden" style={{ background: '#F5EFE7' }}>
      <div className="container-luxury relative z-10">
        
        {/* Title */}
        <SectionReveal className="text-center mb-16">
          <p className="text-[#8B7355] text-xs tracking-[0.5em] uppercase mb-4 font-bold" style={{ fontFamily: 'var(--font-poppins)' }}>
            Flight Passengers
          </p>
          <h2 className="text-5xl md:text-6xl text-[#2C2416] mb-6" style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontWeight: 400 }}>
            Our Journey
          </h2>
          <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-[#8B7355] to-transparent" />
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Passenger 01 - Groom */}
          <SectionReveal delay={0.1} direction="left">
            <PassengerCard 
              number="01"
              role="THE GROOM"
              person={couple.groom}
              side="left"
            />
          </SectionReveal>

          {/* Passenger 02 - Bride */}
          <SectionReveal delay={0.2} direction="right">
            <PassengerCard 
              number="02"
              role="THE BRIDE"
              person={couple.bride}
              side="right"
            />
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}

interface PassengerCardProps {
  number: string
  role: string
  person: Couple['groom'] | Couple['bride']
  side: 'left' | 'right'
}

function PassengerCard({ number, role, person, side }: PassengerCardProps) {
  return (
    <div className="bg-white shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500" style={{ 
      border: '3px solid #D4C5B9',
      borderRadius: '12px'
    }}>
      
      {/* Header */}
      <div className="bg-gradient-to-r from-[#E8DED2] to-[#F5EFE7] px-6 py-4 flex items-center justify-between border-b-2 border-dashed border-[#D4C5B9]">
        <div>
          <p className="text-xs text-[#8B7355] tracking-[0.3em] uppercase font-bold">Passenger {number}</p>
          <p className="text-sm text-[#5A4A42] tracking-wider font-semibold">{role}</p>
        </div>
        <div className="w-16 h-16 rounded-full bg-white border-2 border-[#8B7355] flex items-center justify-center text-2xl font-bold text-[#2C2416]">
          {number}
        </div>
      </div>

      {/* Body - ALWAYS HORIZONTAL - INLINE STYLE */}
      <div className="p-4 sm:p-6">
        <div className="flex flex-row gap-3 sm:gap-4 md:gap-6">
          
          {/* Photo Column - INLINE WIDTH 40% mobile, 50% desktop */}
          <div style={{ width: 'clamp(35%, 40%, 45%)' }} className="flex-shrink-0">
            <div className="relative group">
              <div className={`relative w-full aspect-[3/4] overflow-hidden ${side === 'left' ? 'clip-passport-left' : 'clip-passport-right'}`} style={{ background: '#E8DED2' }}>
                <Image 
                  src={person.photo} 
                  alt={person.fullName} 
                  fill 
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105" 
                  sizes="(max-width: 768px) 40vw, 25vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              
              {/* Stamp Effect */}
              <div className="absolute top-2 right-2 md:top-4 md:right-4 w-12 h-12 md:w-20 md:h-20 rounded-full border-2 md:border-4 border-[#B76E79]/40 flex items-center justify-center rotate-12 bg-white/80">
                <span className="text-[#B76E79] text-[8px] md:text-xs font-bold tracking-wider" style={{ fontFamily: 'var(--font-poppins)' }}>VIP</span>
              </div>
            </div>
          </div>

          {/* Info Column - INLINE WIDTH 60% mobile, 50% desktop */}
          <div style={{ width: 'clamp(55%, 60%, 65%)' }} className="flex flex-col justify-center">
            <div className="space-y-2 sm:space-y-3 md:space-y-4">
              
              {/* Full Name */}
              <div>
                <p className="text-[9px] sm:text-[10px] md:text-xs text-[#8B7355] tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-1 font-bold leading-tight">Full Name</p>
                <p className="text-xs sm:text-sm md:text-lg lg:text-xl text-[#2C2416] font-bold leading-tight" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {person.fullName}
                </p>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-1 sm:gap-2 md:gap-4 my-1 sm:my-2">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#D4C5B9] to-transparent" />
                <div className="text-[8px] sm:text-[10px] md:text-xs text-[#8B7355] tracking-[0.2em] font-bold">❖</div>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#D4C5B9] to-transparent" />
              </div>

              {/* Parents */}
              <div>
                <p className="text-[9px] sm:text-[10px] md:text-xs text-[#8B7355] tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-1 font-bold leading-tight">Son/Daughter of</p>
                <p className="text-[11px] sm:text-xs md:text-sm lg:text-base text-[#2C2416] font-bold leading-snug" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {person.father}
                </p>
                <p className="text-[11px] sm:text-xs md:text-sm lg:text-base text-[#2C2416] font-bold leading-snug" style={{ fontFamily: 'var(--font-poppins)' }}>
                  & {person.mother}
                </p>
              </div>

              {/* Passport Number (Instagram) */}
              {person.instagram && (
                <div className="bg-[#F5EFE7] p-2 sm:p-3 md:p-4 rounded-md md:rounded-lg border border-[#D4C5B9]">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-[7px] sm:text-[8px] md:text-[10px] text-[#8B7355] tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-0.5 sm:mb-1 font-bold">Passport ID</p>
                      <p className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm text-[#2C2416] font-mono font-bold truncate">
                        {person.instagram.replace('@', '').toUpperCase().padEnd(12, 'X')}
                      </p>
                    </div>
                    <a 
                      href={`https://instagram.com/${person.instagram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 text-[#B76E79] hover:text-[#8B4F5A] transition-colors"
                      aria-label={`Instagram ${person.instagram}`}
                    >
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer - Perforation */}
      <div className="relative h-4 bg-[#E8DED2]">
        <div className="absolute inset-0 flex items-center justify-between px-2">
          {[...Array(30)].map((_, i) => (
            <div key={i} className="w-1 h-1 rounded-full bg-[#8B7355]/30" />
          ))}
        </div>
      </div>
    </div>
  )
}

<style jsx global>{`
.clip-passport-left {
  clip-path: polygon(0 0, 100% 0, 100% 85%, 95% 100%, 85% 100%, 80% 92%, 70% 92%, 65% 100%, 55% 100%, 50% 92%, 40% 92%, 35% 100%, 25% 100%, 20% 92%, 10% 92%, 5% 100%, 0 85%);
}

.clip-passport-right {
  clip-path: polygon(0 0, 100% 0, 100% 85%, 95% 100%, 90% 92%, 80% 92%, 75% 100%, 65% 100%, 60% 92%, 50% 92%, 45% 100%, 35% 100%, 30% 92%, 20% 92%, 15% 100%, 5% 100%, 0 85%);
}
`}</style>
