'use client'

export default function Contact() {
  return (
    <section className="px-4 md:px-8 lg:px-16 py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="max-w-5xl mx-auto space-y-12">
        <div>
          <h2 className="text-5xl md:text-6xl font-bold border-b-4 border-primary-foreground pb-6 text-white">
            LET&apos;S CONNECT
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <div className="border-2 border-primary-foreground p-6 md:p-8 space-y-6 min-w-0">
            <div>
              <p className="text-xl font-bold mb-3 border-b-2 border-primary-foreground pb-2 text-white">
                REACH OUT
              </p>
              <p className="text-lg leading-relaxed text-primary-foreground">
                I&apos;m always interested in hearing about new opportunities and collaborating on interesting projects. Feel free to contact me through any of the channels below.
              </p>
            </div>
          </div>

          <div className="space-y-4 min-w-0">
            <a
              href="mailto:estevezjmichael@gmail.com"
              className="border-2 border-primary-foreground p-5 md:p-6 block hover:bg-primary-foreground hover:text-primary transition min-w-0"
            >
              <p className="text-sm font-bold uppercase mb-1 text-gray-200">Email</p>
              <p className="text-xl md:text-2xl font-bold text-white break-all">estevezjmichael@gmail.com</p>
            </a>
            <a
              href="tel:+639983178709"
              className="border-2 border-primary-foreground p-5 md:p-6 block hover:bg-primary-foreground hover:text-primary transition"
            >
              <p className="text-sm font-bold uppercase mb-1 text-gray-200">Phone</p>
              <p className="text-xl md:text-2xl font-bold text-white">0998-317-8709</p>
            </a>
          </div>
        </div>

        <div className="border-2 border-primary-foreground p-8">
          <h3 className="text-2xl font-bold mb-6 text-white">SOCIAL & PROFESSIONAL NETWORKS</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="https://www.linkedin.com/in/john-michael-estevez-b2879335a/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-primary-foreground p-4 hover:bg-primary-foreground hover:text-primary transition flex items-center justify-between"
            >
              <span className="font-bold text-lg text-white">LINKEDIN</span>
              <span className="text-2xl text-white">→</span>
            </a>
            <div className="border-2 border-primary-foreground p-4">
              <p className="font-bold text-lg text-white">San Pablo City, Laguna</p>
              <p className="text-sm mt-1 text-gray-200">Philippines</p>
            </div>
          </div>
        </div>

        <div className="text-center border-t-4 border-primary-foreground pt-8">
          <p className="text-lg font-semibold text-white">
            © 2025 John Michael P. Estevez. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  )
}
