import React, { useEffect, useState } from "react";
import style from "../CSS/Host.module.css";

const Host = () => {
  const [allRequests, setAllRequests] = useState([]);
  const [guestProfile, setGuestProfile] = useState(null);
  const [role, setRole] = useState(""); 

  useEffect(() => {
    const fetchRequests = async () => {
      const token = localStorage.getItem("token");
      const userEmail = localStorage.getItem("userEmail");
      try {
        const res = await fetch(
          `https://guest-io-2.onrender.com/api/host/request?ownerEmail=${encodeURIComponent(
            userEmail
          )}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        const data = await res.json();
        setAllRequests(data.request);
        console.log("Fetched host requests:",data.request);
        
        setRole(data.role);
      } catch (error) {
        console.error("Error fetching host requests:", error);
      }
    };

    fetchRequests();
  }, []);

  const showProfile = async (guestEmail) => {
    // Implement profile viewing logic here
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`https://guest-io-2.onrender.com/api/host/guestProfile?guestEmail=${encodeURIComponent(guestEmail)}`, {
        headers: {
          Authorization: token,
        },
      });
      
      const data = await res.json();
      console.log("Fetched guest profile:", data);
      setGuestProfile(data);
    } catch (error) {
    console.error("Error fetching guest profile:", error);
  }
};

  const acceptRequest = async(guestEmail) => {
    // Implement accept request logic here
    try {
      const res = await fetch("https://guest-io-2.onrender.com/api/host/approval", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          guestEmail: guestEmail,
          status: "ACCEPTED"
        })
      });
      const data = await res.json();
      window.location.reload();
    }catch(error){
      console.error("Error accepting request:", error);
    }
  }  
  
  const rejectRequest = async(guestEmail) => {
    // Implement reject request logic here
     try {
      const res = await fetch("https://guest-io-2.onrender.com/api/host/approval", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          guestEmail: guestEmail,
          status: "REJECTED"
        })
      });
       const data = await res.json();
       window.location.reload();
    }catch(error){
      console.error("Error rejecting request:", error);
    }
  }
  
  const Close = () => {
    setGuestProfile(null);
  }

  return (
    <div className={style.container}>
      <div className={style.subContainer1}>
        <h1 className={style.title}>All Request</h1>
      </div>
      <div className={style.subContainer2}>
      {
        guestProfile && (
          <div className={style.profileCard}>
            <button className={style.closeBtn} onClick={Close}>X</button>
            <h2 className={style.profileTitle}>Guest Profile</h2>  
            <p className={style.profileInfo}><strong>Name:</strong> {guestProfile.name}</p>
            <p className={style.profileInfo}><strong>Email:</strong> {guestProfile.email}</p>
            <p className={style.profileInfo}><strong>Phone:</strong> {guestProfile.mobile}</p>
            <p className={style.profileInfo}><strong>Adhar: {guestProfile.adhar}</strong></p>
          </div>
        )
      }
      

      {allRequests.length === 0 ? (
        <p className={style.empty}>No requests found</p>
      ) : (
        allRequests.map((req) => (
          <div className={style.requestCard} key={req._id}>
            
            <div className={style.info}>
            <div className={style.selfieSection}>
              <img  src={req.selfie} alt="Guest Selfie" className={style.selfieImage} />
            </div>
            <div className={style.requestInfo}>
            <p>
              <span className={style.label}>Guest:</span>{" "}
              <span className={style.value}>{req.guestEmail}</span>
                </p>
                <p>
              <span className={style.label}>Host :</span>{" "}
              <span className={style.value}>{req.ownerEmail}</span>
            </p>
            <p>
              <span className={style.label}>Check-in:</span>{" "}
              <span className={style.value}>{req.checkIn}</span>
            </p>
            <p>
              <span className={style.label}>Check-out:</span>{" "}
              <span className={style.value}>{req.checkOut}</span>
            </p>

            <p
              className={`${style.status} ${
                style[req.status?.toLowerCase()]
              }`}
            >
              Status: {req.status}
            </p>
            </div>
            
          </div>
              {/* Buttons for profile, accept, and reject */}

            {role === "host" ? (
              <div className={style.buttonGroup}>
                <button className={style.profileBtn} onClick={() => showProfile(req.guestEmail)}>
                  Show Profile
                </button>

                <button className={style.acceptBtn}
                  onClick={() => acceptRequest(req.guestEmail)}>
                  Accept
                </button>

                <button className={style.rejectBtn}
                  onClick={() => rejectRequest(req.guestEmail)}>
                  Reject
                </button>

              </div>) : (
                <button className={style.trackbtn}>Track</button>
              )}
    
            
          </div>
        ))
        )}
      </div>
    </div>
  );
};

export default Host;
