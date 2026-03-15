import projects from "../data/projects"

export default function Projects() {

  return (

    <section>

      <h2>Projects</h2>

      <div className="grid">

        {projects.map((project, i) => (

          <div className="card project" key={i}>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

          </div>

        ))}

      </div>

    </section>

  )

}