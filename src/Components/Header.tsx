import avatarLogo from '../assets/avatar.jpeg'

function Header() {
  return (
    <header className="intro">
      <p className="command"><span aria-hidden="true">$</span> whoami</p>
      <div className="identity">
        <div>
          <h1>Robert Sava</h1>
          <p className="role">Software engineer</p>
        </div>
        <img
          className="avatar"
          src={avatarLogo}
          alt="Robert Sava"
          width="88"
          height="88"
        />
      </div>
    </header>
  )
}

export default Header
