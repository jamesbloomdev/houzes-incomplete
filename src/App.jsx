
import { Routes, Route } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import Home from "./app/Home";
import About from "./app/About";
import Contact from "./app/Contact";
import Property from "./app/Property";
import PropertyDetail from "./app/PropertyDetail";
import ProfilePage from "./app/ProfilePage";

import Welcome from "./auth/welcome";
import CompleteProfile from "./auth/completeProfile";
import AuthenticateCode from "./auth/authenticateCode";

import AuthOnlyRoute from "./AuthOnlyRoute";
import StartProfile from "./auth/startProfle";
import PrivateRoute from "./PrivateRoute";
import TelSignin from "./auth/telSignin";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      
      <Route path="/welcome" element={<AuthOnlyRoute><Welcome /></AuthOnlyRoute>} />
      <Route path="/telSignIn" element={<AuthOnlyRoute><TelSignin /></AuthOnlyRoute>} />
      <Route path="/authenticateCode" element={<AuthOnlyRoute><AuthenticateCode /></AuthOnlyRoute>} />
      <Route path="/startProfile" element={<AuthOnlyRoute><StartProfile /></AuthOnlyRoute>} />
      <Route path="/completeProfile" element={<AuthOnlyRoute><CompleteProfile /></AuthOnlyRoute>} />

      
      <Route path="/about" element={<PrivateRoute><About /></PrivateRoute>} />
      <Route path="/contact" element={<PrivateRoute><Contact /></PrivateRoute>} />
      <Route path="/property" element={<PrivateRoute><Property /></PrivateRoute>} />
      <Route path="/property/:id" element={<PrivateRoute><PropertyDetail /></PrivateRoute>} />
      <Route path="/profilepage" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
      {/* <Route path="/editProfilePage" element={<PrivateRoute><EditProfilePage /></PrivateRoute>} /> */}
    </Routes>
  );
};

export default App;
