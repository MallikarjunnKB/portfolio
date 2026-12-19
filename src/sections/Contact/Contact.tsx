import { profile } from '../../data'

export function Contact() {
  return (
    <section id="contact">
      <div className="wrap contact">
        <h2>Let’s talk</h2>
        <p className="sub">
          Have a chatbot or web app in mind? Email me a short description of what you need, or message me on LinkedIn.
        </p>
        <div className="actions">
          <a className="btn primary" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn ghost" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </section>
  )
}