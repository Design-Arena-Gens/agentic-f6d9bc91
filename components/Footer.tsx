export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black py-12 border-t border-gold/20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="text-2xl font-bold text-gold mb-4">
              CORELINK
            </div>
            <p className="text-white/60">
              Premium web development studio building digital experiences that convert.
            </p>
          </div>

          <div>
            <h3 className="text-gold font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Services', 'Portfolio', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-white/60 hover:text-gold transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-gold font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              {['LinkedIn', 'Twitter', 'Instagram', 'GitHub'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 bg-darkGrey rounded-lg flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all duration-300"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gold/20 pt-8 text-center">
          <p className="text-white/60">
            © {currentYear} Corelink Agency. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
