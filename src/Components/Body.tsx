type PublishedProject = {
  title: string
  href: string
  description: string
}

// Add projects here only once they are ready to be public.
const publishedProjects: readonly PublishedProject[] = []

function Body() {
  return (
    <>
      <section className="about" aria-labelledby="about-heading">
        <h2 className="command" id="about-heading">
          <span aria-hidden="true">$</span> cat about.md
        </h2>
        <div className="command-output prose">
          <p className="greeting">Hey, I'm Rob.</p>
          <p>I'm a software engineer who enjoys building things, occasionally well past bedtime.</p>
          <p>Away from the keyboard, you'll probably find me playing guitar or bass, gaming, or planning my next tattoo.</p>
        </div>
      </section>
      {publishedProjects.length > 0 && (
        <section className="projects" aria-labelledby="projects-heading">
          <h2 className="command" id="projects-heading">
            <span aria-hidden="true">$</span> ls projects/
          </h2>
          <ul className="command-output project-list">
            {publishedProjects.map((project) => (
              <li key={project.href}>
                <a href={project.href}>{project.title}</a>
                <p className="project-description">{project.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

export default Body
