export default function Testimonials() {
  const testimonials = [
    {
      quote: 'Corelink transformed our online presence completely. The attention to detail and technical expertise is unmatched. Our conversion rate increased by 240%.',
      author: 'Sarah Mitchell',
      position: 'CEO, Luxe Fashion',
    },
    {
      quote: 'Working with Corelink was a game-changer. They understood our vision and delivered a solution that exceeded all expectations. Truly world-class.',
      author: 'Michael Chen',
      position: 'Founder, TechVenture',
    },
    {
      quote: 'The team at Corelink is phenomenal. Professional, responsive, and incredibly talented. They built us a platform that our clients love.',
      author: 'Emily Rodriguez',
      position: 'Director, Wellness Group',
    },
  ]

  return (
    <section id="testimonials" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Client <span className="text-gold">Testimonials</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Don't just take our word for it—hear from our clients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-darkGrey p-8 rounded-xl border border-gold/20 hover:border-gold transition-all duration-300 hover:glow-gold"
            >
              <div className="text-gold text-5xl mb-4">"</div>
              <p className="text-white/80 mb-6 leading-relaxed">
                {testimonial.quote}
              </p>
              <div className="border-t border-gold/20 pt-4">
                <p className="text-gold font-semibold">
                  {testimonial.author}
                </p>
                <p className="text-white/60 text-sm">
                  {testimonial.position}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
