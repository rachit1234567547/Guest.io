import styles from "../CSS/Main.module.css";

function Main() {
  return (
    <div
      className={`d-flex flex-column align-items-center justify-content-center text-center ${styles.container}`}
    >
      
      <h1 className={`display-4 ${styles.heading}`}>
        Welcome to Guest.io
      </h1>
      <p className={`lead mt-3 ${styles.description}`}>
        A modern platform that connects Guests and Hosts effortlessly.
        Discover amazing places, manage bookings, and enjoy a smooth experience.
      </p>
      <div className="mt-4">
        <a
          href="/host/createHome"
          className="btn btn-light btn-lg me-3"
        >
          Get Started
        </a>
        <a
          href="#"
          className="btn btn-outline-light btn-lg"
        >
          Learn More
        </a>
      </div>
      <div
        className={`d-flex justify-content-center gap-4 ${styles.imageWrapper}`}
      >
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStYZNmj4nIPntPelmd9J5F67QuSo-MLX5NeQ&s"
          alt="Hero"
          className={`img-fluid rounded shadow ${styles.heroImage}`}
        />

        <img
          src="https://static.theprint.in/wp-content/uploads/2024/06/ANI-20240612011349.jpg"
          alt="Hero"
          className={`img-fluid rounded shadow ${styles.heroImage}`}
        />
      </div>
    </div>
  );
}

export default Main;
