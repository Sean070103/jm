'use client'

export default function About() {
  return (
    <section className="px-4 md:px-8 lg:px-16 py-20 md:py-32 border-b-4 border-primary bg-background">
      <div className="max-w-5xl mx-auto space-y-12">
        <div>
          <h2 className="text-5xl md:text-6xl font-bold text-primary border-b-4 border-primary pb-6">
            ABOUT ME
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
          <div className="border-2 border-primary p-6 md:p-8 space-y-6">
            <div>
              <p className="text-lg md:text-xl text-foreground leading-relaxed">
                I am an Information Technology graduate, majoring in Network Administration, eager to launch my professional career in a dynamic and growth-oriented environment.
              </p>
            </div>
            <div className="border-t-2 border-primary pt-6">
              <p className="text-lg md:text-xl text-foreground leading-relaxed">
                I seek an opportunity where I can apply my academic knowledge, further develop my technical skills, and contribute to the success of the organization.
              </p>
            </div>
          </div>

          <div className="space-y-4 min-w-0">
            <div className="border-2 border-primary p-6 min-w-0">
              <h3 className="text-2xl font-bold text-primary mb-4">CORE VALUES</h3>
              <ul className="space-y-3 text-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold text-xl mt-1">▪</span>
                  <span>Dedicated to professional growth and continuous learning</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold text-xl mt-1">▪</span>
                  <span>Adaptable and committed to teamwork</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold text-xl mt-1">▪</span>
                  <span>Strong work ethic and professionalism</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
