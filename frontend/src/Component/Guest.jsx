import { useEffect, useState } from "react";
import style from "../CSS/Guest.module.css";
import GuestRequest from "./GuestRequest";

const Guest = ({ apiUrl }) => {
  const [data, setData] = useState([]);
  const [moreInfo, setMoreInfo] = useState(null);
  const [requestHouse, setRequestHouse] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
         const res = await fetch("https://guest-io-2.onrender.com/api/auth/houses", {
          headers: {
            Authorization: token,
          },
        });
        const jsonData = await res.json();
        console.log("Fetched houses data:", jsonData);

        if (jsonData.message === "Invalid token") {
          alert("Session Expired! Please login again.");
          localStorage.removeItem("token");
          localStorage.removeItem("userEmail");
          window.location.href = "/login";
        }

        setData(jsonData);
      } catch (error) {
        console.error("Error fetching houses:", error);
      }
    };

    fetchData();
  }, [apiUrl]);

  const toggleMoreInfo = (index) => {
    setMoreInfo(moreInfo === index ? null : index);
  };

  const openRequest = (house) => setRequestHouse(house);
  const closeRequest = () => setRequestHouse(null);

  if (requestHouse) {
    return <GuestRequest house={requestHouse} onClose={closeRequest} apiUrl={apiUrl} />;
  }

  return (
    <div className={style.container}>
      <div className={style.AddHomeButton}>
        <button className={style.btn1} onClick={() => window.location.href="/host/createHome"}>+ Home
        </button>
      </div>
      <div className={style.houseCardSection}>
      <div className={style.grid}>
        {data.map((house, index) => (
          <div
            className={style.card}
            key={house._id}
            style={{
              backgroundImage: `
                linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
                url("${house.housePhoto || "https://media.istockphoto.com/id/1442148484/photo/3d-rendering-of-modern-suburban-house-in-the-garden.jpg"}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              color: "white",
            }}
          >
            <div className={style.overlay1}>
              <h2 className={style.title}>{house.owner.name}'s House</h2>
              <div className={style.AddressSection}>
                <h4 className={style.sectionTitle}>📍 Address</h4>
                <p>{house.address.street}</p>
                <p>
                  {house.address.city}, {house.address.state} - {house.address.pincode}
                </p>
                <p>{house.address.country}</p>
              </div>
              <button
                className="btn btn-primary mt-3 px-4 fw-bold mx-5"
                onClick={() => toggleMoreInfo(index)}
              >
                More Info
              </button>
            </div>

            {moreInfo === index && (
              <div className={style.overlay2}>
                <div className={style.section}>
                  <p>
                    <strong>Profession:</strong> {house.owner.profession}
                  </p>
                  <p>
                    <strong>Gender:</strong> {house.owner.gender}
                  </p>
                  <p>
                    <strong>Age:</strong> {house.owner.age}
                  </p>
                  <p>
                    <strong>Contact:</strong> {house.owner.contact.number}
                  </p>
                  <p>
                    <strong>Email:</strong> {house.owner.contact.email}
                  </p>
                </div>
                <div className={style.section}>
                  <h4 className={style.sectionTitle}>🛎️ Services</h4>
                  <ul className={style.list}>
                    <li>Food: {house.services.food ? "Yes" : "No"}</li>
                    <li>Bedroom: {house.services.bedroom ? "Yes" : "No"}</li>
                    <li>Kitchen: {house.services.kitchen ? "Yes" : "No"}</li>
                  </ul>
                </div>
                <button
                  className="btn btn-success mt-3 px-4 fw-bold mx-5"
                  onClick={() => openRequest(house)}
                >
                  Request
                </button>
              </div>
            )}
          </div>
        ))}
        </div>
      </div>
    </div>
  );
};

export default Guest;
