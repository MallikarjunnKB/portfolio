import { skillGroups } from '../../data'

export function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="wrap">
        <h2>Skills</h2>
        <p className="sub">The tools I use most.</p>
        <div className="rows">
          {skillGroups.map((group) => (
            <div className="row" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}