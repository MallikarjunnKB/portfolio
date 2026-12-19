import { navLinks, profile } from '../../data'

export function Header() {
  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#top">{profile.shortName}</a>
        <nav aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}