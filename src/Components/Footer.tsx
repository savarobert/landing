import { useEffect, useRef, useState } from 'react'

function Footer() {
  const date = new Date().getFullYear()
  const [copyStatus, setCopyStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const copyAttempt = useRef(0)

  useEffect(() => () => {
    copyAttempt.current += 1
    if (copyTimer.current !== null) clearTimeout(copyTimer.current)
  }, [])

  async function copyEmail() {
    const attempt = ++copyAttempt.current
    if (copyTimer.current !== null) clearTimeout(copyTimer.current)
    setCopyStatus('idle')

    let result: 'success' | 'error'
    try {
      await navigator.clipboard.writeText('contact@robertsava.com')
      result = 'success'
    } catch {
      result = 'error'
    }

    if (attempt !== copyAttempt.current) return
    setCopyStatus(result)
    copyTimer.current = setTimeout(() => {
      setCopyStatus('idle')
      copyTimer.current = null
    }, 2500)
  }

  return (
    <footer>
      <section className="connect" aria-labelledby="connect-heading">
        <h2 className="command" id="connect-heading">
          <span aria-hidden="true">$</span> connect
        </h2>
        <nav className="command-output social-links" aria-label="Connect with Robert">
          <a href="https://github.com/savarobert" data-umami-event="outbound-link-click" data-umami-event-url="https://github.com/savarobert">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href="https://www.linkedin.com/in/savarobert" data-umami-event="outbound-link-click" data-umami-event-url="https://www.linkedin.com/in/savarobert">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <span className="email-actions">
            <a href="mailto:contact@robertsava.com" data-umami-event="outbound-link-click" data-umami-event-url="mailto:contact@robertsava.com">
              Email <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="copy-email"
              onClick={copyEmail}
              aria-label="Copy email address"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
                <rect x="8" y="8" width="12" height="12" rx="2" />
                <path d="M16 8V4H4v12h4" />
              </svg>
              <span>{copyStatus === 'success' ? 'Copied!' : copyStatus === 'error' ? 'Copy failed' : 'Copy email'}</span>
            </button>
          </span>
        </nav>
        <p className="copy-status" role="status" aria-live="polite">
          {copyStatus === 'success' ? 'Email address copied to clipboard.' : copyStatus === 'error' ? 'Could not copy email address. Please use the Email link.' : ''}
        </p>
      </section>

      <div className="colophon">
        <div className="footer-row">
          <p className="copyright">© {date} Robert Sava</p>
          <a href="https://github.com/savarobert/landing" data-umami-event="outbound-link-click" data-umami-event-url="https://github.com/savarobert/landing">
            View source <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="command idle-prompt" aria-hidden="true">
          <span>$</span> <span className="cursor" />
        </p>
      </div>
    </footer>
  )
}

export default Footer
