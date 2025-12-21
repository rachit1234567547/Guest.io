import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import Home from "./Component/Home.jsx";
import Main from "./Component/Main.jsx";
import Footer from "./Component/Footer.jsx";
import Login from "./Component/Login.jsx";
import SignUp from "./Component/SignUp.jsx";
import Guest from "./Component/Guest.jsx";
import Host from "./Component/Host.jsx";
import CreateHome from "./Component/CreateHome.jsx";
import Profile from "./Component/Profile.jsx";

function App() {

  useEffect(() => {
  document.body.style.background =
  "linear-gradient(to right, #0c5eaf, #6dd5fa, #0062ffff)";

    document.body.style.margin = "0";
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<>
          <Home />
          <Main />
          <Footer />
        </>} />

        <Route path="/login" element={<>
          <Home />
          <Main />
          <Login />
          <Footer />
        </>} />

        <Route path="/signup" element={<>
          <Home />
          <Main />
          <SignUp />
          <Footer />
        </>} />

        <Route path="/guest" element={<>
          <Home />
          <Guest />
          <Footer />
        </>} />

        <Route path="/host" element={<>
          <Home />
          <Host />
          <Footer />
        </>} />

        <Route path="/host/createHome" element={<>
          <Home />
          <CreateHome />
          <Footer />
        </>} />

        <Route path="/about" element={<>
          <Home />
          <Profile />
          <Footer />
        </>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
