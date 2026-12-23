import '../styles/navbar.css'

function Logo() {
  return (
    <a href="#home" className="brand" aria-label="SIPAT home">
      <span className="brand-symbol" aria-hidden="true">
        <span className="brand-arc brand-arc-top" />
        <span className="brand-arc brand-arc-bottom" />
        <span className="brand-eye" />
      </span>
      <span className="brand-word">sipat</span>
    </a>
  )
}

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar container">
        <Logo />

        <div className="nav-links">
          <a href="#product">Product</a>
          <a href="#markets">Markets</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#pricing">Pricing</a>
          <a href="#partnerships">Partnerships</a>
        </div>

        <div className="nav-actions">
          <a href="#footer" className="sign-in">Sign In</a>
          <a href="#pricing" className="button button-lime nav-cta">
            Get Started <span>↗</span>
          </a>
        </div>

        <a className="mobile-menu" href="#footer" aria-label="Go to footer">
          <span />
          <span />
          <span />
        </a>
      </nav>
    </header>
  )
}

export default Navbar
