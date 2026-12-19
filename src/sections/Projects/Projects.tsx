import { projects } from '../../data'

export function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <h2>Projects</h2>
        <p className="sub">Each project below will have a live demo and source code.</p>
        <div className="rows">
          {projects.map((project) => (
            <div className="row" key={project.title}>
              <h3>
                {project.title}
                <span className="chip">{project.status}</span>
              </h3>
              <div>
                <p>{project.description}</p>
                <span className="stack">{project.stack}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}