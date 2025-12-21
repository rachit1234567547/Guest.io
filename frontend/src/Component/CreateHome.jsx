import { useState, useRef } from "react";
import Webcam from "react-webcam";
import styles from "../CSS/CreateHome.module.css";

const CreateHome = () => {
  const webcamRef = useRef(null);

  const [imagePreview, setImagePreview] = useState(null);
  const [cameraOn, setCameraOn] = useState(false);

  const [formData, setFormData] = useState({
    owner: {
      name: "",
      profession: "",
      gender: "",
      age: "",
      contact: {
        number: "",
        email: "",
      },
    },
    address: {
      street: "",
      city: "",
      state: "",
      pincode: "",
      country: "",
      latitude: "",
      longitude: "",
    },
    services: {
      food: false,
      bedroom: false,
      kitchen: false,
    },
    serviceType: {
      mode: "",
    },
    housePhoto: null, // 📸 base64 image
  });

  /* ---------------- HANDLE INPUT CHANGE ---------------- */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const keys = name.split(".");

    setFormData((prev) => {
      const updated = { ...prev };
      let obj = updated;

      for (let i = 0; i < keys.length - 1; i++) {
        obj[keys[i]] = { ...obj[keys[i]] };
        obj = obj[keys[i]];
      }

      obj[keys[keys.length - 1]] =
        type === "checkbox" ? checked : value;

      return updated;
    });
  };

  /* ---------------- LIVE LOCATION ---------------- */
  const fetchLiveLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setFormData((prev) => ({
          ...prev,
          address: {
            ...prev.address,
            latitude: pos.coords.latitude.toString(),
            longitude: pos.coords.longitude.toString(),
          },
        }));
      },
      () => alert("Location permission denied")
    );
  };

  /* ---------------- CAMERA ---------------- */
  const captureHousePhoto = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setFormData((prev) => ({
      ...prev,
      housePhoto: imageSrc,
    }));
    setImagePreview(imageSrc);
    setCameraOn(false);
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.housePhoto) {
      alert("Please capture house photo");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      console.log("Submitting house data:", formData);
      const res = await fetch(
        "https://guest-io-2.onrender.com/api/guest/request/createHouse",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("House created successfully!");
      } else {
        alert(data.message || "House creation failed");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.heading}>House Registration</h2>

      {/* OWNER */}
      <section className={styles.section}>
        <h3>Owner Details</h3>
        <input className={styles.input} name="owner.name" placeholder="Name" onChange={handleChange} />
        <input className={styles.input} name="owner.profession" placeholder="Profession" onChange={handleChange} />
        <select className={styles.input} name="owner.gender" onChange={handleChange}>
          <option value="">Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <input className={styles.input} type="number" name="owner.age" placeholder="Age" onChange={handleChange} />
        <input className={styles.input} name="owner.contact.number" placeholder="Contact" onChange={handleChange} />
        <input className={styles.input} type="email" name="owner.contact.email" placeholder="Email" onChange={handleChange} />
      </section>

      {/* ADDRESS */}
      <section className={styles.section}>
        <h3>Address</h3>
        <input className={styles.input} name="address.street" placeholder="Street" onChange={handleChange} />
        <input className={styles.input} name="address.city" placeholder="City" onChange={handleChange} />
        <input className={styles.input} name="address.state" placeholder="State" onChange={handleChange} />
        <input className={styles.input} name="address.pincode" placeholder="Pincode" onChange={handleChange} />
        <input className={styles.input} name="address.country" placeholder="Country" onChange={handleChange} />

        <input className={styles.input} value={formData.address.latitude} readOnly placeholder="Latitude" />
        <input className={styles.input} value={formData.address.longitude} readOnly placeholder="Longitude" />

        <button type="button" className={styles.locationBtn} onClick={fetchLiveLocation}>
          Use Live Location
        </button>
      </section>

      {/* SERVICES */}
      <section className={styles.section}>
        <h3>Services</h3>
        <label><input type="checkbox" name="services.food" onChange={handleChange} /> Food</label>
        <label><input type="checkbox" name="services.bedroom" onChange={handleChange} /> Bedroom</label>
        <label><input type="checkbox" name="services.kitchen" onChange={handleChange} /> Kitchen</label>
      </section>

      {/* SERVICE TYPE */}
      <section className={styles.section}>
        <h3>Service Type</h3>
        <select className={styles.input} name="serviceType.mode" onChange={handleChange}>
          <option value="">Select</option>
          <option value="free">Free</option>
          <option value="paid">Paid</option>
        </select>
      </section>

      {/* 📸 HOUSE CAMERA */}
      <section className={styles.section}>
        <h3>House Photo</h3>

        {!cameraOn && (
          <button
            type="button"
            className={styles.cameraBtn}
            onClick={() => setCameraOn(true)}
          >
            Open Camera
          </button>
        )}

        {cameraOn && (
          <div className={styles.cameraBox}>
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className={styles.webcam}
            />
            <button
              type="button"
              className={styles.captureBtn}
              onClick={captureHousePhoto}
            >
              Capture Photo
            </button>
          </div>
        )}

        {imagePreview && (
          <img src={imagePreview} alt="House Preview" className={styles.previewImage} />
        )}
      </section>

      <button className={styles.submitBtn} type="submit">
        Submit House
      </button>
    </form>
  );
};

export default CreateHome;
