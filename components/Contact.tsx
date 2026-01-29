'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    details: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you for your inquiry! We will get back to you soon.')
    setFormData({ name: '', email: '', company: '', details: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="py-24 bg-darkGrey">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Let's Build Something <span className="text-gold">Extraordinary</span>
            </h2>
            <p className="text-xl text-white/70">
              Ready to elevate your digital presence? Get in touch with us today.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full px-6 py-4 bg-black border border-gold/20 rounded-lg text-white placeholder-white/50 focus:border-gold focus:outline-none transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full px-6 py-4 bg-black border border-gold/20 rounded-lg text-white placeholder-white/50 focus:border-gold focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company Name"
                required
                className="w-full px-6 py-4 bg-black border border-gold/20 rounded-lg text-white placeholder-white/50 focus:border-gold focus:outline-none transition-colors"
              />
            </div>

            <div>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleChange}
                placeholder="Tell us about your project"
                required
                rows={6}
                className="w-full px-6 py-4 bg-black border border-gold/20 rounded-lg text-white placeholder-white/50 focus:border-gold focus:outline-none transition-colors resize-none"
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="px-12 py-4 bg-gold text-black font-semibold rounded-lg hover:glow-gold-strong transition-all duration-300 transform hover:scale-105"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
