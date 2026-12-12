function Body() {
  return (
    <section className="about" aria-labelledby="about-heading">
      <h2 className="command" id="about-heading">
        <span aria-hidden="true">$</span> cat about.md
      </h2>
      <div className="command-output prose">
        <p className="greeting">Hi, I'm Rob!</p>
        <p>Software engineer by day (and sometimes night), I love to build new things.</p>
        <p>Also something of a music nerd (guitar and bass), tattoos, gaming enthusiast, and a fan of all things tech.</p>
      </div>
    </section>
  )
}

export default Body
