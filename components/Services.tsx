export default function Services() {
  const services = [
    {
      title: 'Web Design',
      description: 'Stunning, user-centric designs that captivate and engage your audience.',
      icon: '🎨',
    },
    {
      title: 'Web Development',
      description: 'Custom-built, scalable solutions using cutting-edge technologies.',
      icon: '💻',
    },
    {
      title: 'E-Commerce Solutions',
      description: 'Powerful online stores that drive sales and maximize conversions.',
      icon: '🛒',
    },
    {
      title: 'Branding & UI/UX',
      description: 'Strategic brand identities and intuitive interfaces that resonate.',
      icon: '✨',
    },
  ]

  return (
    <section id="services" className="py-24 bg-darkGrey">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-gold">Services</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Comprehensive solutions tailored to elevate your digital presence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-black p-8 rounded-xl border border-gold/20 hover:border-gold transition-all duration-300 transform hover:-translate-y-2 hover:glow-gold group cursor-pointer"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gold mb-3">
                {service.title}
              </h3>
              <p className="text-white/70">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
