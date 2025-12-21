import styles from "../CSS/Footer.module.css";

function Footer() {
  return (
    <div className={`pt-5 mt-5 border-top ${styles.footer}`}>
      <div className="container">
        <div className="row g-4">

          {/* About */}
          <div className="col-12 col-md-4">
            <h5 className={styles.title}>About Us</h5>
            <p className={styles.textMuted}>
              We are committed to delivering high-quality services, innovative
              solutions, and outstanding customer experience. Stay connected
              with us for updates, offers, and news.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-2">
            <h6 className={styles.title}>Quick Links</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#" className={styles.link}>Home</a>
              </li>
              <li>
                <a href="#" className={styles.link}>Services</a>
              </li>
              <li>
                <a href="#" className={styles.link}>Pricing</a>
              </li>
              <li>
                <a href="#" className={styles.link}>Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-6 col-md-3">
            <h6 className={styles.title}>Contact Us</h6>
            <p className={`${styles.textMuted} mb-1`}>
              📍 Jalandhar, Punjab, India
            </p>
            <p className={`${styles.textMuted} mb-1`}>
              📞 +91 98765 43210
            </p>
            <p className={styles.textMuted}>
              📧 support@company.com
            </p>
          </div>

          {/* Subscribe */}
         
        </div>

        {/* Bottom */}
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center border-top mt-4 pt-4">
          <p className={`mb-0 ${styles.bottomText}`}>
            © 2025 Company, Inc. All rights reserved.
          </p>

          <ul className="list-unstyled d-flex mt-3 mt-sm-0">
            <li className="ms-3">
              <a className="link-dark" href="#" aria-label="Instagram">
                <svg className="bi" width="24" height="24">
                  <use xlinkHref="#instagram" />
                </svg>
              </a>
            </li>
            <li className="ms-3">
              <a className="link-dark" href="#" aria-label="Facebook">
                <svg className="bi" width="24" height="24">
                  <use xlinkHref="#facebook" />
                </svg>
              </a>
            </li>
            <li className="ms-3">
              <a className="link-dark" href="#" aria-label="Twitter">
                <svg className="bi" width="24" height="24">
                  <use xlinkHref="#twitter" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Footer;
