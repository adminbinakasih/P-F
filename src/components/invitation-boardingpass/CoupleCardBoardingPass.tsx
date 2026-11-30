'use client'

import Image from 'next/image'
import SectionReveal from '@/components/ui/SectionReveal'
import type { Couple } from '@/lib/types'

interface CoupleBoardingPassProps { couple: Couple }

export default function CoupleCardBoardingPass({ couple }: CoupleBoardingPassProps) {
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

      {/* Body - HORIZONTAL ALWAYS - PURE CSS GRID */}
      <div style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: '40% 60%', gap: '1rem' }}>
        
        {/* Photo Column - 40% */}
        <div style={{ position: 'relative', aspectRatio: '3/4', overflow: 'hidden', background: '#E8DED2', borderRadius: '8px' }}>
          <Image 
            src={person.photo} 
            alt={person.fullName} 
            fill 
            style={{ objectFit: 'cover', objectPosition: 'top' }}
            sizes="(max-width: 768px) 40vw, 20vw"
            priority
          />
          
          {/* VIP Stamp */}
          <div style={{ 
            position: 'absolute', 
            top: '8px', 
            right: '8px', 
            width: '48px', 
            height: '48px',
            borderRadius: '50%',
            border: '2px solid rgba(183, 110, 121, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: 'rotate(12deg)',
            background: 'rgba(255, 255, 255, 0.8)'
          }}>
            <span style={{ color: '#B76E79', fontSize: '8px', fontWeight: 'bold', fontFamily: 'var(--font-poppins)' }}>VIP</span>
          </div>
        </div>

        {/* Info Column - 60% */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.75rem' }}>
          
          {/* Full Name */}
          <div>
            <p style={{ fontSize: '9px', color: '#8B7355', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 'bold', letterSpacing: '0.1em' }}>
              Full Name
            </p>
            <p style={{ fontSize: '12px', color: '#2C2416', fontWeight: 'bold', lineHeight: '1.2', fontFamily: 'var(--font-poppins)' }}>
              {person.fullName}
            </p>
          </div>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '4px 0' }}>
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, #D4C5B9, transparent)' }} />
            <div style={{ fontSize: '8px', color: '#8B7355', fontWeight: 'bold' }}>❖</div>
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, #D4C5B9, transparent)' }} />
          </div>

          {/* Parents */}
          <div>
            <p style={{ fontSize: '9px', color: '#8B7355', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 'bold', letterSpacing: '0.1em' }}>
              Son/Daughter of
            </p>
            <p style={{ fontSize: '11px', color: '#2C2416', fontWeight: 'bold', lineHeight: '1.3', fontFamily: 'var(--font-poppins)' }}>
              {person.father}
            </p>
            <p style={{ fontSize: '11px', color: '#2C2416', fontWeight: 'bold', lineHeight: '1.3', fontFamily: 'var(--font-poppins)' }}>
              & {person.mother}
            </p>
          </div>

          {/* Passport ID */}
          {person.instagram && (
            <div style={{ background: '#F5EFE7', padding: '8px', borderRadius: '6px', border: '1px solid #D4C5B9', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: '7px', color: '#8B7355', textTransform: 'uppercase', marginBottom: '2px', fontWeight: 'bold', letterSpacing: '0.1em' }}>
                  Passport ID
                </p>
                <p style={{ fontSize: '9px', color: '#2C2416', fontFamily: 'monospace', fontWeight: 'bold', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {person.instagram.replace('@', '').toUpperCase().padEnd(12, 'X')}
                </p>
              </div>
              <a 
                href={`https://instagram.com/${person.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#B76E79', flexShrink: 0 }}
                aria-label={`Instagram ${person.instagram}`}
              >
                <svg style={{ width: '16px', height: '16px' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          )}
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
