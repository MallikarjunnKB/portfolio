import { services } from '../../data'

export function Services() {
  return (
    <section id="work">
      <div className="wrap">
        <h2>What I build</h2>
        <p className="sub">Three kinds of work, each delivered end to end.</p>
        <div className="rows">
          {services.map((service) => (
            <div className="row" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}