export default function About() {
  const stats = [
    { number: '150+', label: 'Projects Completed' },
    { number: '98%', label: 'Client Satisfaction' },
    { number: '8+', label: 'Years Experience' },
  ]

  return (
    <section id="about" className="py-24 bg-darkGrey">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About <span className="text-gold">Corelink</span>
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-8">
              We are a premium web development studio specializing in creating digital experiences
              that don't just look exceptional—they perform. Our team combines technical expertise
              with creative innovation to deliver solutions that drive real business results.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              At Corelink, we believe in building lasting partnerships with our clients. Every project
              is an opportunity to exceed expectations, push boundaries, and create something extraordinary.
              We work with brands that value quality, innovation, and measurable success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-8 bg-black rounded-xl border border-gold/20 hover:border-gold transition-all duration-300 hover:glow-gold"
              >
                <div className="text-5xl font-bold text-gold mb-2">
                  {stat.number}
                </div>
                <div className="text-white/70 text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
