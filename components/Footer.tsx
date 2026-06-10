export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <a href="#" className="brand">
            <span className="b-main">Grooms Get Ready</span>
            <span className="b-sub">Personal Training</span>
          </a>
          <p className="text-mute" style={{ marginTop: '22px', maxWidth: '34ch' }}>
            Bespoke wedding fitness coaching. Build strength, confidence and presence for the biggest day of your life.
          </p>
          <p className="script text-gold" style={{ fontSize: '1.8rem', marginTop: '18px' }}>
            One goal. Your best day.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#about">The Coach</a></li>
            <li><a href="#packages">Packages</a></li>
            <li><a href="#results">Results</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4>Connect</h4>
          <ul>
            <li><a href="#enquire">Enquire</a></li>
            <li><a href="mailto:hello@groomsgetready.co">hello@groomsgetready.co</a></li>
            <li><a href="#">@groomsgetready</a></li>
            <li><a href="#">+44 7000 000 000</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>&copy; {year} Grooms Get Ready. All rights reserved.</span>
        <span>Coaching by Omar Ahmad</span>
      </div>
    </footer>
  )
}
