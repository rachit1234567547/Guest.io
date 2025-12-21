import { useEffect, useState } from "react";
import styles from "../CSS/Profile.module.css";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const userEmail = localStorage.getItem("userEmail");

        const res = await fetch(`https://guest-io-2.onrender.com/api/auth/profile?email=${encodeURIComponent(userEmail)}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch profile");
        }

        const data = await res.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return <p className={styles.loading}>Loading profile...</p>;
  }

  if (error) {
    return <p className={styles.error}>{error}</p>;
  }

  return (
    <div className={styles.profileContainer}>
      <div className={styles.profileCard}>
        <img
          src={user.avatar || "/default-avatar.png"}
          alt="Profile"
          className={styles.avatar}
        />

        <h2 className={styles.name}>{user.name}</h2>
        <p className={styles.email}>{user.email}</p>

        <div className={styles.info}>
          <div>
            <span className={styles.label}>Phone:</span>
            <span className={styles.value}>{user.contact_number}</span>
          </div>

          <div>
            <span className={styles.label}>Role:</span>
            <span className={styles.value}>{user.role}</span>
          </div>

          <div>
            <span className={styles.label}>Joined:</span>
            <span className={styles.value}>
              {new Date(user.createdAt).toDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
