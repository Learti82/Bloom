import { LeafLogo } from './Icons'

const columns = [
  {
    title: 'Shop',
    links: ['Serums', 'Moisturisers', 'Oils', 'Sets', 'Gift Cards'],
  },
  {
    title: 'About',
    links: ['Our Story', 'Ingredients', 'Sustainability', 'Journal', 'Careers'],
  },
  {
    title: 'Support',
    links: ['Contact', 'Shipping', 'Returns', 'FAQ', 'Track Order'],
  },
  {
    title: 'Connect',
    links: ['Instagram', 'Pinterest', 'TikTok', 'Newsletter'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-brown text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <LeafLogo className="h-8 w-8 text-sage-light" />
              <span className="font-serif text-2xl tracking-[0.3em]">BLOOM</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
              Skincare rooted in nature. Gentle, clean botanicals crafted for
              sensitive skin since 2018.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm uppercase tracking-[0.2em] text-sage-light">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-cream/70 transition-colors hover:text-cream">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/15 pt-8 text-xs text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Bloom Skincare. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-cream">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-cream">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
