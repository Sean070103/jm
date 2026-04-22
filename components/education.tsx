'use client'

export default function Education() {
  return (
    <section className="px-4 md:px-8 lg:px-16 py-20 md:py-32 border-b-4 border-primary bg-background">
      <div className="max-w-5xl mx-auto space-y-12">
        <div>
          <h2 className="text-5xl md:text-6xl font-bold text-primary border-b-4 border-primary pb-6">
            EDUCATION
          </h2>
        </div>

        <div className="space-y-8">
          <div className="border-l-4 border-primary pl-5 md:pl-8 space-y-4 min-w-0">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                BACHELOR OF SCIENCE IN INFORMATION TECHNOLOGY
              </h3>
              <p className="text-lg font-bold text-primary whitespace-nowrap">2021 - 2025</p>
            </div>
            <div className="space-y-2">
              <p className="text-xl font-semibold text-primary">Major: Network Administration</p>
              <p className="text-lg text-foreground">Laguna State Polytechnic University</p>
              <p className="text-lg text-foreground">San Pablo City, Laguna Campus</p>
            </div>
            <div className="border-t-2 border-primary pt-4">
              <p className="text-foreground leading-relaxed">
                Comprehensive study of information technology with specialized focus on network administration, including LAN/WAN configuration, IP addressing, network security, and system management.
              </p>
            </div>
          </div>

          <div className="bg-secondary/50 border-2 border-primary p-6 md:p-8">
            <h3 className="text-2xl font-bold text-primary mb-4">ACADEMIC FOCUS AREAS</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="font-bold text-primary">Core Subjects</p>
                <ul className="space-y-2 text-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">▪</span>
                    <span>Network Administration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">▪</span>
                    <span>System Administration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">▪</span>
                    <span>IT Infrastructure</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <p className="font-bold text-primary">Technical Skills</p>
                <ul className="space-y-2 text-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">▪</span>
                    <span>Network Configuration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">▪</span>
                    <span>Database Management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">▪</span>
                    <span>IT Support Services</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
