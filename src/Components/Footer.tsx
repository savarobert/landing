function Footer() {
  const date = new Date().getFullYear()

  return (
    <footer>
      <section className="connect" aria-labelledby="connect-heading">
        <h2 className="command" id="connect-heading">
          <span aria-hidden="true">$</span> connect --social-media
        </h2>
        <nav className="command-output social-links" aria-label="Connect with Robert">
          <a href="https://github.com/savarobert" data-umami-event="outbound-link-click" data-umami-event-url="https://github.com/savarobert">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href="https://www.linkedin.com/in/savarobert" data-umami-event="outbound-link-click" data-umami-event-url="https://www.linkedin.com/in/savarobert">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href="mailto:contact@robertsava.com" data-umami-event="outbound-link-click" data-umami-event-url="mailto:contact@robertsava.com">
            Email <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </section>

      <div className="colophon">
        <p className="command"><span aria-hidden="true">$</span> cat source_info.txt</p>
        <p className="command-output source-info">
          Source code available at{' '}
          <a href="https://github.com/savarobert/landing" data-umami-event="outbound-link-click" data-umami-event-url="https://github.com/savarobert/landing">
            github.com/savarobert/landing
          </a>
        </p>
        <p className="copyright">© {date} Robert Sava</p>
        <p className="command idle-prompt" aria-hidden="true">
          <span>$</span> <span className="cursor" />
        </p>
      </div>
    </footer>
  )
}

export default Footer
