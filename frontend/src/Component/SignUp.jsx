import React from "react";
function SignUp() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  let [adhar, setadhar] = React.useState("");
  let [passport, setpassport] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [OTP, setOTP] = React.useState("");

  const [mobilenumberStatus, setMobilenumberStatus] = React.useState(false);

  const onClose = () => {
    window.location.href = "/";
  };

  const SignUpMe = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword || !mobile) {
      alert("Please fill all fields!");
      return;
    }
    if (!adhar) {
      adhar = NULL;
      alert("Please enter Passport!");
    }
    if(passport){
      passport = NULL;
      alert("Please enter Adhar!");
    }
    if(!adhar && !passport){
      alert("Please enter at least one identity proof!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    try {
      const response = await fetch("https://guest-io-2.onrender.com/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name,mobile,email,adhar,passport, password }),
      }); 
      if(response.ok){
        const data = await response.json();
        alert("Sign Up Successful! Please Login.");
        window.location.href = "/login";
      }
    }catch(error){
      console.log("Error during sign up:", error);
    }
    
  };

  const verifyMobileNumber = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`https://guest-io-2.onrender.com/api/auth/verify_email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email,OTP }),
      });
      const data = await response.json();
      if (response.ok) {
        setMobilenumberStatus(true);
      } else {
        alert(data.message || "OTP Verification Failed");
      }
    } catch (error) {
      console.log("Error verifying mobile number:", error);
    }
  };

  const sendOTP = async () => {
    try {
      console.log("Sending OTP to:", email);
      const response = await fetch(`https://guest-io-2.onrender.com/api/auth/sendOTP?email=${email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      const data = await response.json();
      if (response.ok) {
        alert("OTP sent to your email");
      } else {
        alert(data.message || "Failed to send OTP");
      }
    } catch (error) {
      console.log("Error sending OTP:", error);
    }
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
      style={{
        background: "rgba(0,0,0,0.55)",
        zIndex: 1050,
        padding: "20px",
      }}
    >
      <div
        className="row bg-white shadow-lg rounded overflow-hidden w-100"
        style={{
          maxWidth: "900px",
          maxHeight: "95vh",
          overflowY: "auto",
        }}
      >
        {/* LEFT IMAGE */}
        <div className="col-md-6 p-0 d-none d-md-block">
          <img
            src="https://images.unsplash.com/photo-1506765515384-028b60a970df"
            className="img-fluid w-100 h-100"
            style={{ objectFit: "cover" }}
            alt="Create Account"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="col-12 col-md-6 p-4 position-relative">

          <button
            className="btn-close position-absolute"
            style={{ right: "20px", top: "20px" }}
            onClick={onClose}
          />

          <h2 className="text-center text-primary fw-bold mb-2">Create Account</h2>
          <p className="text-center text-muted mb-4">
            Join us today and start your journey.
          </p>

          {/* -------------------------------------- */}
          {/*    CONDITIONAL RENDERING (2 PAGES)     */}
          {/* -------------------------------------- */}

          {mobilenumberStatus ? (
            /* ------------------ FULL SIGNUP FORM ------------------- */
            <form onSubmit={SignUpMe}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Full Name</label>
                <input
                  type="text"
                  className="form-control py-2"
                  placeholder="Enter full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Contact Number</label>
                <input
                  type="number"
                  className="form-control py-2"
                  placeholder="Contact Number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Adhar No</label>
                <input
                  type="Number"
                  className="form-control py-2"
                  placeholder="XXXXX-XXXX-XXXX"
                  value={adhar}
                  onChange={(e) => setadhar(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">PassPort Number</label>
                <input
                  type="Number"
                  className="form-control py-2"
                  placeholder="PassPort Number"
                  value={passport}
                  onChange={(e) => setpassport(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <input
                  type="password"
                  className="form-control py-2"
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Confirm Password</label>
                <input
                  type="password"
                  className="form-control py-2"
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary w-100 py-2">
                Sign Up
              </button>
            </form>
          ) : (
            
              
            <form onSubmit={verifyMobileNumber}>
              <label className="form-label fw-semibold">Email Id</label>

              <div className="d-flex mb-2">
                <input
                  type="mail"
                  className="form-control py-2 me-2"
                  placeholder="Enter Your Email Id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={sendOTP}
                >
                  Get OTP
                </button>
              </div>

              <input
                type="text"
                className="form-control py-2 mt-2"
                placeholder="Enter OTP"
                value={OTP}
                onChange={(e) => setOTP(e.target.value)}
              />

              <button type="submit" className="btn btn-primary w-100 py-2 mt-3">
                Verify Email
              </button>
            </form>
          )}

          <p className="text-center mt-4">
            Already have an account?{" "}
            <a href="/login" className="fw-bold text-primary">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
