function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <a href="#home" className="brand">
            <span className="brand-symbol" aria-hidden="true">
              <span className="brand-arc brand-arc-top" />
              <span className="brand-arc brand-arc-bottom" />
              <span className="brand-eye" />
            </span>
            <span className="brand-word">sipat</span>
          </a>
          <p>See What Matters.</p>
          <small>AI-powered financial market intelligence.</small>
        </div>

        <div className="footer-links">
          <div>
            <h4>Explore</h4>
            <a href="#product">Product</a>
            <a href="#markets">Markets</a>
            <a href="#how-it-works">How It Works</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="#audience">Solutions</a>
            <a href="#partnerships">Partnerships</a>
            <a href="mailto:">Contact</a>
          </div>
          <div>
            <h4>Account</h4>
            <a href="#footer">Sign In</a>
            <a href="#pricing">Get Started</a>
            <a href="#footer">Support</a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} SIPAT Technologies. All rights reserved.</span>
        <span>For research and informational purposes only.</span>
      </div>
    </footer>
  )
}

export default Footer
