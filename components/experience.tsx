'use client'

export default function Experience() {
  return (
    <section className="px-4 md:px-8 lg:px-16 py-20 md:py-32 border-b-4 border-primary bg-background">
      <div className="max-w-5xl mx-auto space-y-12">
        <div>
          <h2 className="text-5xl md:text-6xl font-bold text-primary border-b-4 border-primary pb-6">
            EXPERIENCE
          </h2>
        </div>

        <div className="space-y-8">
          <div className="border-l-4 border-primary pl-5 md:pl-8 space-y-4 min-w-0">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">IT INTERN</h3>
              <p className="text-lg font-bold text-primary">FEB 2025 - MAY 2025</p>
            </div>
            <p className="text-xl font-semibold text-primary">
              CONCENTRIX CVG PHILS INC. - NUVALI
            </p>
            <ul className="space-y-3 text-lg text-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">▪</span>
                <span>Provided IT support to agents by troubleshooting and configuring hardware and software issues to ensure efficient operations</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">▪</span>
                <span>Managed and maintained company assets, ensuring proper functionality, availability, and accurate documentation</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">▪</span>
                <span>Assisted in daily IT operations within a fast-paced corporate environment</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">▪</span>
                <span>Collaborated with the IT team to resolve technical concerns and improve workflows</span>
              </li>
            </ul>
          </div>

          <div className="bg-secondary/50 border-2 border-primary p-6 md:p-8">
            <h3 className="text-2xl font-bold text-primary mb-2">KEY ACHIEVEMENTS</h3>
            <ul className="space-y-2 text-lg text-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">▪</span>
                <span>Maintained reliable system performance in fast-paced corporate environment</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">▪</span>
                <span>Successfully resolved technical issues improving operational efficiency</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
