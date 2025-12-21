import { useState, useRef } from "react";
import Webcam from "react-webcam";
import style from "../CSS/GuestRequest.module.css";

const GuestRequest = ({ house, onClose, apiUrl }) => {
  const webcamRef = useRef(null);
  const [selfie, setSelfie] = useState(null);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [checkIn, setCheckIn] = useState(""); // check-in date
  const [checkOut, setCheckOut] = useState(""); // check-out date

  const captureSelfie = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setSelfie(imageSrc);
  };

  const handleSubmit = async () => {
    console.log(house.owner.contact.email);
    if (!selfie) {
      setError("Please take a selfie!");
      return;
    }
    if (!checkIn || !checkOut) {
      setError("Please select both check-in and check-out dates!");
      return;
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      setError("Check-out date must be after check-in date!");
      return;
    }

    const guestEmail = localStorage.getItem("userEmail");
    try {
      console.log("Submitting guest request with data:", {
        ownerEmail: house.owner.contact.email,
        guestEmail,
        FromDate: checkIn,
        ToDate: checkOut,
        selfie
      });

      const token = localStorage.getItem("token");
      const response = await fetch(`https://guest-io-2.onrender.com/api/guest/request`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
                body: JSON.stringify({
          ownerEmail: house.owner.contact.email,
          guestEmail,
          FromDate: checkIn,
          ToDate: checkOut,
          selfie
        }),

      });
      const data = await response.json();
      console.log("Guest request submission response:", data);
      if (response.ok) {
        setSubmitted(true);
      } else {
        setError(data.error|| "Request failed!");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong!");
    }
  };

  return (
    <div className={style.container}>
      <h2 className={style.title}>Request to be a Guest</h2>
      <button onClick={onClose} className={style.closeBtn}>Close</button>

      {submitted ? (
        <p className={style.success}>✅ Request submitted successfully!</p>
      ) : (
        <div className={style.webcamContainer}>
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            className={style.webcam}
          />
          <button onClick={captureSelfie} className={style.captureBtn}>Take Selfie</button>

          {selfie && (
            <div className={style.preview}>
              <h4>Preview:</h4>
              <img src={selfie} alt="selfie preview" className={style.selfiePreview} />
            </div>
          )}

          <div className={style.section}>
            <label htmlFor="checkIn">Check-in Date:</label>
            <input
              type="date"
              id="checkIn"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className={style.dateInput}
            />
          </div>

          <div className={style.section}>
            <label htmlFor="checkOut">Check-out Date:</label>
            <input
              type="date"
              id="checkOut"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className={style.dateInput}
            />
          </div>

          {error && <p className={style.error}>{error}</p>}

          <button onClick={handleSubmit} className={style.submitBtn}>
            Submit Request
          </button>
        </div>
      )}
    </div>
  );
};

export default GuestRequest;



