import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./context/AuthContext";

// Pages
import Home from "./pages/Home";
import AuthPage from "./pages/AuthPage"; // Remplace Login et Register
import Trains from "./pages/Trains";
import MyReservations from "./pages/MyReservations";
import AdminDashboard from "./pages/AdminDashboard";


function App() {
  return (
    <Router>
      <AuthProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<AuthPage type="login" />} />
          <Route path="/register" element={<AuthPage type="register" />} />
          <Route path="/trains" element={<Trains />} />
          <Route path="/my-reservations" element={<MyReservations />} />
          <Route path="/admin" element={<AdminDashboard />} />
          
          
          {/* Route de secours pour les pages non trouvées */}
          <Route path="*" element={<div>404 - Page non trouvée</div>} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;