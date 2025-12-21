import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "../CSS/Home.module.css";

function Home() {
  const [activeModal, setActiveModal] = useState(false);
  const navigate = useNavigate();

  // Redirect if token missing
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    } else {
      setActiveModal(true);
    }
  }, [navigate]);

  const LogOutMe = () => {
    localStorage.removeItem("token");
    setActiveModal(false);
    navigate("/");
  };

  const handleLogin = () => navigate("/login");
  const handleSignUp = () => navigate("/signup");

  return (
    <div className="container">
      <header
        className={`d-flex flex-wrap align-items-center justify-content-between py-3 mb-5 ${styles.header}`}
      >
        {/* Logo */}
        <div className="d-flex align-items-center gap-2">
          <span className={styles.logo}>Guest.io</span>
        </div>

        {/* Navigation */}
        <ul className="nav col-12 col-md-auto mb-3 mb-md-0 justify-content-center">
          <li>
            <Link to="/" className={`nav-link px-3 ${styles.navLinkActive}`}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/guest" className={`nav-link px-3 ${styles.navLink}`}>
              House Available
            </Link>
          </li>
          <li>
            <Link to="/host" className={`nav-link px-3 ${styles.navLink}`}>
              Host
            </Link>
          </li>
          <li>
            <Link to="/faqs" className={`nav-link px-3 ${styles.navLink}`}>
              FAQs
            </Link>
          </li>
          <li>
            <Link to="/about" className={`nav-link px-3 ${styles.navLink}`}>
              About
            </Link>
          </li>
        </ul>

        {/* Auth Buttons */}
        {!activeModal ? (
          <div className={`text-end ${styles.authButtons}`}>
            <button
              className="btn btn-outline-primary me-2"
              onClick={handleLogin}
            >
              Login
            </button>
            <button
              className="btn btn-solid btn-primary"
              onClick={handleSignUp}
            >
              Sign-up
            </button>
          </div>
        ) : (
          <div className={`text-end ${styles.authButtons}`}>
            <button
              className="btn btn-outline-secondary"
              onClick={LogOutMe}
            >
              LogOut
            </button>
          </div>
        )}
      </header>
    </div>
  );
}

export default Home;
