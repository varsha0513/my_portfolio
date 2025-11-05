const Contact = () => (
  <main id="contact" className="contact-section">
    <h1>Contact</h1>
    
    <div className="contact-content">
      <p>
        I'm always open to new opportunities and interesting conversations. 
        Feel free to reach out through any of the channels below!
      </p>

      <div className="contact-methods">
        <div className="contact-item">
          <h3>Email</h3>
          <a href="mailto:varshahirthic123@gmail.com" className="contact-link">
            varshahirthic123@gmail.com
          </a>
        </div>

        <div className="contact-item">
          <h3>Social</h3>
          <ul className="social-links">
            <li>
              <a href="https://www.linkedin.com/in/varsha-nadarajan/" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://github.com/varsha0513" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <footer className="footer">
        <p>© 2025 Varsha Nadarajan. All rights reserved.</p>
      </footer>
    </div>
  </main>
);

export default Contact;
