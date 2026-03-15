export default function Skills() {

  const skills = [
    "AWS",
    "Docker",
    "Kubernetes",
    "Terraform",
    "GitHub Actions",
    "Linux"
  ]

  return (

    <section>

      <h2>Skills</h2>

      <div className="grid">

        {skills.map((skill, i) => (
          <div className="card" key={i}>
            {skill}
          </div>
        ))}

      </div>

    </section>

  )

}