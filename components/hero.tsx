'use client'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-16 border-b-4 border-primary bg-background overflow-x-hidden">
      <div className="max-w-5xl w-full space-y-8">
        <div className="flex flex-col items-center md:items-start gap-8 md:gap-12 md:flex-row">
          <div className="flex-shrink-0">
            <div className="anime-photo-frame w-48 h-56 md:w-56 md:h-64">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/jm-removebg-preview-Bii57q3S7uDvqTGxTOFhHwGu0yZnGB.png"
                alt="John Michael P. Estevez"
                className="w-full h-full object-cover filter saturate-125 contrast-110"
              />
              <div className="absolute inset-0 border-2 border-primary pointer-events-none"></div>
            </div>
          </div>
          
          <div className="flex-1 space-y-3 md:space-y-4 min-w-0">
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-primary break-words">
            JOHN MICHAEL
          </h1>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground break-words">
            P. ESTEVEZ
          </h1>
          </div>
        </div>
        
        <div className="anime-section space-y-3">
          <p className="text-lg md:text-2xl font-semibold text-foreground">
            IT PROFESSIONAL & NETWORK ADMINISTRATOR
          </p>
          <p className="text-md md:text-lg text-foreground/80 max-w-2xl leading-relaxed">
            Information Technology graduate dedicated to technical excellence, continuous learning, and contributing to organizational success through innovative solutions.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-8 border-t-4 border-primary">
          <a 
            href="mailto:estevezjmichael@gmail.com"
            className="px-8 py-4 bg-primary text-primary-foreground font-bold text-base sm:text-lg text-center hover:opacity-90 transition border-2 border-primary"
          >
            GET IN TOUCH
          </a>
          <a 
            href="https://www.linkedin.com/in/john-michael-estevez-b2879335a/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border-2 border-primary text-primary font-bold text-base sm:text-lg text-center hover:bg-primary hover:text-primary-foreground transition"
          >
            LINKEDIN
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-8 border-t-4 border-primary">
          <div className="border-2 border-primary p-4 min-w-0">
            <p className="text-sm font-bold text-primary uppercase">Phone</p>
            <p className="text-foreground font-semibold">0998-317-8709</p>
          </div>
          <div className="border-2 border-primary p-4 min-w-0">
            <p className="text-sm font-bold text-primary uppercase">Email</p>
            <p className="text-foreground font-semibold break-all">estevezjmichael@gmail.com</p>
          </div>
          <div className="border-2 border-primary p-4 min-w-0 sm:col-span-2 md:col-span-1">
            <p className="text-sm font-bold text-primary uppercase">Location</p>
            <p className="text-foreground font-semibold">San Pablo City, Laguna</p>
          </div>
        </div>
      </div>
    </section>
  )
}
