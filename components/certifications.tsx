'use client'

export default function Certifications() {
  const certifications = [
    {
      title: 'TESDA National Certificate II (NC II)',
      detail: 'Computer System Servicing',
      date: 'In Progress',
    },
    {
      title: '15th EdukCircle International Convention',
      detail: 'Engineering and Computer Technology',
      date: 'December 2023',
    },
    {
      title: 'Strategies for Success',
      detail: 'Modernizing Business Operations',
      date: 'November 2023',
    },
    {
      title: 'Y4IT',
      detail: 'Youth for Information Technology',
      date: 'November 2022',
    },
  ]

  return (
    <section className="px-4 md:px-8 lg:px-16 py-20 md:py-32 border-b-4 border-primary bg-background">
      <div className="max-w-5xl mx-auto space-y-12">
        <div>
          <h2 className="text-5xl md:text-6xl font-bold text-primary border-b-4 border-primary pb-6">
            CERTIFICATIONS & SEMINARS
          </h2>
        </div>

        <div className="space-y-4">
          {certifications.map((cert, index) => (
            <div key={index} className="border-2 border-primary p-5 md:p-6 hover:bg-secondary/30 transition min-w-0">
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-2">
                <h3 className="text-xl md:text-2xl font-bold text-foreground break-words">{cert.title}</h3>
                <p className="text-lg font-bold text-primary whitespace-nowrap">{cert.date}</p>
              </div>
              <p className="text-base md:text-lg text-foreground">{cert.detail}</p>
            </div>
          ))}
        </div>

        <div className="bg-secondary/50 border-2 border-primary p-6 md:p-8">
          <h3 className="text-2xl font-bold text-primary mb-6">PROFESSIONAL DEVELOPMENT</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-primary pl-4">
              <p className="font-bold text-foreground text-lg">Continuous Learning Commitment</p>
              <p className="text-foreground mt-2">Actively pursuing professional certifications and attending industry seminars to stay updated with the latest technologies and best practices in IT and network administration.</p>
            </div>
            <div className="border-l-4 border-primary pl-4">
              <p className="font-bold text-foreground text-lg">Industry Recognition</p>
              <p className="text-foreground mt-2">Participated in prestigious IT conventions and workshops, demonstrating commitment to professional growth and networking within the technology sector.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
