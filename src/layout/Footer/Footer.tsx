
import { profile } from '../../data'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        © {currentYear} {profile.name}.{' '}
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        {' · '}
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </div>
    </footer>
  )
}
