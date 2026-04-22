'use client'

export default function Skills() {
  const technicalSkills = [
    'Microsoft Office (Word, Excel, PowerPoint)',
    'Basic Networking Skills',
    'Networking (LAN/WAN basics, IP addressing)',
    'Basic IT support and software installation',
    'Technical Documentation & Reporting',
    'Hardware Troubleshooting & Configuration',
  ]

  const personalSkills = [
    'Adaptability and Ability to Work Under Pressure',
    'Excellent Interpersonal and Verbal Communication',
    'Strong Work Ethic and Professionalism',
    'Commitment to Continuous Learning',
    'Adopting New Tools and Technologies',
    'Team Collaboration',
  ]

  return (
    <section className="px-4 md:px-8 lg:px-16 py-20 md:py-32 border-b-4 border-primary bg-background">
      <div className="max-w-5xl mx-auto space-y-12">
        <div>
          <h2 className="text-5xl md:text-6xl font-bold text-primary border-b-4 border-primary pb-6">
            SKILLS
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <div className="border-2 border-primary p-6 md:p-8 space-y-6 min-w-0">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4 border-b-2 border-primary pb-3">
                TECHNICAL SKILLS
              </h3>
              <ul className="space-y-3">
                {technicalSkills.map((skill, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-primary font-bold text-lg">▪</span>
                    <span className="text-foreground text-base md:text-lg">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-2 border-primary p-6 md:p-8 space-y-6 min-w-0">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4 border-b-2 border-primary pb-3">
                PERSONAL SKILLS
              </h3>
              <ul className="space-y-3">
                {personalSkills.map((skill, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-primary font-bold text-lg">▪</span>
                    <span className="text-foreground text-base md:text-lg">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-secondary/50 border-2 border-primary p-6 md:p-8">
          <h3 className="text-2xl font-bold text-primary mb-6">PROFICIENCY AREAS</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {['Networking', 'IT Support', 'Hardware', 'Software Configuration', 'Asset Management', 'Documentation'].map((area, index) => (
              <div key={index} className="border-2 border-primary p-4 text-center min-w-0">
                <p className="font-bold text-primary text-xl md:text-2xl leading-tight break-words">{area}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
